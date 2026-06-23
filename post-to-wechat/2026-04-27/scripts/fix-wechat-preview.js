const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "clinic-record-medical-ai-information-layer-wechat.html");
let html = fs.readFileSync(htmlPath, "utf8");

const imageTag = (name) => {
  const abs = path.join(root, "imgs", `${name}.png`);
  return `<img src="imgs/${name}.png" data-local-path="${abs}" style="display:block;width:100%;margin:1.5em auto;">`;
};

html = html.replace(/<title>.*?<\/title>/, "<title>诊室里谁说的话，才能被写进病历？</title>");
html = html.replace(
  /<body style="[^"]*">/,
  '<body style="padding: 24px; background: #ffffff; max-width: 860px; margin: 0 auto; font-family: -apple-system-font,BlinkMacSystemFont, Helvetica Neue, PingFang SC, Hiragino Sans GB , Microsoft YaHei UI , Microsoft YaHei ,Arial,sans-serif; font-size: 16px; line-height: 1.75; text-align: left;">',
);
html = html.replace(
  /<section class="container" style="[^"]*">/,
  '<section class="container" style="font-family: -apple-system-font,BlinkMacSystemFont, Helvetica Neue, PingFang SC, Hiragino Sans GB , Microsoft YaHei UI , Microsoft YaHei ,Arial,sans-serif; font-size: 16px; line-height: 1.75; text-align: left; background: #f5f0e8; padding: 22px 18px; border-radius: 10px; box-sizing: border-box;">',
);
html = html.replace(/WECHATIMGPH_1/g, imageTag("01-three-layer-framework"));
html = html.replace(/WECHATIMGPH_2/g, imageTag("02-knowledge-boundary"));
html = html.replace(/WECHATIMGPH_3/g, imageTag("03-dialogue-to-record"));

fs.writeFileSync(htmlPath, html, "utf8");
