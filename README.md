# Yansong Huang / 黄彦松 · Portfolio

基于 DevPortfolio、Astro 5 和 Tailwind CSS 4。英文和中文使用独立 Git 分支维护，部署时组合为一个站点，保留语言切换。

## 分支

| 分支 | 用途 | 线上主页 |
| --- | --- | --- |
| `main` | 英文网页与英文简历，默认发布版本 | `https://ysdatasci.github.io/` |
| `codex/chinese` | 中文网页与中文简历 | `https://ysdatasci.github.io/zh/` |
| `codex/english-backup` | 本次拆分前的英文首页版本快照，提交 `61f99fc` | 不自动部署 |

每个语言分支只保存本语言的 `src/data/profile.json` 和简历 PDF。备份分支保留拆分前的原始目录与双语配置，不参与日常更新。

## 本地开发

使用 Node.js 22.13 或更新版本。

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

两个语言分支在本地均从 `/` 显示各自语言，简历预览位于 `/resume/`。线上语言切换需要两个分支的部署产物共同提供。

本地开发时，语言切换和另一语言的简历链接打开线上对应版本，避免切回当前分支的本地根目录或访问不存在的文件。线上构建仍使用站内相对路径，在两个分支的组合产物之间切换。

## 更新内容

1. 切换到需要修改的语言分支：`git switch main` 或 `git switch codex/chinese`。
2. 修改 `src/data/profile.json`。`locale` 标识分支语言，其他字段包含个人资料、实习、项目、研究、教育、荣誉与证书。
3. 如需更新简历，执行 `npm run resume:pdf`，检查后提交 PDF 和网页源码。
4. 推送当前分支。任一语言分支更新都会重新构建并发布两种语言。

`src/config.ts` 管理界面文案与路径；`src/layouts/Portfolio.astro` 和 `src/layouts/Resume.astro` 分别为网页、两页 A4 简历模板；`src/components/` 为页面组件。

两个分支的正文独立维护。涉及共用组件或构建流程的修改，需要同步到另一个语言分支。

## 简历文件

英文分支的文件名为 `yansong-huang-resume-en.pdf`，中文分支为 `yansong-huang-resume-zh.pdf`，均存放在 `output/pdf/` 与 `public/assets/resumes/`。旧下载地址 `public/assets/huang-yansong-resume.pdf` 保留为当前分支语言的兼容副本。

`npm run resume:pdf` 只导出当前分支语言。需要 Google Chrome 或 Playwright Chromium；没有 Chrome 时可运行 `npx playwright install chromium`，也可通过 `CHROME_PATH` 指定浏览器。导出脚本会检查分页，并将 PDF 同步到源码和当前构建产物。

## GitHub Pages

`.github/workflows/deploy.yml` 在 `main` 或 `codex/chinese` 更新时运行：

- 检出 `main`，检查并构建英文页面到站点根目录。
- 检出 `codex/chinese`，使用 `SITE_BASE=/zh` 构建中文页面到 `/zh/`。
- 合并两份构建产物，并通过 GitHub Pages 发布。

Pages 发布源为 GitHub Actions。`github-pages` 环境允许 `main` 与 `codex/chinese` 发布；备份分支不触发自动部署。域名在 `astro.config.mjs` 配置。

## 模板与素材

模板来自 [RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio)，导入版本 `852d650fb0a8cf0c98f874af5a56a0a9b7d7d4b7`；MIT 版权声明见 `LICENSE.md`。

华中师范大学校徽来自[学校官网](https://www.ccnu.edu.cn/info/1039/35125.htm)；华中科技大学校徽来自[维基百科校徽文件](https://en.wikipedia.org/wiki/File:Huazhong_University_of_Science_and_Technology_logo.png)，参照[学校标识系统](https://vi.hust.edu.cn/jcbf/bzgf/xhgf.htm)核对。
