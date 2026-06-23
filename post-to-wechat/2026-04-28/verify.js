const fs = require("node:fs");

const md = fs.readFileSync("post-to-wechat/2026-04-28/clinic-record-medical-ai-information-layer.md", "utf8");
const html = fs.readFileSync("post-to-wechat/2026-04-28/clinic-record-medical-ai-information-layer.html", "utf8");

const required = [
  "真正让医生和管理者头疼的",
  "如何在一个高风险场景里，让 AI 的行为变得可控",
  "知识怎么被正确存储，信息怎么被正确记录",
  "在错误的信息基础上，给出一个看起来正确的回答",
  "诊室里的声音太多了，而且不是所有声音都有用",
  "系统输出的是&quot;草稿&quot;，而不是&quot;定稿&quot;",
  "AI 在这个场景里的角色不是替代医生",
  "医疗场景里的信息，天然就是多源、混合、有冲突的",
  "当信息互相矛盾时，怎么做出正确的取舍",
  "本文为个人现阶段学习过程中的整理与思考",
];

const mdRequired = required.map((x) => x.replace(/&quot;/g, "\""));

const result = {
  missingMd: mdRequired.filter((x) => !md.includes(x)),
  missingHtml: required.filter((x) => !html.includes(x)),
  mdH2: (md.match(/^## /gm) || []).length,
  mdImages: (md.match(/!\[/g) || []).length,
  mdSeparators: Math.max(0, (md.match(/^---$/gm) || []).length - 1),
  htmlImages: (html.match(/<img /g) || []).length,
  placeholdersRemain: html.includes("WECHATIMGPH_"),
  hasReferenceContainer: html.includes("background-color: rgba(250, 249, 245, 1)") && html.includes("border-radius: 25px"),
  hasWarmQuote: html.includes("background: #fffdf8") && html.includes("border-left: 10px solid #edb39f"),
};

console.log(JSON.stringify(result, null, 2));
process.exit(
  result.missingMd.length ||
    result.missingHtml.length ||
    result.htmlImages !== 3 ||
    result.placeholdersRemain ||
    !result.hasReferenceContainer ||
    !result.hasWarmQuote
    ? 1
    : 0,
);
