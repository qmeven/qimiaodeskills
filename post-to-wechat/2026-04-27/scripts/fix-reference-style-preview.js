const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "clinic-record-medical-ai-information-layer-reference-style.html");
let html = fs.readFileSync(htmlPath, "utf8");

const imageTag = (name) => {
  const abs = path.join(root, "imgs", `${name}.png`);
  return `<img src="imgs/${name}.png" data-local-path="${abs}" style="display:block;width:100%;margin:1.5em auto;">`;
};

html = html.replace(/<title>.*?<\/title>/, "<title>诊室里谁说的话，才能被写进病历？</title>");
html = html.replace(/WECHATIMGPH_1/g, imageTag("01-three-layer-framework"));
html = html.replace(/WECHATIMGPH_2/g, imageTag("02-knowledge-boundary"));
html = html.replace(/WECHATIMGPH_3/g, imageTag("03-dialogue-to-record"));

fs.writeFileSync(htmlPath, html, "utf8");
