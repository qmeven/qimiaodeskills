const fs = require("node:fs");

const md = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer-reference-style.md", "utf8");
const html = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer-reference-style.html", "utf8");

const required = [
  "一份真实的住院病案",
  "真正让医生和管理者头疼",
  "医疗AI真正难的",
  "信息层 —— 知识怎么被正确存储和调用",
  "文档太长",
  "适应症和禁忌症",
  "成人剂量和儿童剂量",
  "热更新机制",
  "诊室里的声音太多了",
  "先开个头颅CT",
  "Speaker Diarization",
  "系统输出的是",
  "引用回溯",
  "AI语音外呼",
  "不是记录对话，而是决定什么能被写进",
  "不构成医疗或法律等专业建议",
];

const result = {
  missingMd: required.filter((x) => !md.includes(x)),
  missingHtml: required.filter((x) => !html.includes(x)),
  placeholders: html.includes("WECHATIMGPH_"),
  htmlImages: (html.match(/<img /g) || []).length,
  mdHeadings: (md.match(/^## /gm) || []).length,
  mdImages: (md.match(/!\[/g) || []).length,
  mdSeparators: Math.max(0, (md.match(/^---$/gm) || []).length - 1),
};

console.log(JSON.stringify(result, null, 2));
process.exit(result.missingMd.length || result.missingHtml.length || result.placeholders || result.htmlImages !== 3 ? 1 : 0);
