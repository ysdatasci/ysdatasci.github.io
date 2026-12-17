import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, copyFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const port = 4332;
const { locale } = JSON.parse(await readFile(resolve(root, "src/data/profile.json"), "utf8"));
if (!["en", "zh"].includes(locale)) throw new Error("Unsupported profile locale");
const server = spawn(process.execPath, ["node_modules/astro/astro.js", "preview", "--host", "127.0.0.1", "--port", String(port)], {
  cwd: root, stdio: "ignore",
});
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try { if ((await fetch(`http://127.0.0.1:${port}/resume/`)).ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  if (!ready) throw new Error("Preview server did not start. Run npm run build first.");
  if (process.env.CHROME_PATH) {
    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  } else {
    try { browser = await chromium.launch({ channel: "chrome", headless: true }); }
    catch { browser = await chromium.launch({ headless: true }); }
  }
  await mkdir(resolve(root, "output/pdf"), { recursive: true });
  await mkdir(resolve(root, "public/assets/resumes"), { recursive: true });
  await mkdir(resolve(root, "dist/assets/resumes"), { recursive: true });
  {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1200 } });
    await page.goto(`http://127.0.0.1:${port}/resume/`, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.locator(".sheet").evaluateAll(sheets => sheets.map((sheet, index) => {
      const last = sheet.querySelector(":scope > section:last-of-type");
      const footer = sheet.querySelector("footer");
      return { page: index + 1, overflow: last.getBoundingClientRect().bottom > footer.getBoundingClientRect().top - 8 };
    }).filter(result => result.overflow));
    if (overflow.length) throw new Error(`${locale} résumé overlaps footer: ${JSON.stringify(overflow)}`);
    const filename = `yansong-huang-resume-${locale}.pdf`;
    await page.pdf({ path: resolve(root, "output/pdf", filename), format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
    await copyFile(resolve(root, "output/pdf", filename), resolve(root, "public/assets/resumes", filename));
    await copyFile(resolve(root, "output/pdf", filename), resolve(root, "dist/assets/resumes", filename));
    await page.close();
    console.log(`Exported ${filename}`);
  }
  // Preserve the previously published résumé URL for this language branch.
  await copyFile(resolve(root, `output/pdf/yansong-huang-resume-${locale}.pdf`), resolve(root, "public/assets/huang-yansong-resume.pdf"));
  await copyFile(resolve(root, `output/pdf/yansong-huang-resume-${locale}.pdf`), resolve(root, "dist/assets/huang-yansong-resume.pdf"));
} finally {
  await browser?.close();
  server.kill("SIGTERM");
}
