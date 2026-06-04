# Start Apex Sphere dev server (port 3003) with a clean .next cache.
# Use this if you see _buildManifest.js.tmp ENOENT or Internal Server Error.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

# Keep Node/Next temp files on D: (avoids full C: drive issues)
$tmpDir = Join-Path $PWD ".tmp"
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null
$env:TEMP = $tmpDir
$env:TMP = $tmpDir

Write-Host "Drive free space:"
Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Name -match '^[A-Z]$' } |
  ForEach-Object { Write-Host "  $($_.Name): $([math]::Round($_.Free / 1GB, 2)) GB free" }

if (Test-Path ".next") {
  Write-Host "Removing .next cache..."
  Remove-Item -Recurse -Force ".next"
}

Write-Host "Starting dev server at http://localhost:3003 ..."
npm run dev
