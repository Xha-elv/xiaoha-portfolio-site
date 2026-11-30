@echo off
chcp 65001 >nul
title animal-island-ui 入口页叶子背景下载器

echo.
echo 正在检查 Node.js...
node -v >nul 2>nul
if errorlevel 1 (
  echo.
  echo 未检测到 Node.js。
  echo 请先安装 Node.js LTS：https://nodejs.org/
  echo 安装完成后重新双击本文件。
  echo.
  pause
  exit /b 1
)

echo.
echo 正在下载入口页资源...
node "%~dp0download-leaf-entry.mjs"

echo.
echo 完成。请查看：
echo %~dp0downloads\original-entry-leaf-background
echo.
pause
