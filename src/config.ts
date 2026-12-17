import profile from "./data/profile.json";

export type Locale = "en" | "zh";
export type SiteConfig = typeof profile;
export const siteLocale = profile.locale as Locale;

export function getAssetPath(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
}

function resolveLanguageLink(path: string) {
  // Each branch serves one language locally; the published site contains both.
  return import.meta.env.DEV
    ? new URL(path, import.meta.env.SITE || "https://ysdatasci.github.io").href
    : path;
}

export function getAlternatePage(locale: Locale = siteLocale, page: "" | "resume" = "") {
  const prefix = locale === "en" ? "/zh" : "";
  return resolveLanguageLink(`${prefix}/${page ? `${page}/` : ""}`);
}

export function getAlternateResume(locale: Locale = siteLocale) {
  return resolveLanguageLink(locale === "en"
    ? "/zh/assets/resumes/yansong-huang-resume-zh.pdf"
    : "/assets/resumes/yansong-huang-resume-en.pdf");
}

const labels = {
  en: {
    menu: "Menu", about: "About Me", experience: "Experience", projects: "Product & Data Projects",
    research: "Research", education: "Education", awards: "Awards & Credentials",
    honors: "Honors & Awards", certificates: "Certifications", contact: "Contact",
    hello: "Hello! 👋", intro: "I'm", download: "Résumé", downloadPdf: "Download résumé (PDF)",
    backTop: "Back to top ↑", skip: "Skip to main content", mainNav: "Main navigation",
    footerNav: "Footer navigation", email: "Send email", phone: "Call", emblem: "emblem",
    switchLabel: "切换到中文", switchText: "中文", otherResume: "中文简历 (PDF)",
    navigation: ["About", "Experience", "Projects", "Research", "Education", "Contact"],
    shortNavigation: ["About", "Work", "Projects", "Research", "Education", "Contact"],
    resumeTitle: "Résumé", profile: "Profile", skills: "Skills", selectedProjects: "Selected Projects",
    resumeProfile: "Master's student researching knowledge graphs, with experience in B2B SaaS product delivery and data engineering. Seeking opportunities in AI product management and AI-driven data products.",
  },
  zh: {
    menu: "导航", about: "关于我", experience: "实习经历", projects: "产品与数据实践",
    research: "研究探索", education: "教育背景", awards: "荣誉证书",
    honors: "荣誉与奖项", certificates: "资格与证书", contact: "联系",
    hello: "你好！👋", intro: "我是", download: "下载简历", downloadPdf: "下载中文简历 PDF",
    backTop: "回到顶部 ↑", skip: "跳转到主要内容", mainNav: "主导航",
    footerNav: "页脚导航", email: "发送邮件", phone: "拨打电话", emblem: "校徽",
    switchLabel: "Switch to English", switchText: "English", otherResume: "English résumé (PDF)",
    navigation: ["关于我", "实习经历", "项目实践", "研究探索", "教育背景", "联系"],
    shortNavigation: ["关于", "实习", "项目", "研究", "教育", "联系"],
    resumeTitle: "个人简历", profile: "个人概述", skills: "核心技能", selectedProjects: "精选项目",
    resumeProfile: "华中科技大学图书情报硕士在读，研究知识图谱，具备 ToB SaaS 产品交付和数据工程实践。求职方向为 AI 产品经理、AI 数据产品，关注从用户需求、数据分析到产品落地的完整过程。",
  },
};

export function getSiteConfig(locale: Locale = siteLocale): SiteConfig {
  if (locale !== siteLocale) throw new Error("This branch contains one language; use the corresponding language branch.");
  return {
    ...profile,
    resume: getAssetPath(profile.resume),
    education: profile.education.map(education => ({ ...education, emblem: getAssetPath(education.emblem) })),
  };
}

export function getLabels(locale: Locale = siteLocale) {
  return labels[locale];
}

export function getNavigation(locale: Locale = siteLocale) {
  const ui = getLabels(locale);
  return ["about", "experience", "projects", "research", "education", "contact"].map((id, index) => ({
    href: `#${id}`, label: ui.navigation[index], short: ui.shortNavigation[index],
  }));
}
