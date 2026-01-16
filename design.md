# 项目概览
这是一个使用 Next.js App Router 的前端模板项目，适合快速开始页面开发与样式迭代。

## 目录结构
```
/
├─ app/
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ public/
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ eslint.config.mjs
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ tsconfig.json
└─ README.md
```

## 技术要点
- 框架：Next.js 16（App Router，入口在 `app/` 目录）
- 语言：TypeScript
- 运行脚本：`dev`、`build`、`start`、`lint`
- 样式：全局样式在 `app/globals.css`，通过 `postcss.config.mjs` 配置
- 字体：模板默认使用 `next/font`（README 提及 Geist）
- 代码规范：ESLint（`eslint.config.mjs`，依赖 `eslint-config-next`）
