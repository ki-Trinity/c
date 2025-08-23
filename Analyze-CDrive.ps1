# Save this as Analyze-CDrive.ps1
# Usage examples:
#   .\Analyze-CDrive.ps1                  → Just analyze
#   .\Analyze-CDrive.ps1 -AutoClean -OlderThanDays 30 → Analyze + delete old junk files

param(
    [string]$Path = "C:\",                     # Scan C drive
    [string]$Output = "C:\CDrive_Report.csv",  # Report file
    [int]$MinSizeMB = 200,                     # Only include folders > X MB
    [switch]$AutoClean,                        # If provided, clean junk files
    [int]$OlderThanDays = 30                   # Clean only files older than X days
)

Write-Host "🔍 Analyzing C: drive... please wait."

function Get-FolderSize {
    param ($FolderPath)
    try {
        $size = (Get-ChildItem -Path $FolderPath -Recurse -File -ErrorAction SilentlyContinue |
                 Measure-Object -Property Length -Sum).Sum
        return $size
    } catch {
        return 0
    }
}

$results = @()

# 1️⃣ Top-level folders
Write-Host "Calculating top-level folder sizes..."
$topFolders = Get-ChildItem -Path $Path -Directory -ErrorAction SilentlyContinue
foreach ($folder in $topFolders) {
    $sizeBytes = Get-FolderSize -FolderPath $folder.FullName
    $results += [PSCustomObject]@{
        Level    = "Top-Level"
        Folder   = $folder.FullName
        SizeMB   = [math]::Round($sizeBytes / 1MB, 2)
        SizeGB   = [math]::Round($sizeBytes / 1GB, 2)
    }
}

# 2️⃣ Subfolders
Write-Host "Calculating subfolder sizes..."
$allFolders = Get-ChildItem -Path $Path -Directory -Recurse -ErrorAction SilentlyContinue
foreach ($folder in $allFolders) {
    $sizeBytes = Get-FolderSize -FolderPath $folder.FullName
    $sizeMB = [math]::Round($sizeBytes / 1MB, 2)

    if ($sizeMB -ge $MinSizeMB) {
        $results += [PSCustomObject]@{
            Level    = "Subfolder"
            Folder   = $folder.FullName
            SizeMB   = $sizeMB
            SizeGB   = [math]::Round($sizeBytes / 1GB, 2)
        }
    }
}

# Export report
$results = $results | Sort-Object SizeMB -Descending
$results | Export-Csv -Path $Output -NoTypeInformation -Encoding UTF8

Write-Host "✅ Report saved to $Output"
Write-Host "📊 Top 10 biggest top-level folders:"
$results | Where-Object { $_.Level -eq "Top-Level" } | Select-Object -First 10 | Format-Table -AutoSize

Write-Host "📂 Largest 20 subfolders:"
$results | Where-Object { $_.Level -eq "Subfolder" } | Select-Object -First 20 | Format-Table -AutoSize

# 3️⃣ Auto-clean (optional)
if ($AutoClean) {
    Write-Host "🧹 Cleaning junk files older than $OlderThanDays days..."

    $junkPaths = @(
        "$env:USERPROFILE\Downloads",
        "$env:USERPROFILE\AppData\Local\Temp",
        "C:\Windows\Temp"
    )

    foreach ($jp in $junkPaths) {
        if (Test-Path $jp) {
            Write-Host " - Cleaning $jp ..."
            Get-ChildItem -Path $jp -Recurse -File -ErrorAction SilentlyContinue |
                Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-$OlderThanDays) } |
                Remove-Item -Force -ErrorAction SilentlyContinue
        }
    }

    Write-Host "✅ Auto-clean complete."
}

