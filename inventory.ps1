
# ============================================================
# COREUI DESIGN SYSTEM AUDIT
# DAY 1 - AUTOMATED BASELINE INVENTORY
# ============================================================

# 1. CREATE INVENTORY FOLDER
$Out = ".\audit\inventory"

New-Item -ItemType Directory -Force $Out | Out-Null

# 2. COLLECT SOURCE FILES
$styleFiles = @(
    Get-ChildItem .\src -Recurse -File -Include *.css,*.scss,*.sass
)

$allFiles = @(
    Get-ChildItem .\src -Recurse -File -Include *.css,*.scss,*.sass,*.js,*.jsx,*.ts,*.tsx
)

# 3. COLOUR INVENTORY
$colours = @(
    $styleFiles |
    Select-String -AllMatches -Pattern '#(?:[0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{3})\b|rgba?\([^)]*\)|hsla?\([^)]*\)' |
    ForEach-Object { $_.Matches } |
    ForEach-Object { $_.Value.ToLower() } |
    Sort-Object -Unique
)

$colours |
Out-File "$Out\colors.txt" -Encoding utf8

# 4. TYPOGRAPHY INVENTORY
$typography = @(
    $styleFiles |
    Select-String -Pattern 'font-family|font-size|font-weight|line-height|letter-spacing|font\s*:'
)

$typography |
Out-File "$Out\typography.txt" -Encoding utf8

# UNIQUE FONT SIZES
$sizes = @(
    $styleFiles |
    Select-String -AllMatches -Pattern 'font-size\s*:\s*([^;}]+)' |
    ForEach-Object { $_.Matches } |
    ForEach-Object { $_.Groups[1].Value.Trim().ToLower() } |
    Sort-Object -Unique
)

$sizes |
Out-File "$Out\font-sizes.txt" -Encoding utf8

# 5. SPACING INVENTORY
$spacing = @(
    $styleFiles |
    Select-String -AllMatches -Pattern '(?:margin|padding|gap)(?:-[a-z]+)?\s*:\s*([^;}]+)' |
    ForEach-Object { $_.Matches } |
    ForEach-Object { $_.Groups[1].Value.Trim().ToLower() -split '\s+' } |
    Where-Object {
        $_ -and $_ -ne '0' -and $_ -ne 'auto' -and $_ -ne '!important'
    } |
    Sort-Object -Unique
)

$spacing |
Out-File "$Out\spacing.txt" -Encoding utf8

# 6. COMPONENT VARIANTS INVENTORY
$componentPatterns = 'btn-[\w-]+|form-control|form-select|form-check|card-header|card-body|table-striped|table-bordered|table-hover|badge|alert-[\w-]+|nav-link|breadcrumb'

$componentVariants = @(
    $allFiles |
    Select-String -Pattern $componentPatterns
)

$componentVariants |
Out-File "$Out\component-variants.txt" -Encoding utf8

# 7. BUTTON VARIANTS INVENTORY
$buttons = @(
    foreach ($f in $allFiles) {
        $content = Get-Content $f.FullName -Raw

        foreach ($m in [regex]::Matches($content, '<CButton\b[^>]*>')) {
            $tag = $m.Value

            $color = if ($tag -match 'color="([^"]+)"') {
                $Matches[1]
            } else {
                'default'
            }

            $variant = if ($tag -match 'variant="([^"]+)"') {
                $Matches[1]
            } else {
                'solid'
            }

            $size = if ($tag -match 'size="([^"]+)"') {
                $Matches[1]
            } else {
                'normal'
            }

            "$color|$variant|$size"
        }
    }
)

$buttons = @($buttons | Sort-Object -Unique)

$buttons |
Out-File "$Out\button-variants.txt" -Encoding utf8

# 8. STYLESHEET FILE LIST
$styleFiles.FullName |
Out-File "$Out\stylesheet-files.txt" -Encoding utf8

# 9. GENERATE SUMMARY
$summary = [ordered]@{
    stylesheetFiles       = $styleFiles.Count
    sourceFilesScanned    = $allFiles.Count
    hardCodedColourValues = $colours.Count
    typographyMatches     = $typography.Count
    fontSizeValues        = $sizes.Count
    spacingValues         = $spacing.Count
    componentMatches      = $componentVariants.Count
    buttonVariants        = $buttons.Count
}

$summary |
ConvertTo-Json |
Out-File "$Out\inventory-summary.json" -Encoding utf8

# 10. DISPLAY RESULTS
Write-Host "`nCOREUI BASELINE INVENTORY COMPLETED!" -ForegroundColor Green

Write-Host "`nInventory Summary:" -ForegroundColor Cyan

$summary | Format-List

Write-Host "Files saved in $Out" -ForegroundColor Green
