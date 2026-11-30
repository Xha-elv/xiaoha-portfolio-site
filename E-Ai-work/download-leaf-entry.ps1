$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "正在检查 Node.js..."
try {
  node -v | Out-Host
} catch {
  Write-Host "未检测到 Node.js，请先安装 Node.js LTS：https://nodejs.org/"
  exit 1
}

Write-Host ""
Write-Host "正在下载入口页资源..."
node "$PSScriptRoot\download-leaf-entry.mjs"

Write-Host ""
Write-Host "完成。请查看："
Write-Host "$PSScriptRoot\downloads\original-entry-leaf-background"
