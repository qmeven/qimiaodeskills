const { chromium } = require("F:/AIcoding/SKILLS/post-to-wechat/2026-04-08/node_modules/playwright");
const path = require("node:path");

const htmlPath = path.resolve(__dirname, "..", "clinic-record-medical-ai-information-layer.html");
const screenshotPath = path.resolve(__dirname, "..", "clinic-record-medical-ai-information-layer-preview.png");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2 });
  await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`);
  await page.waitForLoadState("load");
  const result = await page.evaluate(() => {
    const section = document.querySelector("section.container");
    const images = [...document.querySelectorAll("img")];
    return {
      title: document.title,
      sectionBackground: section ? getComputedStyle(section).backgroundColor : null,
      paragraphCount: document.querySelectorAll("p").length,
      imageCount: images.length,
      imageComplete: images.map((img) => img.complete && img.naturalWidth > 0),
      bodyTextStart: document.body.innerText.slice(0, 80),
    };
  });
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await browser.close();
  console.log(JSON.stringify({ ...result, screenshotPath }, null, 2));
})();
