# VPNcnGo (`vpncngo.top`) — Eleventy (11ty) 静态站点

本项目已从 Astro 全面切换为 **Eleventy (11ty) v3**（纯 JavaScript 静态站点生成器，零原生二进制插件冲突），配合 Nunjucks 模板与 Markdown 内容集合，输出纯语义 HTML 与原生 CSS 至 `_site/` 目录。

---

## 一、本地预览与构建

```bash
# 1. 安装依赖（如尚未安装）
npm install

# 2. 启动本地开发预览（默认 http://localhost:8080）
npm run dev

# 3. 构建静态输出至 _site/
npm run build
```

> 所有输出到 `_site/` 的 CSS、JS、图片与站内页面链接均通过 `eleventy.config.js` 的 `rel` 过滤器自动转为**标准相对路径**，直接双击 `_site/index.html`（`file://` 协议）或上传 `_site/` 到 `vpncngo.top` 均可正常加载与跳转。

---

## 二、目录结构与内容维护

- `eleventy.config.js`：Eleventy 配置、相对路径过滤器 `rel`、目录提取与相关文章计算
- `src/_data/site.js`：全站名称、域名、导航与栏目配置
- `src/_data/providers.json`：服务商排行与推荐档案（含 `source` 与 `updatedDate`）
- `src/_includes/base.njk` / `article.njk`：左侧固定导览栏框架与文章布局
- `src/articles/`：按栏目分类的 Markdown 文章（`recommendations/`、`reviews/`、`knowledge/`、`tutorials/`、`blog/`）
- `_site/`：构建产物目录，可直接部署至 Cloudflare Pages / Vercel / Nginx
