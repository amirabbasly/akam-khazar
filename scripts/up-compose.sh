#!/usr/bin/env bash
# Start this Compose project on a free loopback port without touching other services.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

if ! command -v docker >/dev/null 2>&1 || ! docker compose version >/dev/null 2>&1; then
  echo 'Docker and the Docker Compose plugin are required.' >&2
  exit 1
fi
if ! command -v python3 >/dev/null 2>&1; then
  echo 'python3 is required to choose an available local port.' >&2
  exit 1
fi
if [[ ! -f .env ]]; then
  echo 'Missing .env. Copy .env.example to .env and set unique database and JWT secrets first.' >&2
  exit 1
fi

# Do not silently initialize a separate Docker database with the public sample password.
# Environment variables take precedence over .env in Compose. Never print secrets.
if ! python3 - <<'PYENV'
import os
from pathlib import Path
values = {}
for line in Path('.env').read_text(encoding='utf-8-sig').splitlines():
    line = line.strip()
    if not line or line.startswith('#') or '=' not in line:
        continue
    if line.startswith('export '):
        line = line[7:].lstrip()
    key, value = line.split('=', 1)
    values[key.strip()] = value.strip().strip(chr(34) + chr(39))
password = os.environ.get('POSTGRES_PASSWORD', values.get('POSTGRES_PASSWORD', ''))
if len(password) < 16 or password in ('akam_password_change_me', 'change_me_to_a_unique_random_secret_at_least_32_chars'):
    raise SystemExit(1)
PYENV
then
  echo 'Set a unique POSTGRES_PASSWORD of at least 16 characters in .env (or the environment) before starting Compose.' >&2
  echo 'If the Docker database already exists, use its current password; editing .env does not change the stored password.' >&2
  exit 1
fi

# If this project already has a loopback mapping, retain it rather than replacing it.
existing="$(docker compose port nginx 80 2>/dev/null || true)"
port=''
if [[ "$existing" =~ ^127\.0\.0\.1:([0-9]+)$ ]]; then
  port="${BASH_REMATCH[1]}"
fi

choose_port() {
  python3 - <<'PY'
import socket
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
    sock.bind(('127.0.0.1', 0))
    print(sock.getsockname()[1])
PY
}

# A small race exists between checking a free port and Docker binding it. Retry
# only a Docker port-allocation conflict, never unrelated build or startup failures.
for attempt in 1 2 3; do
  if [[ -z "$port" ]]; then port="$(choose_port)"; fi
  export WEB_HOST_PORT="127.0.0.1:$port"
  echo "Starting Akam Khazar on http://127.0.0.1:$port (attempt $attempt/3)..."
  output="$(mktemp)"
  set +e
  docker compose up -d --build 2>&1 | tee "$output"
  result=${PIPESTATUS[0]}
  set -e
  if [[ "$result" -eq 0 ]]; then
    rm -f "$output"
    echo "Compose started. Local URL: http://127.0.0.1:$port"
    echo 'Check: docker compose ps; curl -fsS http://127.0.0.1:'"$port"'/api/health'
    echo 'This is a loopback-only address; an existing host reverse proxy needs a deliberate configuration change to reach it.'
    exit 0
  fi
  if grep -Eqi 'port is already allocated|address already in use' "$output" && [[ "$attempt" -lt 3 ]]; then
    rm -f "$output"
    echo 'Port conflict detected; selecting another loopback port.' >&2
    port=''
    continue
  fi
  rm -f "$output"
  echo 'Compose failed for the reason shown above. No volume removal was requested; Compose may recreate this project’s containers.' >&2
  exit "$result"
done
