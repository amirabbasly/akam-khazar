$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

if (-not (Test-Path -LiteralPath '.env')) {
  $bytes = [byte[]]::new(32)
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($bytes)
  $dbSecret = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_')
  $rng.GetBytes($bytes)
  $rng.Dispose()
  $jwtSecret = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_')
  $envText = Get-Content -LiteralPath '.env.example' -Raw -Encoding UTF8
  $envText = $envText.Replace('POSTGRES_PASSWORD=akam_password_change_me', "POSTGRES_PASSWORD=$dbSecret")
  $envText = $envText.Replace('postgresql://akam:akam_password_change_me@postgres:5432/akam_khazar?schema=public', "postgresql://akam:$dbSecret@postgres:5432/akam_khazar?schema=public")
  $envText = $envText.Replace('JWT_SECRET=change_me_to_a_unique_random_secret_at_least_32_chars', "JWT_SECRET=$jwtSecret")
  [System.IO.File]::WriteAllText((Join-Path $repoRoot '.env'), $envText, [System.Text.UTF8Encoding]::new($false))
  Write-Host 'Created .env with fresh database and JWT secrets.'
} else {
  Write-Host 'Using existing .env; existing settings and database volume are preserved.'
}

$composeEnv = Get-Content -LiteralPath '.env' -Raw -Encoding UTF8
$portMatch = [regex]::Match($composeEnv, '(?m)^WEB_HOST_PORT=(\d+)\s*$')
$preferredPort = if ($portMatch.Success) { [int]$portMatch.Groups[1].Value } else { 8080 }
if ($preferredPort -eq 80) { $preferredPort = 8080 }
$port = $preferredPort
while (Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue) { $port++ }
if ($port -ne $preferredPort) { Write-Host "Port $preferredPort is occupied; using free port $port instead." }
if ($portMatch.Success) {
  $composeEnv = [regex]::Replace($composeEnv, '(?m)^WEB_HOST_PORT=\d+\s*$', "WEB_HOST_PORT=$port")
} else {
  $composeEnv = $composeEnv.TrimEnd() + "`r`nWEB_HOST_PORT=$port`r`n"
}
[System.IO.File]::WriteAllText((Join-Path $repoRoot '.env'), $composeEnv, [System.Text.UTF8Encoding]::new($false))

docker compose up -d --build
if ($LASTEXITCODE -ne 0) { throw 'Docker Compose failed to start the platform.' }
Write-Host "Akam Khazar is starting at http://localhost:$port"
