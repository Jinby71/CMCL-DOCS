# CMCL-DOCS

CraftMC Launcher 的中文文档站，基于 [VitePress](https://vitepress.dev) 构建。项目当前处于内测阶段，文档不提供安装包获取方式。

## 本地开发

需要 Node.js 22 或更高版本。

```bash
npm ci
npm run docs:dev
```

开发服务器默认运行在 `http://localhost:5173`。

## 构建

```bash
npm run docs:build
```

构建产物输出到 `.vitepress/dist`。本地预览构建结果：

```bash
npm run docs:preview
```

## 目录结构

```text
.
├── .github/workflows/ci.yml   构建校验
├── .vitepress/
│   ├── config.mts             站点配置
│   └── theme/                 主题入口
├── dev/                       开发者文档
├── index.md                   站点首页
├── getting-started.md         快速开始
├── features.md                功能总览
├── loaders.md                 模组加载器
├── faq.md                     常见问题
├── license.md                 许可证说明
└── LICENSE                    GPLv3 全文
```

## 部署

站点由 Cloudflare Pages 连接本仓库构建。推送 `main` 后自动部署，Pull Request 生成预览地址。

Cloudflare Pages 构建配置：

| 项目 | 值 |
| --- | --- |
| 框架预设 | VitePress |
| 构建命令 | `npm run docs:build` |
| 输出目录 | `.vitepress/dist` |
| Node.js 版本 | 22 |

站点部署在根路径，`config.mts` 不设 `base`，站内链接与静态资源按 `/` 解析。改用子路径部署时，在 `config.mts` 中设置 `base`。

Pull Request 另由 `.github/workflows/ci.yml` 执行构建校验，用于拦截编译错误，不产出部署。

## 许可证

本项目依照 GNU General Public License version 3（GPLv3）发布，详见仓库根目录的 `LICENSE` 文件，或站内[许可证说明](license.md)。
