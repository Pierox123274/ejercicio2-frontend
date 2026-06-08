# Despliega el frontend en Firebase Hosting (gratis, sin tarjeta)

$ErrorActionPreference = "Stop"
$Root = $PSScriptRoot
$AppUrl = "https://ing-web-93d49.web.app"
$ApiUrl = "https://pierox123274-ejercicio2-api.hf.space/api/health"

Write-Host "=== Despliegue Frontend (Firebase Hosting) ===" -ForegroundColor Cyan

$env:NG_CLI_ANALYTICS = "false"
Set-Location $Root

if (-not (Test-Path "node_modules")) {
    npm install
}

npm run build:hosting
if ($LASTEXITCODE -ne 0) { exit 1 }

firebase deploy --only firestore:rules,hosting --project ing-web-93d49 --non-interactive
if ($LASTEXITCODE -ne 0) { exit 1 }

Write-Host ""
Write-Host "=== Frontend desplegado ===" -ForegroundColor Green
Write-Host "  App: $AppUrl" -ForegroundColor White
Write-Host "  API: $ApiUrl" -ForegroundColor White

try {
    $health = Invoke-RestMethod $ApiUrl -TimeoutSec 20
    Write-Host "  Backend: OK ($($health.status))" -ForegroundColor Green
} catch {
    Write-Host "  Backend: aun construyendose en Hugging Face (espera 2-3 min)" -ForegroundColor Yellow
}

Start-Process $AppUrl
