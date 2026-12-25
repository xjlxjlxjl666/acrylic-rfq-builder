# Builds release/AcrylicRfqBuilder.exe from desktop/python/app.py
# Usage:  powershell -ExecutionPolicy Bypass -File build_exe.ps1
# Requires: Python 3.10+ with pip available on PATH.

$ErrorActionPreference = 'Stop'

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$repo = Resolve-Path (Join-Path $here '..\..')
$release = Join-Path $repo 'release'

Set-Location $here

Write-Host 'Installing build dependencies...'
python -m pip install --upgrade --quiet --disable-pip-version-check -r (Join-Path $here 'requirements.txt')

if (-not (Test-Path $release)) { New-Item -ItemType Directory -Path $release -Force | Out-Null }

Write-Host 'Building single-file windowed executable...'
python -m PyInstaller `
  --noconfirm `
  --clean `
  --onefile `
  --windowed `
  --name AcrylicRfqBuilder `
  --distpath $release `
  --workpath (Join-Path $here 'build') `
  --specpath (Join-Path $here 'build') `
  app.py

Write-Host ''
Write-Host ("Done: " + (Join-Path $release 'AcrylicRfqBuilder.exe'))