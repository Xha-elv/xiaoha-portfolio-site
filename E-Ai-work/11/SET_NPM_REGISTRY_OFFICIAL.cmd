@echo off
echo Setting npm registry to official npm...
npm config set registry https://registry.npmjs.org/
npm config get registry
echo Done.
pause
