const fs = require("node:fs");

const md = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer-wechat.md", "utf8");
const html = fs.readFileSync("post-to-wechat/2026-04-27/clinic-record-medical-ai-information-layer-wechat.html", "utf8");

const required = [
  "一份真实的住院病案，薄一点的几十页，厚一点的上百页。",
  "真正让医生和管理者头疼的",
  "如何在一个高风险场景里，让AI的行为变得可控。",
  "医疗AI真正难的，不是让模型变得更聪明，而是让它在关键场景里不犯错。",
  "聪明是加分项，不犯错是及格线。",
  "信息层 —— 知识怎么被正确存储和调用",
  "决策层 —— 系统怎么在不确定的情况下做出安全判断",
  "业务层 —— 产品怎么在真实环境里持续运转",
  "文档太长",
  "最直觉的做法是按字符数切",
  "一个切分块里同时包含了适应症和禁忌症的内容",
  "成人剂量和儿童剂量是不同级别的信息",
  "在错误的信息基础上，给出一个看起来正确的回答",
  "怎么限制模型可引用的信息范围",
  "热更新机制",
  "检索质量监控",
  "诊室里谁在说话",
  "最难的不是听不清，是听得太多",
  "我这阵子一直头疼",
  "先开个头颅CT",
  "这段对话里，谁说的是有效信息？",
  "患者说头疼——有效，这是主诉。",
  "没休息好",
  "主诉写",
  "无压痛",
  "血压140/90，偏高",
  "Speaker Diarization",
  "麦克风阵列",
  "声纹识别",
  "医生的判断是权威信息源",
  "晨起头痛",
  "语音识别只是第一层",
  "草稿",
  "定稿",
  "家属描述的信息",
  "系统置信度较低的内容",
  "疑似诊断",
  "引用回溯",
  "AI在这个场景里的角色不是替代医生，而是帮医生减少重复劳动。",
  "医疗场景里的信息，天然就是多源、混合、有冲突的。",
  "AI语音外呼",
  "stakes 更高",
  "当信息互相矛盾时，怎么做出正确的取舍",
  "医生说的比家属说的更可信",
  "医疗AI在这里要做的，不是记录对话，而是决定什么能被写进",
  "本文为个人学习过程中的整理与思考，仅供交流参考，不构成医疗或法律等专业建议。",
];

const missingInMd = required.filter((item) => !md.includes(item));
const missingInHtml = required.filter((item) => !html.includes(item));

const result = {
  markdownChars: md.length,
  htmlChars: html.length,
  missingInMarkdown: missingInMd,
  missingInHtml,
  headingCount: (md.match(/^## /gm) || []).length,
  quoteCount: (md.match(/^> /gm) || []).length,
  imageCountMarkdown: (md.match(/!\[/g) || []).length,
  imageCountHtml: (html.match(/<img /g) || []).length,
  hasBeigeContainer: html.includes("background: #f5f0e8"),
  placeholdersRemain: html.includes("WECHATIMGPH_"),
};

console.log(JSON.stringify(result, null, 2));
process.exit(
  missingInMd.length ||
    missingInHtml.length ||
    result.imageCountHtml !== 3 ||
    result.placeholdersRemain ||
    !result.hasBeigeContainer
    ? 1
    : 0,
);
