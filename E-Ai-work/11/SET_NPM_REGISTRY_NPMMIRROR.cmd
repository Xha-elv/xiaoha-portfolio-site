@echo off
echo Setting npm registry to npmmirror...
npm config set registry https://registry.npmmirror.com
npm config get registry
echo Done.
pause
