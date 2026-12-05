# One-KVM 文档（VitePress）

本仓库是 One-KVM 的文档站，使用 VitePress 构建，只包含 **One-KVM Rust** 文档。

旧版 MkDocs 文档已归档到 `old` 分支。

## 开发

```bash
npm install
npm run dev        # http://localhost:5173
```

## 构建

```bash
npm run build
npm run preview    # 预览构建产物
```

构建产物位于 `docs/.vitepress/dist`。

## 目录结构

```text
.
├── docs/                 # 站点根目录（中文为根 locale）
│   ├── .vitepress/       # VitePress 配置与主题
│   ├── en/               # 英文 locale
│   └── public/           # 图片、脚本等静态资源
├── scripts/
│   └── deploy-edgeone.sh # EdgeOne Makers 部署脚本
└── package.json
```

## 部署

使用 EdgeOne Makers 部署：

```bash
./scripts/deploy-edgeone.sh
```

首次使用前复制 `.env.edgeone.example` 为 `.env.edgeone`，填写项目名和 API Token。

构建输出目录默认为 `docs/.vitepress/dist`，可通过 `EDGEONE_SITE_DIR` 覆盖。
