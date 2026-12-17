# Hallmark Scholars — restart Next.js dev server (run in PowerShell / Windows Terminal)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Stopping anything on port 3000..."
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }

if (-not (Test-Path ".\node_modules")) {
  Write-Host "Installing dependencies (first run)..."
  npm install
}

Write-Host "Starting dev server at http://localhost:3000"
npm run dev