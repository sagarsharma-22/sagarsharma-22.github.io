$ErrorActionPreference = 'Stop'
Set-Location 'C:\Users\kaush\sagar'

Write-Host 'SAGAR -> GitHub Pages deploy' -ForegroundColor Cyan
Write-Host 'Opening GitHub classic PAT page with the "repo" scope pre-selected...'
Start-Process 'https://github.com/settings/tokens/new?scopes=repo&description=SAGAR%20Pages%20deploy'

$secure = Read-Host 'Click "Generate token", copy it, then paste it here' -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
    $token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr).Trim()
} finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}
if (-not $token) { throw 'No token entered.' }

[Environment]::SetEnvironmentVariable('GITHUB_DEPLOY_TOKEN', $token, 'User')
$env:GITHUB_DEPLOY_TOKEN = $token
$token = $null

Write-Host 'Creating repo, pushing source, and enabling GitHub Pages...' -ForegroundColor Cyan
npm run deploy:github

Write-Host ''
Write-Host 'Done. The Actions workflow builds and publishes to https://sagarsharma-22.github.io/ in ~1-2 minutes.' -ForegroundColor Green
