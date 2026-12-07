# Publish rung\app\hud as a static GitHub Pages subfolder.
$ErrorActionPreference = 'Stop'
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$rung = Split-Path -Parent (Split-Path -Parent $src)
$token = (Get-Content (Join-Path $rung '.github_token') -Raw).Trim()
$headers = @{
  Authorization = "Bearer $token"
  Accept        = 'application/vnd.github+json'
  'X-GitHub-Api-Version' = '2022-11-28'
}
$repo = 'jasianaiaccs-sy/rung-signals'
$prefix = 'hud/'
$files = Get-ChildItem -Recurse -File $src | Where-Object { $_.Extension -notin @('.ps1', '.md') -and $_.Name -notlike '.*' }
foreach ($f in $files) {
  $rel = $prefix + $f.FullName.Substring($src.Length + 1).Replace('\','/')
  $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($f.FullName))
  $existing = $null
  try { $existing = Invoke-RestMethod -Uri "https://api.github.com/repos/$repo/contents/$rel" -Headers $headers } catch { }
  $body = @{ message = "Deploy HUD page $(Get-Date -Format 'yyyy-MM-dd HH:mm')"; content = $b64 }
  if ($existing) { $body.sha = $existing.sha }
  $json = $body | ConvertTo-Json -Depth 3
  Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/$repo/contents/$rel" -Headers $headers -Body $json | Out-Null
  Write-Output "pushed $rel"
}
Write-Output 'live: https://jasianaiaccs-sy.github.io/rung-signals/hud/'
