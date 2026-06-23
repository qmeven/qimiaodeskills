const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const htmlPath = path.join(root, "clinic-record-medical-ai-information-layer.html");
let html = fs.readFileSync(htmlPath, "utf8");

const imageTag = (name) => {
  const abs = path.join(root, "imgs", `${name}.png`);
  return `<img src="imgs/${name}.png" data-local-path="${abs}" style="display:block;width:100%;margin:1.5em auto;">`;
};

html = html.replace(/<title>.*?<\/title>/, "<title>诊室里谁说的话，才能被写进病历？</title>");
html = html.replace(
  /<body style="[^"]*">/,
  '<body style="padding: 24px; background: #ffffff; max-width: 860px; margin: 0 auto; text-align: left; font-family: -apple-system-font,BlinkMacSystemFont, Helvetica Neue, PingFang SC, Hiragino Sans GB , Microsoft YaHei UI , Microsoft YaHei ,Arial,sans-serif; font-size: 15px; line-height: 2;">',
);
html = html.replace(
  /<section class="container" style="[^"]*">/,
  '<section class="container" style="text-align: left; font-family: -apple-system-font,BlinkMacSystemFont, Helvetica Neue, PingFang SC, Hiragino Sans GB , Microsoft YaHei UI , Microsoft YaHei ,Arial,sans-serif; font-size: 15px; line-height: 2; letter-spacing: 0px; font-weight: 400; background-color: rgba(250, 249, 245, 1); border: 1px solid rgba(255, 255, 255, 0.01); border-radius: 25px; padding: 12px 12px;">',
);
html = html.replace(
  /<blockquote class="blockquote" style="[^"]*">/g,
  '<blockquote class="blockquote" style="margin: 1.8em 0; background: #fffdf8; font-style: normal; padding: 1.15em 1.25em 1.15em 1.35em; border-left: 10px solid #edb39f; border-radius: 10px; color: #0F4C81; box-shadow: none;">',
);
html = html.replace(
  /(<blockquote class="blockquote" style="[^"]*"><p class="p" style=")[^"]*(")/g,
  '$1display: block; font-size: 1em; letter-spacing: 0.04em; color: #0F4C81; font-weight: bold; margin: 0;$2',
);
html = html.replace(/WECHATIMGPH_1/g, imageTag("01-three-layer-framework"));
html = html.replace(/WECHATIMGPH_2/g, imageTag("02-knowledge-boundary"));
html = html.replace(/WECHATIMGPH_3/g, imageTag("03-dialogue-to-record"));

fs.writeFileSync(htmlPath, html, "utf8");
