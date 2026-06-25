# 个人简历展示站

这是一个静态中文个人简历单页站，内容来自 `项目经历简历版_项目难点亮点.docx`，技术栈为 Vue 3、TypeScript、Vite。

## 本地运行

```bash
pnpm install
pnpm run dev
```

也可以使用 `npm install` 和 `npm run dev`，Netlify 配置仍按 `npm run build` 执行生产构建。

## 构建

```bash
npm run build
```

构建产物会输出到 `dist/`。

## 修改个人信息

基础信息、项目经历、技能标签都在 `src/data/resume.ts`。当前姓名、邮箱、手机号、GitHub 使用占位符，上线前替换即可。

## Netlify 部署

推荐路线是 GitHub + Netlify：

1. 新建 GitHub 仓库并推送当前项目。
2. 登录 Netlify，选择 `Add new site` -> `Import an existing project`。
3. 选择 GitHub 仓库。
4. 构建命令使用 `npm run build`，发布目录使用 `dist`。
5. 部署完成后会得到 `https://<site-name>.netlify.app` 形式的长期访问链接。

本项目已包含 `netlify.toml`，Netlify 会自动读取构建配置。

## 图片资产

首屏背景图由内置图片生成工具生成，并保存到 `public/images/hero-dashboard.png`。原始生成文件保留在 Codex 默认生成目录中。
