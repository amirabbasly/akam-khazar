#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/project/scripts" "$tmp/bin"
cp "$root/scripts/up-compose.sh" "$tmp/project/scripts/"
printf 'POSTGRES_PASSWORD=test-unique-password-1234\nWEB_HOST_PORT=127.0.0.1:8080\n' > "$tmp/project/.env"
cp "$tmp/project/.env" "$tmp/original-env"
cat > "$tmp/bin/docker" <<'MOCK'
#!/usr/bin/env bash
set -euo pipefail
[[ "$1" == compose ]]
case "$2" in
  version) echo 'Docker Compose version test';;
  port) [[ "${MOCK_EXISTING:-}" == '' ]] && exit 1; echo "$MOCK_EXISTING";;
  up)
    printf '%s\n' "$WEB_HOST_PORT" >> "$MOCK_CALLS"
    case "${MOCK_MODE:-success}" in
      retry) if [[ "$(wc -l < "$MOCK_CALLS")" -eq 1 ]]; then echo 'port is already allocated' >&2; exit 1; fi;;
      failure) echo 'build failed' >&2; exit 17;;
    esac;;
esac
MOCK
chmod +x "$tmp/bin/docker"
export PATH="$tmp/bin:$PATH" MOCK_CALLS="$tmp/calls"
: > "$MOCK_CALLS"
output="$(bash "$tmp/project/scripts/up-compose.sh")"
grep -Eq '^127\.0\.0\.1:[0-9]+$' "$MOCK_CALLS"
grep -q 'Local URL: http://127.0.0.1:' <<< "$output"
cmp "$tmp/original-env" "$tmp/project/.env"
: > "$MOCK_CALLS"
MOCK_EXISTING='127.0.0.1:18888' bash "$tmp/project/scripts/up-compose.sh" >/dev/null
grep -qx '127.0.0.1:18888' "$MOCK_CALLS"
: > "$MOCK_CALLS"
MOCK_MODE=retry bash "$tmp/project/scripts/up-compose.sh" >/dev/null
[[ "$(wc -l < "$MOCK_CALLS")" -eq 2 ]]
: > "$MOCK_CALLS"
set +e
MOCK_MODE=failure bash "$tmp/project/scripts/up-compose.sh" >/dev/null 2>&1
status=$?
set -e
[[ "$status" -eq 17 && "$(wc -l < "$MOCK_CALLS")" -eq 1 ]]
cmp "$tmp/original-env" "$tmp/project/.env"
printf 'POSTGRES_PASSWORD=akam_password_change_me\n' > "$tmp/project/.env"
: > "$MOCK_CALLS"
set +e
bash "$tmp/project/scripts/up-compose.sh" >/dev/null 2>&1
status=$?
set -e
[[ "$status" -ne 0 && ! -s "$MOCK_CALLS" ]]
echo 'PASS: loopback port, existing mapping, retry, error propagation and unchanged .env'
