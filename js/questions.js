// ============================================
// 🌸 MBTI 测试题目数据
// ============================================

const MBTI_QUESTIONS = [
  // ===== E/I 维度 (外向 Extraversion vs 内向 Introversion) =====
  { id: 1,  dimension: 'EI', text: '参加完一场热闹的聚会后，我感到精力充沛。', direction: 'E' },
  { id: 2,  dimension: 'EI', text: '比起独自思考，我更喜欢通过和他人讨论来理清思路。', direction: 'E' },
  { id: 3,  dimension: 'EI', text: '在人群中，我往往是主动开启话题的那个人。', direction: 'E' },
  { id: 4,  dimension: 'EI', text: '长时间独处让我感到焦躁不安，我需要社交来补充能量。', direction: 'E' },
  { id: 5,  dimension: 'EI', text: '认识新朋友对我来说是件轻松愉快的事。', direction: 'E' },
  { id: 6,  dimension: 'EI', text: '在团队中工作时，我感觉比独自工作更有效率。', direction: 'E' },
  { id: 7,  dimension: 'EI', text: '我倾向于先行动再思考，在实践中摸索答案。', direction: 'E' },
  { id: 8,  dimension: 'EI', text: '我的社交圈很广，有各种不同类型的朋友。', direction: 'E' },
  { id: 9,  dimension: 'EI', text: '接到电话时，我更愿意直接通话而不是发消息。', direction: 'E' },
  { id: 10, dimension: 'EI', text: '喧嚣热闹的环境让我感到兴奋和自在。', direction: 'E' },
  { id: 11, dimension: 'EI', text: '我喜欢成为众人关注的焦点。', direction: 'E' },
  { id: 12, dimension: 'EI', text: '我通常先说话再思考，而不是先思考再说话。', direction: 'E' },

  // ===== S/N 维度 (感觉 Sensing vs 直觉 Intuition) =====
  { id: 13, dimension: 'SN', text: '我更关注具体的事实和细节，而非抽象的概念和理论。', direction: 'S' },
  { id: 14, dimension: 'SN', text: '我倾向于用已经验证过的方法解决问题，而不是尝试新方法。', direction: 'S' },
  { id: 15, dimension: 'SN', text: '比起天马行空的想象，我更相信亲身经历和实际体验。', direction: 'S' },
  { id: 16, dimension: 'SN', text: '我注重当下的现实，而不是遥远的未来可能性。', direction: 'S' },
  { id: 17, dimension: 'SN', text: '我喜欢清晰、具体、一步一步的指示说明。', direction: 'S' },
  { id: 18, dimension: 'SN', text: '我擅长处理实际具体的问题，而非抽象的理论问题。', direction: 'S' },
  { id: 19, dimension: 'SN', text: '我认为"眼见为实"，相信可观察可验证的事物。', direction: 'S' },
  { id: 20, dimension: 'SN', text: '比起学习纯理论，我更愿意学习实用的、可立即应用的技能。', direction: 'S' },
  { id: 21, dimension: 'SN', text: '我习惯遵循既定的流程和方法，不喜欢随意改变。', direction: 'S' },
  { id: 22, dimension: 'SN', text: '描述事物时我倾向于描述具体的细节，而非整体印象。', direction: 'S' },
  { id: 23, dimension: 'SN', text: '我更欣赏务实的人，而非满脑子想法却不落地的人。', direction: 'S' },
  { id: 24, dimension: 'SN', text: '解决问题时，我优先考虑过往的经验和已知的解决方案。', direction: 'S' },

  // ===== T/F 维度 (思考 Thinking vs 情感 Feeling) =====
  { id: 25, dimension: 'TF', text: '做重要决定时，我主要依靠逻辑分析而非个人感受。', direction: 'T' },
  { id: 26, dimension: 'TF', text: '我认为公平公正比照顾每个人的感受更重要。', direction: 'T' },
  { id: 27, dimension: 'TF', text: '在讨论中，我更关注谁的观点更合理，而不是谁更需要被支持。', direction: 'T' },
  { id: 28, dimension: 'TF', text: '我能够客观地指出他人的不足，不太会觉得难以开口。', direction: 'T' },
  { id: 29, dimension: 'TF', text: '比起维护团队和谐，我更在意事情是否正确。', direction: 'T' },
  { id: 30, dimension: 'TF', text: '我认为用理性做决策比凭感觉做决策更可靠。', direction: 'T' },
  { id: 31, dimension: 'TF', text: '我倾向于直接坦率地表达自己的意见，不太会拐弯抹角。', direction: 'T' },
  { id: 32, dimension: 'TF', text: '做决策时，我会优先考虑效率和结果，而非每个人的情绪。', direction: 'T' },
  { id: 33, dimension: 'TF', text: '我认为规则应该一视同仁，不应该因人而异。', direction: 'T' },
  { id: 34, dimension: 'TF', text: '当朋友向我倾诉烦恼时，我更倾向于提供解决方案而非情感安慰。', direction: 'T' },
  { id: 35, dimension: 'TF', text: '在争论中即使可能会伤害感情，我也会坚持我认为对的观点。', direction: 'T' },
  { id: 36, dimension: 'TF', text: '我更容易被逻辑严密的论点说服，而非情感动人的叙述。', direction: 'T' },

  // ===== J/P 维度 (判断 Judging vs 知觉 Perceiving) =====
  { id: 37, dimension: 'JP', text: '我喜欢提前制定详细的计划，并严格按照计划执行。', direction: 'J' },
  { id: 38, dimension: 'JP', text: '把待办事项一项项划掉，会给我带来极大的满足感。', direction: 'J' },
  { id: 39, dimension: 'JP', text: '我总是按时完成任务，不喜欢拖延到最后。', direction: 'J' },
  { id: 40, dimension: 'JP', text: '我享受有规律、有条理的生活，不喜欢太多变化。', direction: 'J' },
  { id: 41, dimension: 'JP', text: '一旦做了决定，我不喜欢反复改变或临时调整。', direction: 'J' },
  { id: 42, dimension: 'JP', text: '截止日期能给我带来动力，让我更高效地工作。', direction: 'J' },
  { id: 43, dimension: 'JP', text: '我习惯列清单、做日程安排来管理自己的时间。', direction: 'J' },
  { id: 44, dimension: 'JP', text: '杂乱无序的环境会让我感到焦虑和不舒服。', direction: 'J' },
  { id: 45, dimension: 'JP', text: '我会提前准备好需要的东西，而不是临时抱佛脚。', direction: 'J' },
  { id: 46, dimension: 'JP', text: '比起随机应变、灵活应对，我更喜欢按计划办事。', direction: 'J' },
  { id: 47, dimension: 'JP', text: '我希望事情能尽早确定下来，不喜欢悬而未决的状态。', direction: 'J' },
  { id: 48, dimension: 'JP', text: '我通常先把该做的事做完，然后再去放松和娱乐。', direction: 'J' },
];

// 选项
const OPTIONS = [
  { value: 1, label: '完全不同意', emoji: '😤' },
  { value: 2, label: '不太同意',   emoji: '🤔' },
  { value: 3, label: '中立',       emoji: '😐' },
  { value: 4, label: '比较同意',   emoji: '😊' },
  { value: 5, label: '完全同意',   emoji: '💯' },
];
