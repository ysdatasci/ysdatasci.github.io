# Yansong Huang / 黄彦松 · Portfolio

基于 [Ryan Fitzgerald / DevPortfolio](https://github.com/RyanFitzgerald/devportfolio)，使用 Astro 5、Tailwind CSS 4 和 TypeScript。中英文内容共用页面组件，英文为 GitHub Pages 默认首页。

## 页面与简历

| 内容 | 英文 | 中文 |
| --- | --- | --- |
| 个人主页 | `/` | `/zh/` |
| 可打印简历页面 | `/resume/` | `/zh/resume/` |
| 简历 PDF 下载 | `/assets/resumes/yansong-huang-resume-en.pdf` | `/assets/resumes/yansong-huang-resume-zh.pdf` |
| 项目内 PDF 成品 | `output/pdf/yansong-huang-resume-en.pdf` | `output/pdf/yansong-huang-resume-zh.pdf` |

首页始终展示英文，不按浏览器语言自动跳转。右上角切换网站语言；各页下载本语言简历，页脚也提供另一语言的简历链接。页面包含独立的 `lang`、canonical 和 `hreflang` 元数据。

## 本地开发

使用 Node.js 22.13 或更新版本（`.nvmrc` 选择 Node.js 22）。

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

本地地址默认 `http://localhost:4321`；构建产物位于 `dist/`。

## 内容维护

- `src/data/en.json` / `src/data/zh.json`：两种语言的个人资料、能力、实习、项目、研究、教育、荣誉和证书；修改事实或数字时同步更新两份。
- `src/config.ts`：语言类型、界面文案、导航和配置读取。
- `src/layouts/Portfolio.astro`：共用主页布局及语言元数据。
- `src/layouts/Resume.astro`：共用两页 A4 简历排版，读取相同的数据源，选择两项代表性项目；研究、实习与荣誉同步展示。
- `src/components/`：共用页面组件，使用 `locale` 选择语言。
- `public/assets/schools/`：校徽；路径在各语言教育信息中配置。
- `astro.config.mjs`：正式站点 `https://ysdatasci.github.io`。

项目的 `link` 留空时展示普通卡片，填入公开项目地址后显示链接与箭头。公司英文名使用中文名称的拼音译写。

## 重新导出中英文简历

```sh
npm run resume:pdf
```

脚本先构建站点，再使用本机 Google Chrome 无头打印，检查内容与页脚是否重叠，并将两份 PDF 同时写入 `output/pdf/`、`public/assets/resumes/` 和当前 `dist/`。旧下载地址 `/assets/huang-yansong-resume.pdf` 保留为最新版中文简历的兼容副本。

需要 Chrome 或 Playwright Chromium。没有 Chrome 时，可执行 `npx playwright install chromium`；也可通过环境变量 `CHROME_PATH` 指定浏览器可执行文件。简历使用本机中英文字体，不加载远程字体。

更新网页内容后需要重新运行导出命令，并提交 PDF。GitHub Actions 使用仓库中已提交的 PDF，构建时无需安装浏览器。

## GitHub Pages

`.github/workflows/deploy.yml` 在推送到 `main` 时检查、构建并部署。仓库 Pages 的发布源应选择 **GitHub Actions**。用户主页无需 `base` 子路径。

## 模板与素材

DevPortfolio 导入版本：`852d650fb0a8cf0c98f874af5a56a0a9b7d7d4b7`。原作者 MIT 版权声明保留于 `LICENSE.md`。

校徽保留原有颜色与比例：华中师范大学来自[学校官网校徽页](https://www.ccnu.edu.cn/info/1039/35125.htm)；华中科技大学来自[维基百科校徽文件](https://en.wikipedia.org/wiki/File:Huazhong_University_of_Science_and_Technology_logo.png)，并参照[学校标识系统](https://vi.hust.edu.cn/jcbf/bzgf/xhgf.htm)核对。校徽用于展示教育背景。
