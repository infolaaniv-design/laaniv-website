$ErrorActionPreference = "Stop"

# Run this script from the Website folder.
$source = Join-Path $PSScriptRoot "assets\products"
if (!(Test-Path $source)) {
    Write-Host "Cannot find assets\products. Put this script in your Website folder." -ForegroundColor Red
    Read-Host "Press Enter to close"
    exit
}

$files = Get-ChildItem -LiteralPath $source -File |
    Where-Object { $_.Extension -match '^\.(png|jpg|jpeg|webp)$' }

$groups = $files | Where-Object { $_.BaseName -match '^(HK|HT|FW)\s*0*(\d{1,2})\b' } |
    Group-Object {
        if ($_.BaseName -match '^(HK|HT|FW)\s*0*(\d{1,2})\b') {
            $matches[1].ToUpper() + ([int]$matches[2]).ToString("00")
        }
    }

$plan = @()
foreach ($group in $groups) {
    $code = $group.Name
    $ordered = @($group.Group | Sort-Object `
        @{ Expression = {
            # Prefer the plain filename for image 1; a numbered/spec-sheet duplicate becomes image 2.
            if ($_.BaseName -match '(?i)spec\s*sheet|\s2$|\(1\)$') { 1 } else { 0 }
        } }, Name)

    if ($ordered.Count -ne 2) {
        Write-Host "SKIP $code - found $($ordered.Count) image(s), expected 2." -ForegroundColor Yellow
        continue
    }

    for ($i = 0; $i -lt 2; $i++) {
        $target = "$code-$($i + 1)$($ordered[$i].Extension.ToLower())"
        $plan += [pscustomobject]@{ Source = $ordered[$i].FullName; Target = (Join-Path $source $target); Code = $code }
    }
}

$duplicateTargets = $plan | Group-Object Target | Where-Object Count -gt 1
if ($duplicateTargets) {
    Write-Host "Duplicate output names detected. No files were copied." -ForegroundColor Red
    Read-Host "Press Enter to close"
    exit
}

Write-Host "`nThe script will COPY (not delete or rename) images into standard names." -ForegroundColor Cyan
Write-Host "Image 1 = plain filename; image 2 = Spec Sheet / numbered duplicate."
Write-Host "Original images will remain untouched.`n"

$plan | Sort-Object Code,Target | ForEach-Object {
    Write-Host ("{0}  ->  {1}" -f (Split-Path $_.Source -Leaf), (Split-Path $_.Target -Leaf))
}

$confirm = Read-Host "`nIf the list looks right, type YES to copy the files"
if ($confirm -cne "YES") {
    Write-Host "Cancelled. Nothing was copied."
    Read-Host "Press Enter to close"
    exit
}

foreach ($item in $plan) {
    if (Test-Path -LiteralPath $item.Target) {
        Write-Host "Skipped existing file: $(Split-Path $item.Target -Leaf)" -ForegroundColor Yellow
    } else {
        Copy-Item -LiteralPath $item.Source -Destination $item.Target
    }
}

Write-Host "`nFinished. Check that 150 standard image files were created (75 codes x 2)." -ForegroundColor Green
Read-Host "Press Enter to close"
