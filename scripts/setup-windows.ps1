# One-time fix for: "npm.ps1 cannot be loaded because running scripts is disabled"
# Run from PowerShell: .\scripts\setup-windows.ps1

Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
Write-Host "Execution policy set to RemoteSigned for CurrentUser."
Write-Host "You can now run: npm install"

Set-Location $PSScriptRoot\..

if (Get-Command npm.cmd -ErrorAction SilentlyContinue) {
  & npm.cmd install
} else {
  & npm install
}
