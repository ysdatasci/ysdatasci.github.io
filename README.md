# 黄彦松的个人主页

基于 [Ryan Fitzgerald / DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) 模板，使用 Astro 5、Tailwind CSS 4 和 TypeScript。保留模板的首屏渐变、代码符号背景、分栏布局、项目卡片与经历时间线，加入中文资料、荣誉证书和简历下载。

## 本地开发

使用 Node.js 22.13 或更新版本（`.nvmrc` 选择 Node.js 22）。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址（默认 http://localhost:4321）。

```sh
npm run check
npm run build
npm run preview
```

构建产物位于 `dist/`。

## 更新内容

- `src/config.ts`：姓名、简介、联系方式、能力分组、产品项目、研究实践、经历、教育、荣誉和证书。
- `public/assets/huang-yansong-resume.pdf`：下载的简历；替换为新 PDF 即可更新。当前使用 AI 数据产品版本，网站副本的邮箱已更新；桌面原始文件保持原样。PDF 与网页内容分别维护。
- `public/assets/schools/`：学校校徽；对应路径在 `src/config.ts` 的教育经历中配置。
- `src/components/`：模板各区块。
- `src/styles/global.css`：中文字体回退、锚点滚动和可访问性样式。
- `astro.config.mjs`：正式域名。

项目 `link` 留空时展示普通卡片，填入真实项目地址后显示可点击链接及箭头。

## GitHub Pages

仓库已配置 `.github/workflows/deploy.yml`，推送到 `main` 后构建并部署 `dist/`。首次启用时，在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。也可在 Actions 中手动运行工作流。

站点为用户主页 `https://ysdatasci.github.io/`，无需子路径 `base`。

## 模板来源与许可

模板来源：[RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio)，导入版本 `852d650fb0a8cf0c98f874af5a56a0a9b7d7d4b7`。

模板采用 MIT License，原作者版权声明保留于 `LICENSE.md`。

校徽素材保留原有颜色与比例：华中师范大学取自[学校官网校徽页](https://www.ccnu.edu.cn/info/1039/35125.htm)；华中科技大学取自[维基百科校徽文件](https://en.wikipedia.org/wiki/File:Huazhong_University_of_Science_and_Technology_logo.png)，并参照[学校标识系统](https://vi.hust.edu.cn/jcbf/bzgf/xhgf.htm)核对。校徽仅用于展示教育背景。
