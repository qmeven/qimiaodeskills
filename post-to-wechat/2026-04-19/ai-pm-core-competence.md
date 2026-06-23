---
title: 当 AI 能做竞品调研、写 PRD、生成代码，产品经理的核心竞争力是什么？
slug: ai-pm-core-competence
summary: 当 AI 把竞品调研、PRD、原型和代码生成变得越来越容易，新人产品经理更需要把训练重心前移到问题定义与判断能力上。
description: 这篇文章从一次线下活动和作者自己的 PRD Skills 使用体验出发，讨论 AI 如何改变产品经理的入门训练方式，以及新人 PM 为什么不能把 AI 产出的完整文档误认为完整的产品思考。
coverImage: imgs/cover.png
---

# 当 AI 能做竞品调研、写 PRD、生成代码，产品经理的核心竞争力是什么？

上周参加了一个线下活动，一位产品经理在台上演示了四个场景：

**用一句话做竞品调研，用一张截图生成前端代码，用一段 demo 代码自动输出 PRD，还能在工具面板里直接预览视频播放效果。**

台下的人都在鼓掌，但我坐在那里，心里却有点彷徨。

这种感觉并不是因为我已经做了很多年产品经理，突然发现过去积累的经验被 AI 动摇了。

恰恰相反，我还没有那么多“历史包袱”。

我真正在意的是：我正在学习怎么做产品，正在学竞品调研、学 PRD、学怎么把一个需求拆清楚。可我发现，**AI 已经能把这些东西做得很像样**。

这让我意识到，一个更现实的问题可能不是“AI 会不会替代产品经理”，而是：

<section style="margin: 24px 0; padding: 18px 20px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F7FAFC;">
  <p style="margin: 0; font-size: 16px; line-height: 1.9; color: #0F4C81; font-weight: 700;">对于一个正在进入这个岗位的人来说，哪些能力最该练、最需要练？</p>
</section>

![AI 正在压缩产品工作的产出链路](imgs/01-ai-output-chain.png)

## 我亲眼看到的，和我自己试过的

先说活动上看到的。

**竞品调研**：给 AI 一个 query，它能自动拆解核心功能、用户体验，找到定位相似的竞品，输出一份结构化的对比分析报告。

**截图生成前端代码**：丢一张产品截图进去，AI 能直接生成对应的前端页面，完成度能达到 80%。

这些不是概念演示，是台上播放的实际操作录屏，整个流程跑得很顺。

---

再说我自己试过的。

以前实习的时候，我更多是和 ChatGPT、Gemini、扣子这些 AI 工具对话，让它们帮我生成一些 PRD 文本，作为参考和补充。那时候它更像一个**写作辅助工具**。

但最近我在自学时，开始尝试用 Skills 去写 PRD，感受明显不一样。

当 PRD 的结构、字段、页面说明、交互流程、边界情况被做成可复用模板后，AI 输出的就不只是“像样的文字”，而是**一份更接近团队规范的产品文档**。

这件事对我的冲击不在于“AI 会写几段话”，而在于它开始接近产品工作里**原本很基础、也很耗时间的一部分**。

## 一个更底层的问题

如果把这些变化连起来看，会发现一个更底层的问题。

**产品经理这个岗位，最早是为了解决什么问题而存在的？**

不是为了写 PRD，也不是为了画原型。

而是因为在一个复杂系统里：

- **用户**不知道怎么表达需求
- **业务**不知道怎么拆解问题
- **研发**不知道为什么要做这件事

所以需要一个角色，把不同的信息，在不同人之间**“翻译”和“对齐”**。

换句话说，产品经理的很大一部分价值，本来就是建立在**“信息转译”**之上的。

而转译，恰恰是目前 AI 进步最快的方向之一。

## 但 AI 的产出，真的能直接用吗？

说到这里，必须补一个很现实的反面。

我最近看到一份某团队内部的问题复盘，里面提到一个很典型的情况：**产品经理用 AI 生成原型图，前端拒绝接收。**

具体问题包括：

- 原型质量低，素材拼凑明显
- 评审流程依赖 AI 生成内容，缺少人工审核
- 简单页面也需要 UI 介入，因为原型达不到基本的可用性标准

换句话说，AI 确实能快速产出一份**“看起来像那么回事”**的原型，但从**“像那么回事”**到**“真正能用”**，中间还有一段不短的距离。

---

这件事让我想到另一个更隐蔽的问题：**AI 生成的 PRD、调研报告、竞品分析，很多人其实是囫囵吞枣的。**

什么意思呢？

AI 给你输出了一份结构完整的 PRD，你扫一眼觉得“好像都写了”，就直接拿去用。

但你有没有真的逐条想过：

- 这个功能为什么要这样设计？
- 这个交互流程是不是最优解？
- 这个边界 case 覆盖得全不全？

<section style="margin: 24px 0; padding: 18px 20px; border-left: 5px solid #FA5151; border-radius: 12px; background: #FFF7F6;">
  <p style="margin: 0; font-size: 16px; line-height: 1.9; color: #A93226; font-weight: 700;">如果没有，那 AI 不是在帮你做产品，而是在帮你跳过思考。</p>
  <p style="margin: 8px 0 0; font-size: 15px; line-height: 1.8; color: #7A3B32;">这才是真正危险的地方。</p>
</section>

## 不是“替代”，是入门训练方式变了

所以我的判断不是“AI 会不会替代产品经理”。

我的判断是：

<section style="margin: 24px 0; padding: 20px 22px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F5FAFF;">
  <p style="margin: 0; font-size: 17px; line-height: 1.9; color: #0F4C81; font-weight: 700;">当 AI 把产品入门基本功的产出变得很容易，新人 PM 更应该把训练重心前移到问题定义和判断能力上。</p>
</section>

换句话说，不是“AI 来了，PM 危险了”，而是**“AI 来了，PM 该练的东西变了”**。

竞品调研、写 PRD、画原型、梳理流程，这些仍然重要，但它们正在从**“需要花大量时间才能掌握的技能”**变成**“AI 可以辅助完成的产出”**。

那一个新人 PM，如果只是把精力放在练好这些产出上，会怎样？

可能会变成一个**“很会写文档、很会画原型”**的人，但未必是一个**“很知道该做什么”**的人。

![PM 能力正在从产出层前移到判断层](imgs/02-capability-layers.png)

## 我现在怎么看 PM 的能力分层

所以我现在更倾向于把 PM 能力分成两层。

<section style="margin: 22px 0; padding: 18px 18px; border: 1px dashed #A9A9A9; border-radius: 14px; background: #FCFCFC;">
  <p style="margin: 0 0 10px; font-size: 16px; line-height: 1.8; color: #333; font-weight: 700;">第一层：产出层</p>
  <p style="margin: 0; font-size: 15px; line-height: 1.9; color: #555;">调研报告、原型、流程图、PRD、需求说明。</p>
  <p style="margin: 10px 0 0; font-size: 15px; line-height: 1.9; color: #555;">这些东西仍然重要，但它们正在越来越容易被 AI 辅助完成。</p>
</section>

<section style="margin: 22px 0; padding: 18px 18px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F7FAFC;">
  <p style="margin: 0 0 10px; font-size: 16px; line-height: 1.8; color: #0F4C81; font-weight: 700;">第二层：判断层</p>
  <p style="margin: 0; font-size: 15px; line-height: 1.9; color: #333;">为什么要做、该不该做、先做什么、做到什么程度、在什么约束下做。</p>
</section>

对新人来说，真正危险的可能不是不会用 AI，而是**误以为 AI 产出了一份完整文档，自己就已经完成了产品思考**。

## 但如果 AI 连判断都能做呢？

写到这里，我自己也意识到一个问题。

我上面说“PM 应该把重心放在判断层”，但这个结论有一个前提：**AI 做不了判断。**

可如果 AI 继续发展呢？

现在 AI 输出的 PRD、原型、调研报告，确实还需要人不断和它对话调试，才能从“大致不错”变成“真正能用”。但这个**“需要调试”**的差距，正在缩小。

那如果有一天，AI 不需要调试了呢？

如果 AI 给出的判断比个人更全面、更精准，连页面的精细程度、审美品味都比人做得好呢？

**说实话，我不知道。**

---

但最近听到罗振宇一个说法，让我对这个问题有了新的理解。

他说，我们管它叫“人工智能”，但它真正的身份也许是**“实现智能”**。

我觉得这个说法很准确。因为 AI 最先冲击的，未必是“想法”本身，而是**把想法变成结果的过程**。

写文档，是一种实现。画原型，是一种实现。生成代码，也是一种实现。

过去这些事情需要人花很多时间、经过很多训练才能完成。但现在，AI 正在把它们变得**越来越快、越来越便宜**。

过去我们总说“创造力、审美、品味、判断力永远属于人”，但罗振宇说他越来越不信。因为当 AI 成为最好的设计师、医生、律师，人最后的稀缺性只剩下一件事：

<section style="margin: 24px 0; padding: 18px 20px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F7FAFC; text-align: center;">
  <p style="margin: 0; font-size: 20px; line-height: 1.8; color: #0F4C81; font-weight: 800;">告诉 AI 你要什么。</p>
</section>

## 所以，PM 最后的价值是什么？

如果顺着这个逻辑，回到产品经理这个岗位，我会这样想：

产品经理的工作，本质上也是在**“实现”**：把业务需求实现成产品功能，把用户痛点实现成解决方案。

而如果“实现”这件事越来越不值钱，那 PM 剩下的价值，确实就只剩下一个：

<section style="margin: 24px 0; padding: 18px 20px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F5FAFF; text-align: center;">
  <p style="margin: 0; font-size: 20px; line-height: 1.8; color: #0F4C81; font-weight: 800;">知道要做什么。</p>
</section>

但“知道要做什么”这件事，远比听起来难。

因为在现实里，大多数人其实并不知道自己要什么，或者说，他们表达出来的**“需求”**，往往只是表象。

**“我要一个按钮”“我要一个页面”“我要一个功能”——这些都不是问题，这些是答案。**

而产品经理真正要做的事，是听到这些“答案”之后，往回推：

<section style="margin: 24px 0; padding: 18px 20px; border: 1px dashed #FA5151; border-radius: 14px; background: #FFF7F6; text-align: center;">
  <p style="margin: 0; font-size: 19px; line-height: 1.8; color: #A93226; font-weight: 800;">背后真正的问题是什么？</p>
</section>

如果只是把表象需求交给 AI 去实现，最后产出的东西可能会很多，但不一定有价值。

而且可能更危险，因为 AI 让“实现”变得太容易了，容易到你会忽略一个前提：**方向对不对。**

罗振宇说，人最后的稀缺性是“告诉 AI 你要什么”。我觉得对产品经理来说，这句话可以翻译成：

<section style="margin: 24px 0; padding: 20px 22px; border-left: 5px solid #0F4C81; border-radius: 12px; background: #F7FAFC;">
  <p style="margin: 0; font-size: 17px; line-height: 1.9; color: #0F4C81; font-weight: 700;">你能不能在一片模糊中，提出一个真正值得被解决的问题。</p>
</section>

这个问题不需要很宏大，但必须足够真实、足够具体、足够有价值。

![从表象需求回推到真实问题](imgs/03-question-backtracking.png)

## 我现在的选择

说实话，写这篇文章的时候，我自己也没有一个完美的答案。

我还在转行的过程中，也还在学怎么写更好的 PRD、怎么拆更清晰的流程。

但相比这些，我开始更在意一件事：

<section style="margin: 24px 0; padding: 20px 22px; border: 1px dashed #0F4C81; border-radius: 14px; background: #F5FAFF; text-align: center;">
  <p style="margin: 0; font-size: 19px; line-height: 1.8; color: #0F4C81; font-weight: 800;">我正在解决的问题，到底值不值得被解决。</p>
</section>

因为如果这个问题本身就是错的，

那不管 AI 帮我做得多快、多好，

最终也只是把错误放大得更彻底。

而作为一个还没真正进场的人，我至少可以现在就开始想这件事。
