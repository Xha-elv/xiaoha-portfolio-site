$ErrorActionPreference = "Continue"

try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
} catch {}

$Root = Join-Path $PSScriptRoot "network_output"
New-Item -ItemType Directory -Force -Path $Root | Out-Null

$ReportPath = Join-Path $Root "network_report.txt"
if (Test-Path $ReportPath) { Remove-Item $ReportPath -Force }

function Log($Text) {
  Write-Host $Text
  Add-Content -Path $ReportPath -Value $Text -Encoding UTF8
}

function Test-DownloadText($Name, $Url) {
  Log ""
  Log ("[TEST] " + $Name)
  Log ("URL: " + $Url)
  try {
    $wc = New-Object System.Net.WebClient
    $wc.Headers.Add("User-Agent", "Mozilla/5.0 network diagnose")
    $text = $wc.DownloadString($Url)
    Log ("OK length=" + $text.Length)
    return $text
  } catch {
    Log ("FAIL " + $_.Exception.Message)
    return $null
  }
}

function Test-DownloadFile($Name, $Url, $FileName) {
  Log ""
  Log ("[DOWNLOAD] " + $Name)
  Log ("URL: " + $Url)
  try {
    $wc = New-Object System.Net.WebClient
    $wc.Headers.Add("User-Agent", "Mozilla/5.0 network diagnose")
    $out = Join-Path $Root $FileName
    $wc.DownloadFile($Url, $out)
    $size = (Get-Item $out).Length
    Log ("OK saved=" + $out + " size=" + $size)
    return $out
  } catch {
    Log ("FAIL " + $_.Exception.Message)
    return $null
  }
}

Log "GitHub Pages / npm network diagnose"
Log ("Time: " + (Get-Date))
Log ("PowerShell: " + $PSVersionTable.PSVersion.ToString())
Log ("Output: " + $Root)

Log ""
Log "[DNS]"
try { nslookup guokaigdg.github.io | Out-String | ForEach-Object { Log $_.TrimEnd() } } catch { Log "nslookup github pages failed" }
try { nslookup registry.npmjs.org | Out-String | ForEach-Object { Log $_.TrimEnd() } } catch { Log "nslookup npm failed" }

Log ""
Log "[NPM]"
try {
  $npmVersion = npm -v
  Log ("npm version: " + $npmVersion)
  $npmRegistry = npm config get registry
  Log ("npm registry: " + $npmRegistry)
} catch {
  Log "npm not found or npm command failed."
}

# GitHub Pages entry and known assets
$entry = Test-DownloadText "GitHub Pages entry HTML" "https://guokaigdg.github.io/animal-island-ui/"
Test-DownloadFile "GitHub Pages CSS asset" "https://guokaigdg.github.io/animal-island-ui/assets/index-CfXis768.css" "index-CfXis768.css"
Test-DownloadFile "GitHub Pages JS asset" "https://guokaigdg.github.io/animal-island-ui/assets/index-BoSb6nTE.js" "index-BoSb6nTE.js"

# npm registry metadata
$npmMeta = Test-DownloadText "npm registry latest metadata" "https://registry.npmjs.org/animal-island-ui/latest"

if ($npmMeta) {
  try {
    $json = $npmMeta | ConvertFrom-Json
    Log ""
    Log "[NPM META]"
    Log ("latest version: " + $json.version)
    Log ("tarball: " + $json.dist.tarball)
    if ($json.dist.tarball) {
      Test-DownloadFile "npm tarball latest" $json.dist.tarball "animal-island-ui-latest.tgz"
    }
  } catch {
    Log "Failed to parse npm metadata."
    Log $_.Exception.Message
  }
}

# npmmirror test
Test-DownloadText "npmmirror metadata test" "https://registry.npmmirror.com/animal-island-ui/latest"

Log ""
Log "[RESULT HINTS]"
Log "1. If GitHub Pages entry HTML is OK, GitHub Pages is not blocked."
Log "2. If CSS/JS asset download is OK, you already have the page assets."
Log "3. If registry.npmjs.org fails but npmmirror succeeds, switch npm registry to npmmirror."
Log "4. If both npm registries fail, check proxy/VPN/DNS/firewall."
Log "5. If npm command is missing, install Node.js LTS."

Log ""
Log "Done. Report saved to:"
Log $ReportPath
