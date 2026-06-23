const { chromium } = require("F:/AIcoding/SKILLS/post-to-wechat/2026-04-08/node_modules/playwright");
const path = require("node:path");

const baseDir = path.resolve(__dirname, "..", "imgs");
const files = [
  "cover",
  "01-out-of-hospital-gap",
  "02-chronic-care-loop",
  "03-process-connection-challenges",
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 2 });
  page.setDefaultTimeout(90_000);

  for (const name of files) {
    const svgPath = path.join(baseDir, `${name}.svg`);
    const pngPath = path.join(baseDir, `${name}.png`);
    await page.goto(`file:///${svgPath.replace(/\\/g, "/")}`);
    await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: 1200, height: 675 } });
    console.log(`exported ${pngPath}`);
  }

  await browser.close();
})();
