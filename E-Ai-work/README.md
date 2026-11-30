# animal-island-ui 首页移动叶子背景下载器

这个包的目标不是下载整个组件库，而是专门抓取：

https://guokaigdg.github.io/animal-island-ui/

入口页实际加载的 HTML / CSS / JS / 图片资源，方便你学习首页“移动叶子背景”的实现。

> 说明：这个包本身不内置原网站素材。你需要在自己的电脑上运行脚本，从公开页面下载资源。
> 请仅用于个人学习、研究、非商业展示，不要二次售卖或商用。

---

## Windows 最简单用法

1. 解压本 zip
2. 双击：

```text
一键下载-入口页叶子背景.bat
```

下载完成后看这个文件夹：

```text
downloads/original-entry-leaf-background/
```

里面会有：

```text
page/index.html                 原入口页 HTML
assets/                         入口页加载的 CSS / JS / 图片资源
local-preview.html              本地预览入口
LEAF_BACKGROUND_CANDIDATES.md   疑似叶子背景相关资源/关键词报告
```

---

## 如果双击失败

确认你电脑安装了 Node.js：

```bash
node -v
```

没有的话先安装 Node.js LTS。

然后在当前目录打开终端运行：

```bash
node download-leaf-entry.mjs
```

---

## 下载后怎么找“叶子背景”

用 VS Code 打开：

```text
downloads/original-entry-leaf-background/
```

然后按：

```text
Ctrl + Shift + F
```

搜索：

```text
leaf
leaves
background
animate
animation
fall
float
move
```

如果是中文变量，也可以搜：

```text
叶
飘
背景
```

---

## 为什么不是只给一个 leaf.png？

因为这个首页的移动叶子可能不是单独一张图片，常见实现有几种：

1. CSS 动画 + 多个 DOM 元素
2. JS 生成叶子节点
3. SVG / PNG 贴图
4. 打包后的 Vite JS bundle 里动态生成
5. CSS background-image + keyframes

所以脚本会把入口页实际引用的资源保存下来，然后生成关键词报告，帮你定位对应实现。
