$ErrorActionPreference = "Stop"
$Root = $PSScriptRoot
$env:NG_CLI_ANALYTICS = "false"

Write-Host "=== Instalacion Frontend ===" -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Instala Node.js 20+ desde https://nodejs.org" -ForegroundColor Red
    exit 1
}

Set-Location $Root
npm install
Write-Host "Listo. Ejecuta: npm start -- --port 4201" -ForegroundColor Green
