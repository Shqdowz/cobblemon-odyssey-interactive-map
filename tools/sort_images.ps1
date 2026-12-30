# Sorts pokeloot pictures into one folder per area, using data.js:
#   images\-72_177_-1278.jpg  ->  images\Asterval\-72_177_-1278.jpg
#
# Run it from the repo's top folder (the one with data.js), in a terminal:
#   See what it would do, without moving anything:
#     powershell -ExecutionPolicy Bypass -File tools\sort_images.ps1 -DryRun
#   Then really move the pictures:
#     powershell -ExecutionPolicy Bypass -File tools\sort_images.ps1
#
# Safe to run again any time: after adding new pictures, or after renaming or
# moving a pokeloot to another area in data.js, it moves pictures to the right folder.
# Pictures that match no pokeloot in data.js are left where they are and listed.

param([switch]$DryRun)

$Root   = Split-Path -Parent $PSScriptRoot
$Images = Join-Path $Root 'images'
$text   = [System.IO.File]::ReadAllText((Join-Path $Root 'data.js'), [System.Text.Encoding]::UTF8)

# read area + coords of every pokeloot from data.js
$areaOf = @{}
$rx = [regex]'area:\s*"([^"]*)"[^{}]*?coords:\s*\[([^\]]*)\]'
foreach ($m in $rx.Matches($text)) {
    $coords = (($m.Groups[2].Value -split ',') | ForEach-Object { $_.Trim() }) -join '_'
    $areaOf[$coords] = $m.Groups[1].Value
}

$moved   = 0
$unknown = New-Object System.Collections.Generic.List[string]
$files   = @(Get-ChildItem -LiteralPath $Images -Recurse -File -Filter '*.jpg' | Sort-Object FullName)

foreach ($img in $files) {
    $rel = $img.FullName.Substring($Root.Length + 1)
    if (-not $areaOf.ContainsKey($img.BaseName)) { $unknown.Add($rel); continue }

    $area      = $areaOf[$img.BaseName]
    $targetDir = Join-Path $Images $area
    $target    = Join-Path $targetDir $img.Name
    if ($img.FullName -eq $target) { continue }
    if ([System.IO.File]::Exists($target)) { Write-Host "skipped ${rel}: images\$area\$($img.Name) already exists"; continue }

    Write-Host "$rel  ->  images\$area\$($img.Name)"
    if (-not $DryRun) {
        [System.IO.Directory]::CreateDirectory($targetDir) | Out-Null
        [System.IO.File]::Move($img.FullName, $target)
    }
    $moved++
}

# remove area folders left empty
if (-not $DryRun) {
    foreach ($d in @(Get-ChildItem -LiteralPath $Images -Directory)) {
        if (-not (Get-ChildItem -LiteralPath $d.FullName -Force)) { [System.IO.Directory]::Delete($d.FullName) }
    }
}

Write-Host ""
if ($DryRun) { Write-Host "Would move $moved picture(s)." } else { Write-Host "Moved $moved picture(s)." }
if ($unknown.Count) {
    Write-Host "$($unknown.Count) picture(s) match no pokeloot in data.js and were left alone:"
    foreach ($u in $unknown) { Write-Host "   $u" }
}
