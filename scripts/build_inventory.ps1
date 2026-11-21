param(
    [Parameter(Mandatory = $true)]
    [string]$Source,

    [Parameter(Mandatory = $true)]
    [string]$Output
)

$ErrorActionPreference = 'Stop'
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)

function ConvertTo-Slug {
    param([string]$Value)

    $normalized = $Value.Normalize([Text.NormalizationForm]::FormD)
    $builder = [Text.StringBuilder]::new()
    foreach ($character in $normalized.ToCharArray()) {
        $category = [Globalization.CharUnicodeInfo]::GetUnicodeCategory($character)
        if ($category -ne [Globalization.UnicodeCategory]::NonSpacingMark) {
            [void]$builder.Append($character)
        }
    }

    $slug = $builder.ToString().Normalize([Text.NormalizationForm]::FormC).ToLowerInvariant()
    $slug = $slug -replace '[^a-z0-9]+', '-'
    $slug = $slug.Trim('-')
    if ([string]::IsNullOrWhiteSpace($slug)) { return 'recurs' }
    return $slug
}

function Get-LogicalPath {
    param([string]$RelativePath)

    $logical = $RelativePath -replace '\\', '/'
    $logical = $logical -replace '^MATERIALS ROBOSTEAM/ANNEX - MATERIALS ROBOSTEAM/ANNEX - MATERIALS ROBOSTEAM/', ''
    $logical = $logical -replace '^MATERIALS ROBOSTEAM/BeeBot Cicle Inicial/BeeBot Cicle Inicial/', 'BEEBOT/'
    return $logical
}

function Get-Material {
    param([string]$LogicalPath)

    $first = ($LogicalPath -split '/')[0].ToUpperInvariant()
    switch -Regex ($first) {
        'BEEBOT|BLUEBOT' { return 'beebot-bluebot' }
        'DRON' { return 'dron' }
        'MAKEY' { return 'makey-makey' }
        'MICROBIT' { return 'microbit' }
        'ROBOREPTES' { return 'roboreptes' }
        default { return (ConvertTo-Slug $first) }
    }
}

function Get-FormatType {
    param([string]$Extension)

    switch ($Extension.ToLowerInvariant()) {
        '.pdf'  { return 'document' }
        '.docx' { return 'editable-document' }
        '.jpg'  { return 'image' }
        '.jpeg' { return 'image' }
        '.png'  { return 'image' }
        '.webp' { return 'image' }
        '.m4a'  { return 'audio' }
        '.mp4'  { return 'video' }
        '.apk'  { return 'application' }
        '.psd'  { return 'editable-image' }
        '.url'  { return 'external-link' }
        default { return 'other' }
    }
}

function Get-OwnershipStatus {
    param([string]$LogicalPath, [string]$Name)

    $value = ($LogicalPath + ' ' + $Name).ToLowerInvariant()
    if ($value -match 'eduteka|guia referencia|scratchjr-bloques|youtube|droneblocks|apollo 11') {
        return 'external-known'
    }
    if ($value -match '^roboreptes|^microbit|^dron.*repte|^makey makey.*repte') {
        return 'own-confirmed'
    }
    return 'own-confirmed'
}

function Get-CourseHint {
    param([string]$LogicalPath)

    $value = $LogicalPath.ToLowerInvariant()
    if ($value -match '(^|/|\s)1r(/|\s|-)') { return '1-primaria' }
    if ($value -match '(^|/|\s)2n(/|\s|-)') { return '2-primaria' }
    if ($value -match 'cicle inicial') { return 'cicle-inicial' }
    return $null
}

$sourcePath = (Resolve-Path -LiteralPath $Source).Path
New-Item -ItemType Directory -Force -Path $Output | Out-Null
$outputPath = (Resolve-Path -LiteralPath $Output).Path

$rawFiles = Get-ChildItem -LiteralPath $sourcePath -Recurse -File | Sort-Object FullName
$rows = [Collections.Generic.List[object]]::new()

foreach ($file in $rawFiles) {
    $relative = [IO.Path]::GetRelativePath($sourcePath, $file.FullName) -replace '\\', '/'
    $logical = Get-LogicalPath $relative
    $hash = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
    $extension = $file.Extension.ToLowerInvariant()
    $baseName = [IO.Path]::GetFileNameWithoutExtension($file.Name)
    $slug = if ($baseName -match '^-([0-9]+)$') {
        'menys-' + $Matches[1]
    } else {
        ConvertTo-Slug $baseName
    }

    $ownership = Get-OwnershipStatus $logical $file.Name
    $rows.Add([pscustomobject][ordered]@{
        stable_id            = 'res-' + $hash.Substring(0, 16)
        sha256               = $hash
        original_name        = $file.Name
        relative_path        = $relative
        logical_path         = $logical
        proposed_web_name    = $slug + $extension
        extension            = $extension
        format_type          = Get-FormatType $extension
        material             = Get-Material $logical
        course_hint          = Get-CourseHint $logical
        size_bytes           = $file.Length
        size_mb              = [math]::Round($file.Length / 1MB, 3)
        ownership_status     = $ownership
        license_status       = if ($ownership -eq 'external-known') { 'link-only' } else { 'confirmed' }
        license              = if ($ownership -eq 'external-known') { $null } else { 'CC BY-NC-SA 4.0' }
        duplicate_status     = 'unique'
        canonical_candidate  = $false
    })
}

$exactGroups = $rows | Group-Object sha256 | Where-Object Count -gt 1
foreach ($group in $exactGroups) {
    $canonical = $group.Group | Sort-Object @{ Expression = { $_.logical_path.Length } }, logical_path | Select-Object -First 1
    foreach ($item in $group.Group) {
        $item.duplicate_status = if ($item.relative_path -eq $canonical.relative_path) { 'canonical' } else { 'exact-duplicate' }
        $item.canonical_candidate = $item.relative_path -eq $canonical.relative_path
    }
}

$resources = foreach ($group in ($rows | Group-Object sha256 | Sort-Object Name)) {
    $canonical = $group.Group | Sort-Object @{ Expression = { if ($_.canonical_candidate) { 0 } else { 1 } } }, @{ Expression = { $_.logical_path.Length } }, logical_path | Select-Object -First 1
    [pscustomobject][ordered]@{
        stable_id          = $canonical.stable_id
        sha256             = $canonical.sha256
        canonical_name     = $canonical.proposed_web_name
        title_source       = [IO.Path]::GetFileNameWithoutExtension($canonical.original_name)
        extension          = $canonical.extension
        format_type        = $canonical.format_type
        material           = $canonical.material
        course_hint        = $canonical.course_hint
        size_bytes         = $canonical.size_bytes
        ownership_status   = $canonical.ownership_status
        license_status     = $canonical.license_status
        license            = $canonical.license
        canonical_location = $canonical.relative_path
        locations          = @($group.Group.relative_path)
        duplicate_count    = $group.Count - 1
    }
}

$nearGroups = $rows |
    Group-Object {
        $nearBase = [IO.Path]::GetFileNameWithoutExtension($_.original_name)
        $nearSlug = if ($nearBase -match '^-([0-9]+)$') { 'menys-' + $Matches[1] } else { ConvertTo-Slug $nearBase }
        $nearSlug + $_.extension
    } |
    Where-Object { ($_.Group.sha256 | Sort-Object -Unique).Count -gt 1 }

$summary = [ordered]@{
    generated_at_utc       = [DateTime]::UtcNow.ToString('yyyy-MM-ddTHH:mm:ssZ')
    source_label           = 'anexos'
    total_files            = $rows.Count
    unique_resources       = $resources.Count
    exact_duplicate_files  = ($rows | Where-Object duplicate_status -eq 'exact-duplicate').Count
    exact_duplicate_groups = $exactGroups.Count
    suspected_near_groups  = $nearGroups.Count
    total_size_bytes       = ($rows | Measure-Object size_bytes -Sum).Sum
    extensions             = @($rows | Group-Object extension | Sort-Object Count -Descending | ForEach-Object {
        [ordered]@{ extension = $_.Name; count = $_.Count; size_bytes = ($_.Group | Measure-Object size_bytes -Sum).Sum }
    })
    materials              = @($rows | Group-Object material | Sort-Object Count -Descending | ForEach-Object {
        [ordered]@{ material = $_.Name; count = $_.Count; unique = ($_.Group.sha256 | Sort-Object -Unique).Count }
    })
}

$manifest = [ordered]@{
    schema_version = '1.0.0'
    summary        = $summary
    resources      = @($resources)
}

[IO.File]::WriteAllText((Join-Path $outputPath 'inventory.json'), ($manifest | ConvertTo-Json -Depth 8), $utf8NoBom)
$rows | Export-Csv -LiteralPath (Join-Path $outputPath 'inventory-files.csv') -NoTypeInformation -Encoding utf8

$duplicateLines = [Collections.Generic.List[string]]::new()
$duplicateLines.Add('# Informe de duplicados')
$duplicateLines.Add('')
$duplicateLines.Add("- Archivos analizados: $($summary.total_files)")
$duplicateLines.Add("- Recursos únicos: $($summary.unique_resources)")
$duplicateLines.Add("- Copias exactas prescindibles: $($summary.exact_duplicate_files)")
$duplicateLines.Add("- Grupos de duplicados exactos: $($summary.exact_duplicate_groups)")
$duplicateLines.Add("- Grupos con nombre semejante pero contenido distinto: $($summary.suspected_near_groups)")
$duplicateLines.Add('')
$duplicateLines.Add('## Duplicados exactos')
$duplicateLines.Add('')
foreach ($group in $exactGroups) {
    $duplicateLines.Add("### $($group.Group[0].stable_id)")
    $duplicateLines.Add('')
    foreach ($item in ($group.Group | Sort-Object duplicate_status, relative_path)) {
        $marker = if ($item.duplicate_status -eq 'canonical') { 'conservar' } else { 'duplicado exacto' }
        $duplicateLines.Add("- **${marker}:** ``$($item.relative_path)``")
    }
    $duplicateLines.Add('')
}
$duplicateLines.Add('## Posibles versiones distintas')
$duplicateLines.Add('')
$duplicateLines.Add('Estos grupos requieren comparación visual o textual; no deben eliminarse automáticamente.')
$duplicateLines.Add('')
foreach ($group in $nearGroups) {
    $duplicateLines.Add("### $($group.Name)")
    $duplicateLines.Add('')
    foreach ($item in ($group.Group | Sort-Object relative_path)) {
        $duplicateLines.Add("- ``$($item.relative_path)`` — $($item.size_mb) MB — ``$($item.sha256.Substring(0, 12))``")
    }
    $duplicateLines.Add('')
}
[IO.File]::WriteAllLines((Join-Path $outputPath 'DUPLICADOS.md'), $duplicateLines, $utf8NoBom)

$licenseLines = [Collections.Generic.List[string]]::new()
$licenseLines.Add('# Revisión de autoría y licencias')
$licenseLines.Add('')
$licenseLines.Add('Raúl García Antolín ha confirmado la autoría de todos los materiales originales del proyecto. Se catalogan con licencia CC BY-NC-SA 4.0.')
$licenseLines.Add('Esta declaración no se aplica a dependencias externas identificables incluidas como apoyo.')
$licenseLines.Add('')
$licenseLines.Add('## Material externo identificado')
$licenseLines.Add('')
foreach ($item in ($rows | Where-Object ownership_status -eq 'external-known' | Sort-Object logical_path -Unique)) {
    $licenseLines.Add("- ``$($item.logical_path)``")
}
$licenseLines.Add('')
$licenseLines.Add('## Material propio confirmado')
$licenseLines.Add('')
$licenseLines.Add('Los recursos siguientes forman parte de bloques de creación propia y se publicarán bajo CC BY-NC-SA 4.0.')
$licenseLines.Add('')
foreach ($item in ($rows | Where-Object ownership_status -eq 'own-confirmed' | Sort-Object logical_path -Unique)) {
    $licenseLines.Add("- ``$($item.logical_path)``")
}
$licenseLines.Add('')
$licenseLines.Add('## Criterio de publicación')
$licenseLines.Add('')
$licenseLines.Add('- **Propio confirmado:** se puede publicar con la licencia elegida por el autor.')
$licenseLines.Add('- **Externo redistribuible:** conservar atribución, fuente y licencia concreta.')
$licenseLines.Add('- **Externo no redistribuible o dudoso:** enlazar a la fuente oficial; no copiar el archivo.')
$licenseLines.Add('- **Aplicaciones/APK:** ofrecer preferentemente el enlace oficial y nunca una copia antigua sin verificar.')
[IO.File]::WriteAllLines((Join-Path $outputPath 'REVISION_LICENCIAS.md'), $licenseLines, $utf8NoBom)

$summary | ConvertTo-Json -Depth 5

