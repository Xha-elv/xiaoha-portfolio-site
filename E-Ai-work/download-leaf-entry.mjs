/*
  animal-island-ui 首页移动叶子背景下载器
  目标：只抓入口页实际加载的静态资源，用于学习首页移动叶子背景实现。
  使用：
    node download-leaf-entry.mjs
*/

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pageUrl = "https://guokaigdg.github.io/animal-island-ui/";
const basePath = "/animal-island-ui/";
const host = "guokaigdg.github.io";

const outRoot = path.join(__dirname, "downloads", "original-entry-leaf-background");
const pageDir = path.join(outRoot, "page");
const assetDir = path.join(outRoot, "assets");

const maxQueue = 800;
const downloaded = new Map();
const queue = [];

const textExt = new Set([
  ".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".map"
]);

const interestingKeywords = [
  "leaf", "leaves", "background", "bg", "animate", "animation",
  "fall", "float", "move", "sway", "rotate", "transform",
  "keyframes", "叶", "飘", "背景"
];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function normalizeUrl(raw, base = pageUrl) {
  try {
    if (!raw) return null;
    if (raw.startsWith("data:") || raw.startsWith("blob:") || raw.startsWith("javascript:")) return null;
    return new URL(raw, base).href;
  } catch {
    return null;
  }
}

function isSameProject(url) {
  try {
    const u = new URL(url);
    return u.hostname === host && u.pathname.startsWith(basePath);
  } catch {
    return false;
  }
}

function assetLocalPath(url) {
  const u = new URL(url);
  let p = decodeURIComponent(u.pathname);
  if (p === basePath || p === basePath.slice(0, -1)) {
    return path.join(pageDir, "index.html");
  }
  if (p.startsWith(basePath)) {
    p = p.slice(basePath.length);
  }
  if (!p || p.endsWith("/")) p += "index.html";
  return path.join(assetDir, p);
}

function relativeFromPreview(filePath) {
  return path.relative(outRoot, filePath).replaceAll(path.sep, "/");
}

function enqueue(url, reason = "") {
  if (!url) return;
  if (!isSameProject(url)) return;
  if (downloaded.has(url)) return;
  if (queue.some((item) => item.url === url)) return;
  if (queue.length > maxQueue) return;
  queue.push({ url, reason });
}

function extractUrlsFromHtml(html, base) {
  const urls = [];
  const attrRegex = /\b(?:src|href|poster)=["']([^"']+)["']/gi;
  let m;
  while ((m = attrRegex.exec(html))) {
    urls.push(normalizeUrl(m[1], base));
  }

  const srcsetRegex = /\bsrcset=["']([^"']+)["']/gi;
  while ((m = srcsetRegex.exec(html))) {
    const parts = m[1].split(",").map((s) => s.trim().split(/\s+/)[0]);
    for (const p of parts) urls.push(normalizeUrl(p, base));
  }

  return urls.filter(Boolean);
}

function extractUrlsFromText(text, base) {
  const urls = [];

  // CSS url(...)
  const cssUrlRegex = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
  let m;
  while ((m = cssUrlRegex.exec(text))) {
    urls.push(normalizeUrl(m[1], base));
  }

  // JS / CSS 中常见的 /animal-island-ui/assets/xxx 资源
  const projectAssetRegex = /["'`(]((?:\/animal-island-ui\/)?assets\/[^"'`()\s,;<>\\]+|\/animal-island-ui\/assets\/[^"'`()\s,;<>\\]+)["'`)]/gi;
  while ((m = projectAssetRegex.exec(text))) {
    urls.push(normalizeUrl(m[1], base));
  }

  // import("...") / from "..."
  const importRegex = /(?:from\s*|import\s*\(|import\s*)["']([^"']+)["']/gi;
  while ((m = importRegex.exec(text))) {
    urls.push(normalizeUrl(m[1], base));
  }

  return urls.filter(Boolean);
}

function isProbablyText(filePath, contentType = "") {
  const ext = path.extname(filePath).toLowerCase();
  return textExt.has(ext) ||
    contentType.includes("text/") ||
    contentType.includes("javascript") ||
    contentType.includes("json") ||
    contentType.includes("svg") ||
    contentType.includes("xml");
}

async function download(url, reason = "") {
  const filePath = assetLocalPath(url);

  if (downloaded.has(url)) return null;
  downloaded.set(url, { url, filePath, reason, ok: false, contentType: "" });

  console.log("Downloading:", url);

  const res = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 animal-island-ui-learning-downloader"
    }
  });

  if (!res.ok) {
    downloaded.set(url, { url, filePath, reason, ok: false, status: res.status, contentType: "" });
    console.warn("Failed:", res.status, url);
    return null;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get("content-type") || "";

  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, buffer);

  downloaded.set(url, { url, filePath, reason, ok: true, status: res.status, contentType });

  if (isProbablyText(filePath, contentType)) {
    const text = buffer.toString("utf8");
    return text;
  }

  return null;
}

async function buildLocalPreview(html) {
  // 尽量把入口 HTML 里的绝对路径替换成本地相对路径
  let local = html;

  const replaceUrl = (raw) => {
    const abs = normalizeUrl(raw, pageUrl);
    if (!abs || !isSameProject(abs)) return raw;
    const filePath = assetLocalPath(abs);
    return relativeFromPreview(filePath);
  };

  local = local.replace(/\b(src|href|poster)=["']([^"']+)["']/gi, (all, attr, raw) => {
    return `${attr}="${replaceUrl(raw)}"`;
  });

  local = local.replace(/\bsrcset=["']([^"']+)["']/gi, (all, raw) => {
    const rebuilt = raw.split(",").map((part) => {
      const pieces = part.trim().split(/\s+/);
      if (!pieces[0]) return part;
      pieces[0] = replaceUrl(pieces[0]);
      return pieces.join(" ");
    }).join(", ");
    return `srcset="${rebuilt}"`;
  });

  local = local.replace("</body>", `
<!-- 本文件由下载器生成：用于本地预览入口页资源 -->
</body>`);

  await fs.writeFile(path.join(outRoot, "local-preview.html"), local, "utf8");
}

async function scanCandidates() {
  const rows = [];

  for (const info of downloaded.values()) {
    if (!info.ok) continue;
    const rel = relativeFromPreview(info.filePath);
    const ext = path.extname(info.filePath).toLowerCase();

    let score = 0;
    let matches = [];

    const fileName = rel.toLowerCase();
    for (const kw of interestingKeywords) {
      if (fileName.includes(kw.toLowerCase())) {
        score += 5;
        matches.push(`文件名:${kw}`);
      }
    }

    if (textExt.has(ext) || info.contentType.includes("text") || info.contentType.includes("javascript")) {
      try {
        const text = await fs.readFile(info.filePath, "utf8");
        const lower = text.toLowerCase();

        for (const kw of interestingKeywords) {
          const count = (lower.match(new RegExp(escapeRegExp(kw.toLowerCase()), "g")) || []).length;
          if (count > 0) {
            score += Math.min(count, 20);
            matches.push(`${kw}:${count}`);
          }
        }

        if (/leaf|leaves|叶|飘/.test(lower)) score += 30;
        if (/keyframes|animation|transform|translate|rotate/.test(lower)) score += 15;
        if (/background|bg/.test(lower)) score += 8;
      } catch {}
    }

    if (score > 0) {
      rows.push({ score, rel, matches: matches.slice(0, 16).join(", ") });
    }
  }

  rows.sort((a, b) => b.score - a.score);

  const md = [
    "# 疑似首页移动叶子背景相关资源",
    "",
    "下面是脚本根据文件名和内容关键词自动筛出来的候选文件。",
    "",
    "优先打开分数最高的 CSS / JS / SVG / PNG 文件学习。",
    "",
    "| 分数 | 文件 | 命中关键词 |",
    "|---:|---|---|",
    ...rows.slice(0, 80).map((r) => `| ${r.score} | \`${r.rel}\` | ${r.matches.replaceAll("|", "\\|")} |`),
    "",
    "## 建议搜索关键词",
    "",
    "```text",
    interestingKeywords.join("\\n"),
    "```",
    ""
  ].join("\n");

  await fs.writeFile(path.join(outRoot, "LEAF_BACKGROUND_CANDIDATES.md"), md, "utf8");
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function main() {
  await ensureDir(outRoot);
  await ensureDir(pageDir);
  await ensureDir(assetDir);

  enqueue(pageUrl, "entry page");

  let entryHtml = "";

  while (queue.length) {
    const { url, reason } = queue.shift();
    try {
      const text = await download(url, reason);
      if (url === pageUrl && text) entryHtml = text;

      if (text) {
        const fromHtml = /\.html?$/.test(new URL(url).pathname) || url === pageUrl;
        const found = fromHtml
          ? [...extractUrlsFromHtml(text, url), ...extractUrlsFromText(text, url)]
          : extractUrlsFromText(text, url);

        for (const foundUrl of found) {
          enqueue(foundUrl, `referenced from ${url}`);
        }
      }
    } catch (err) {
      console.warn("Error:", url, err.message);
    }
  }

  if (entryHtml) {
    await buildLocalPreview(entryHtml);
  }

  await scanCandidates();

  const summary = [
    "# 下载完成",
    "",
    `入口地址：${pageUrl}`,
    `下载资源数量：${[...downloaded.values()].filter((x) => x.ok).length}`,
    "",
    "请先打开：",
    "",
    "```text",
    "local-preview.html",
    "LEAF_BACKGROUND_CANDIDATES.md",
    "```",
    "",
    "如果本地预览空白，通常是因为原站点为 React/Vite 单页应用，需要在本地服务器打开：",
    "",
    "```bash",
    "npx serve downloads/original-entry-leaf-background",
    "```",
    "",
    "然后浏览器打开终端提示的地址。",
    ""
  ].join("\n");

  await fs.writeFile(path.join(outRoot, "DOWNLOAD_SUMMARY.md"), summary, "utf8");

  console.log("");
  console.log("完成！");
  console.log("输出目录：", outRoot);
  console.log("优先查看：");
  console.log(" - local-preview.html");
  console.log(" - LEAF_BACKGROUND_CANDIDATES.md");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
