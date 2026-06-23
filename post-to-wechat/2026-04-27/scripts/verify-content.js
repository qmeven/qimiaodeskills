const fs = require("node:fs");

const md = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer.md", "utf8");
const html = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer.html", "utf8");

const required = [
  "一份真实的住院病案，薄一点的几十页，厚一点的上百页。",
  "真正让医生和管理者头疼的，往往不是",
  "如何在一个高风险场景里，让AI的行为变得可控。",
  "医疗AI真正难的，不是让模型变得更聪明，而是让它在关键场景里不犯错。",
  "信息层",
  "决策层",
  "业务层",
  "信息层解决的是",
  "这篇先聊信息层",
  "一、从",
  "知识库",
  "按字符数切",
  "适应症",
  "禁忌症",
  "成人剂量",
  "儿童剂量",
  "按语义结构切通常会更合理",
  "在错误的信息基础上，给出一个看起来正确的回答",
  "怎么限制模型可引用的信息范围",
  "热更新机制",
  "检索质量监控",
  "二、从",
  "最难的不是听不清，是听得太多",
  "患者",
  "家属",
  "医生",
  "先开个头颅CT",
  "这段对话里，谁说的是有效信息？",
  "患者说头疼",
  "家属说",
  "主观判断",
  "无压痛",
  "患者说",
  "血压140/90",
  "Speaker Diarization",
  "麦克风阵列",
  "声纹识别",
  "医生的判断是权威信息源",
  "患者说",
  "晨起头痛",
  "语音识别只是第一层",
  "系统输出的是",
  "草稿",
  "家属描述的信息",
  "系统置信度较低",
  "疑似诊断",
  "引用回溯",
  "AI在这个场景里的角色不是替代医生",
  "医疗场景里的信息，天然就是多源、混合、有冲突的。",
  "AI语音外呼",
  "stakes 更高",
  "当信息互相矛盾时，怎么做出正确的取舍",
  "医生说的比家属说的更可信",
  "不是记录对话，而是决定什么能被写进",
  "信息层解决的是",
  "不构成医疗或法律等专业建议",
];

const missingInMd = required.filter((item) => !md.includes(item));
const missingInHtml = required.filter((item) => !html.includes(item));

const result = {
  markdownChars: md.length,
  htmlChars: html.length,
  missingInMarkdown: missingInMd,
  missingInHtml,
  hasBeigeContainer: html.includes("background: #f5f0e8"),
  imageTags: (html.match(/<img /g) || []).length,
};

console.log(JSON.stringify(result, null, 2));
process.exit(missingInMd.length || missingInHtml.length || !result.hasBeigeContainer ? 1 : 0);
