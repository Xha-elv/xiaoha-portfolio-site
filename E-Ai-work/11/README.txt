GitHub Pages / npm network fix kit

Use this package when GitHub Pages or npm tarball downloads fail.

Step 1:
Double click:

RUN_DIAGNOSE.cmd

Then open:

network_output/network_report.txt

Step 2:
Read result hints at bottom of report.

If npmjs fails but npmmirror works:
Double click:

SET_NPM_REGISTRY_NPMMIRROR.cmd

If you want to restore official npm later:
Double click:

SET_NPM_REGISTRY_OFFICIAL.cmd

If DNS seems weird:
Double click:

FLUSH_DNS_CACHE.cmd

Manual commands:

npm config get registry
npm config set registry https://registry.npmmirror.com
npm config set registry https://registry.npmjs.org/

Proxy check:

npm config get proxy
npm config get https-proxy

Clear npm proxy:

npm config delete proxy
npm config delete https-proxy

If you use a proxy tool, set proxy like this, replace port:

npm config set proxy http://127.0.0.1:7890
npm config set https-proxy http://127.0.0.1:7890
