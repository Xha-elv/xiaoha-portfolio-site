$ErrorActionPreference = "Continue"

# Force TLS 1.2 for older Windows PowerShell
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
} catch {}

$BaseUrl = "https://guokaigdg.github.io/animal-island-ui/"
$HostName = "guokaigdg.github.io"
$BasePath = "/animal-island-ui/"

$Root = Join-Path $PSScriptRoot "output"
$PageDir = Join-Path $Root "page"
$AssetDir = Join-Path $Root "assets"

New-Item -ItemType Directory -Force -Path $Root | Out-Null
New-Item -ItemType Directory -Force -Path $PageDir | Out-Null
New-Item -ItemType Directory -Force -Path $AssetDir | Out-Null

$Downloaded = @{}
$Queue = New-Object System.Collections.Queue

$Client = New-Object System.Net.WebClient
$Client.Headers.Add("User-Agent", "Mozilla/5.0 Windows Leaf Background Learning Downloader")

function Normalize-Url($Raw, $Base) {
  if ([string]::IsNullOrWhiteSpace($Raw)) { return $null }
  if ($Raw.StartsWith("data:") -or $Raw.StartsWith("blob:") -or $Raw.StartsWith("javascript:")) { return $null }
  try {
    return ([System.Uri]::new([System.Uri]::new($Base), $Raw)).AbsoluteUri
  } catch {
    return $null
  }
}

function Is-SameProject($Url) {
  try {
    $u = [System.Uri]$Url
    return ($u.Host -eq $HostName -and $u.AbsolutePath.StartsWith($BasePath))
  } catch {
    return $false
  }
}

function Get-LocalPath($Url) {
  $u = [System.Uri]$Url
  $p = [System.Uri]::UnescapeDataString($u.AbsolutePath)

  if ($p -eq $BasePath -or $p -eq $BasePath.TrimEnd("/")) {
    return Join-Path $PageDir "index.html"
  }

  if ($p.StartsWith($BasePath)) {
    $p = $p.Substring($BasePath.Length)
  }

  if ([string]::IsNullOrWhiteSpace($p) -or $p.EndsWith("/")) {
    $p = $p + "index.html"
  }

  $p = $p -replace "/", "\"
  return Join-Path $AssetDir $p
}

function Add-Queue($Url) {
  if ($null -eq $Url) { return }
  if (-not (Is-SameProject $Url)) { return }
  if ($Downloaded.ContainsKey($Url)) { return }

  foreach ($item in $Queue) {
    if ($item -eq $Url) { return }
  }

  $Queue.Enqueue($Url)
}

function Is-TextFile($Path) {
  $Ext = [System.IO.Path]::GetExtension($Path).ToLower()
  if ($Ext -in @(".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".map")) { return $true }
  return $false
}

function Download-File($Url) {
  $Path = Get-LocalPath $Url
  $Dir = Split-Path $Path -Parent
  New-Item -ItemType Directory -Force -Path $Dir | Out-Null

  try {
    Write-Host ("Downloading: " + $Url)

    $Bytes = $Client.DownloadData($Url)
    [System.IO.File]::WriteAllBytes($Path, $Bytes)

    $Downloaded[$Url] = $Path

    if (Is-TextFile $Path) {
      return [System.Text.Encoding]::UTF8.GetString($Bytes)
    }
  } catch {
    Write-Host ("Failed: " + $Url)
    Write-Host $_.Exception.Message
  }

  return $null
}

function Extract-Urls($Text, $Base) {
  $Found = New-Object System.Collections.Generic.List[string]
  if ([string]::IsNullOrWhiteSpace($Text)) { return $Found }

  $Patterns = @(
    '\b(?:src|href|poster)=["'']([^"'']+)["'']',
    'url\(\s*["'']?([^"'')]+)["'']?\s*\)',
    '["''`]((?:/animal-island-ui/)?assets/[^"''`()\s,;<>\\]+|/animal-island-ui/assets/[^"''`()\s,;<>\\]+)["''`)]',
    '(?:from\s*|import\s*\(|import\s*)["'']([^"'']+)["'']'
  )

  foreach ($Pattern in $Patterns) {
    $Matches = [regex]::Matches($Text, $Pattern, "IgnoreCase")
    foreach ($m in $Matches) {
      $Url = Normalize-Url $m.Groups[1].Value $Base
      if ($null -ne $Url) { $Found.Add($Url) }
    }
  }

  return $Found
}

function RelPath($Path) {
  $rootFull = [System.IO.Path]::GetFullPath($Root)
  $pathFull = [System.IO.Path]::GetFullPath($Path)
  return $pathFull.Substring($rootFull.Length).TrimStart("\").Replace("\", "/")
}

function Make-LocalPreview($Html) {
  if ([string]::IsNullOrWhiteSpace($Html)) { return }

  $Local = $Html

  foreach ($kv in $Downloaded.GetEnumerator()) {
    $Url = $kv.Key
    $Path = $kv.Value
    $Rel = RelPath $Path
    $AbsPath = ([System.Uri]$Url).AbsolutePath

    $Local = $Local.Replace($Url, $Rel)
    $Local = $Local.Replace($AbsPath, $Rel)
  }

  Set-Content -Path (Join-Path $Root "local-preview.html") -Value $Local -Encoding UTF8
}

function Make-Report() {
  $Keywords = @("leaf","leaves","background","bg","animate","animation","fall","float","move","sway","rotate","transform","keyframes","enter","home","landing")
  $Rows = New-Object System.Collections.Generic.List[object]

  foreach ($kv in $Downloaded.GetEnumerator()) {
    $Path = $kv.Value
    $Rel = RelPath $Path
    $Score = 0
    $Hits = New-Object System.Collections.Generic.List[string]

    foreach ($kw in $Keywords) {
      if ($Rel.ToLower().Contains($kw.ToLower())) {
        $Score += 5
        $Hits.Add("filename:" + $kw)
      }
    }

    $Ext = [System.IO.Path]::GetExtension($Path).ToLower()
    if ($Ext -in @(".html",".css",".js",".mjs",".json",".svg",".txt",".map")) {
      try {
        $Text = Get-Content -Raw -Encoding UTF8 $Path
        $Lower = $Text.ToLower()

        foreach ($kw in $Keywords) {
          $Count = ([regex]::Matches($Lower, [regex]::Escape($kw.ToLower()))).Count
          if ($Count -gt 0) {
            $Score += [Math]::Min($Count, 30)
            $Hits.Add($kw + ":" + $Count)
          }
        }

        if ($Lower -match "leaf|leaves") { $Score += 40 }
        if ($Lower -match "keyframes|animation|transform|translate|rotate") { $Score += 20 }
        if ($Lower -match "background|bg") { $Score += 12 }
      } catch {}
    }

    if ($Score -gt 0) {
      $Rows.Add([PSCustomObject]@{
        Score = $Score
        File = $Rel
        Hits = ($Hits -join ", ")
      })
    }
  }

  $Sorted = $Rows | Sort-Object Score -Descending | Select-Object -First 100

  $Report = @()
  $Report += "# Possible leaf / entry background files"
  $Report += ""
  $Report += "Open the highest-score CSS / JS files first."
  $Report += ""
  $Report += "| Score | File | Hits |"
  $Report += "|---:|---|---|"

  foreach ($r in $Sorted) {
    $Report += "| $($r.Score) | ``$($r.File)`` | $($r.Hits) |"
  }

  $Report += ""
  $Report += "Search keywords:"
  $Report += ""
  $Report += '```text'
  $Report += ($Keywords -join "`n")
  $Report += '```'

  Set-Content -Path (Join-Path $Root "LEAF_BACKGROUND_CANDIDATES.md") -Value ($Report -join "`n") -Encoding UTF8
}

Write-Host ""
Write-Host "Start downloading entry page assets..."
Write-Host $BaseUrl
Write-Host ""

# Add entry page
Add-Queue $BaseUrl

# Also add exact assets seen in the real entry HTML.
# This makes the downloader work even if parsing fails.
Add-Queue "https://guokaigdg.github.io/animal-island-ui/assets/index-BoSb6nTE.js"
Add-Queue "https://guokaigdg.github.io/animal-island-ui/assets/vendor-N--QU9DW.js"
Add-Queue "https://guokaigdg.github.io/animal-island-ui/assets/index-CfXis768.css"
Add-Queue "https://guokaigdg.github.io/animal-island-ui/assets/favicon-DDUaTMDA.ico"

$EntryHtml = ""

while ($Queue.Count -gt 0) {
  $Url = $Queue.Dequeue()
  if ($Downloaded.ContainsKey($Url)) { continue }

  $Text = Download-File $Url

  if ($Url -eq $BaseUrl -and $null -ne $Text) {
    $EntryHtml = $Text
  }

  if ($null -ne $Text) {
    $Found = Extract-Urls $Text $Url
    foreach ($f in $Found) {
      Add-Queue $f
    }
  }

  if ($Downloaded.Count -gt 1000) {
    Write-Host "More than 1000 files. Stop queue."
    break
  }
}

Make-LocalPreview $EntryHtml
Make-Report

$Summary = @"
Done.

Output folder:
$Root

Open:
1. local-preview.html
2. LEAF_BACKGROUND_CANDIDATES.md
3. assets folder

Main files:
- assets/index-BoSb6nTE.js
- assets/vendor-N--QU9DW.js
- assets/index-CfXis768.css
- assets/favicon-DDUaTMDA.ico

Search:
leaf
leaves
background
animation
keyframes
transform
translate
rotate
"@

Set-Content -Path (Join-Path $Root "README_RESULT.txt") -Value $Summary -Encoding UTF8

Write-Host ""
Write-Host "Done!"
Write-Host ("Output folder: " + $Root)
Write-Host ""
Write-Host "Open:"
Write-Host " - output/local-preview.html"
Write-Host " - output/LEAF_BACKGROUND_CANDIDATES.md"
Write-Host " - output/assets/"
