const { chromium } = require("F:/AIcoding/SKILLS/post-to-wechat/2026-04-08/node_modules/playwright");
const path = require("node:path");

const baseDir = path.resolve(__dirname, "..", "imgs");
const svgPath = path.join(baseDir, "01-three-layer-framework.svg");
const pngPath = path.join(baseDir, "01-three-layer-framework.png");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 2 });
  await page.goto(`file:///${svgPath.replace(/\\/g, "/")}`);
  await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: 1200, height: 675 } });
  await browser.close();
  console.log(`exported ${pngPath}`);
})();
