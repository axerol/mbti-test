// ============================================
// 🌸 MBTI 性格测试 - 核心应用逻辑
// ============================================

const MBTIApp = {
  // 状态
  state: {
    currentPage: 'welcome',
    currentQuestion: 0,
    answers: {},        // { questionId: optionValue }
    result: null,       // 计算结果
    totalQuestions: MBTI_QUESTIONS.length,
  },

  // ========== 初始化 ==========
  init() {
    this.createParticles();
    this.bindEvents();
    this.showPage('welcome');
  },

  // ========== 创建背景粒子 ==========
  createParticles() {
    const container = document.getElementById('particles');
    const emojis = ['🌸', '⭐', '💕', '✨', '🎀', '💫', '🌟', '🦋', '🌺', '🍀'];
    for (let i = 0; i < 18; i++) {
      const particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = emojis[i % emojis.length];
      particle.style.left = Math.random() * 94 + '%';
      particle.style.top = Math.random() * 90 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (4 + Math.random() * 8) + 's';
      particle.style.fontSize = (16 + Math.random() * 20) + 'px';
      container.appendChild(particle);
    }
  },

  // ========== 事件绑定 ==========
  bindEvents() {
    // 开始测试
    document.getElementById('btn-start').addEventListener('click', () => this.startTest());
    document.getElementById('btn-restart').addEventListener('click', () => this.restartTest());

    // 导航按钮
    document.getElementById('btn-prev').addEventListener('click', () => this.prevQuestion());
    document.getElementById('btn-next').addEventListener('click', () => this.nextQuestion());

    // 分享按钮
    document.getElementById('btn-share').addEventListener('click', () => this.shareResult());
    document.getElementById('btn-retake').addEventListener('click', () => this.restartTest());
    document.getElementById('btn-copy').addEventListener('click', () => this.copyResult());
  },

  // ========== 页面切换 ==========
  showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(`page-${pageName}`);
    if (page) {
      page.classList.add('active');
      this.state.currentPage = pageName;
    }
  },

  // ========== 开始测试 ==========
  startTest() {
    this.state.currentQuestion = 0;
    this.state.answers = {};
    this.state.result = null;
    this.showPage('quiz');
    this.renderQuestion();
  },

  // ========== 重新测试 ==========
  restartTest() {
    this.state.currentQuestion = 0;
    this.state.answers = {};
    this.state.result = null;
    this.showPage('welcome');
  },

  // ========== 渲染问题 ==========
  renderQuestion() {
    const q = MBTI_QUESTIONS[this.state.currentQuestion];
    const total = this.state.totalQuestions;

    // 更新进度
    document.getElementById('progress-fill').style.width = ((this.state.currentQuestion / total) * 100) + '%';
    document.getElementById('progress-current').textContent = this.state.currentQuestion + 1;
    document.getElementById('progress-total').textContent = total;

    // 更新问题内容
    document.getElementById('question-number').textContent = `第 ${this.state.currentQuestion + 1} 题 / 共 ${total} 题`;
    document.getElementById('question-text').textContent = q.text;

    // 渲染选项
    const optionsContainer = document.getElementById('options-list');
    optionsContainer.innerHTML = '';

    OPTIONS.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `
        <span class="option-emoji">${opt.emoji}</span>
        <span class="option-label">${opt.label}</span>
        <span class="option-indicator"></span>
      `;

      // 如果已选，高亮
      if (this.state.answers[q.id] === opt.value) {
        btn.classList.add('selected');
      }

      btn.addEventListener('click', () => {
        // 移除所有选中状态
        optionsContainer.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        // 添加当前选中
        btn.classList.add('selected');
        // 保存答案
        this.state.answers[q.id] = opt.value;
        // 更新按钮状态
        this.updateNavButtons();
      });

      optionsContainer.appendChild(btn);
    });

    // 更新导航按钮
    this.updateNavButtons();
  },

  // ========== 更新导航按钮 ==========
  updateNavButtons() {
    const q = MBTI_QUESTIONS[this.state.currentQuestion];
    const hasAnswer = this.state.answers[q.id] !== undefined;

    document.getElementById('btn-prev').style.visibility = this.state.currentQuestion === 0 ? 'hidden' : 'visible';
    document.getElementById('btn-next').disabled = !hasAnswer;

    if (this.state.currentQuestion === this.state.totalQuestions - 1) {
      document.getElementById('btn-next').textContent = '✨ 查看结果';
    } else {
      document.getElementById('btn-next').textContent = '下一题 →';
    }
  },

  // ========== 上一题 ==========
  prevQuestion() {
    if (this.state.currentQuestion > 0) {
      this.state.currentQuestion--;
      this.renderQuestion();
    }
  },

  // ========== 下一题 ==========
  nextQuestion() {
    const q = MBTI_QUESTIONS[this.state.currentQuestion];
    if (this.state.answers[q.id] === undefined) return;

    if (this.state.currentQuestion < this.state.totalQuestions - 1) {
      this.state.currentQuestion++;
      this.renderQuestion();
      // 滚动到顶部
      document.getElementById('page-quiz').scrollIntoView({ behavior: 'smooth' });
    } else {
      // 所有题目完成，计算结果
      this.showResult();
    }
  },

  // ========== 计算结果 ==========
  calculateResult() {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    MBTI_QUESTIONS.forEach(q => {
      const answer = this.state.answers[q.id];
      if (answer === undefined) return;

      const score = answer; // 1-5
      const opposite = this.getOpposite(q.direction, q.dimension);
      scores[q.direction] += score;
      scores[opposite] += (6 - score); // 反向计分
    });

    // 计算每个维度的百分比
    const dimensions = {};
    const pairs = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']];

    pairs.forEach(([a, b]) => {
      const total = scores[a] + scores[b];
      const percentA = Math.round((scores[a] / total) * 100);
      dimensions[`${a}${b}`] = {
        left: a,
        right: b,
        percentLeft: percentA,
        percentRight: 100 - percentA,
        dominant: percentA >= 50 ? a : b,
      };
    });

    // 确定类型
    const type = dimensions['EI'].dominant + dimensions['SN'].dominant +
                 dimensions['TF'].dominant + dimensions['JP'].dominant;

    return { type, dimensions, scores };
  },

  getOpposite(direction, dimension) {
    const pairs = { 'E': 'I', 'I': 'E', 'S': 'N', 'N': 'S', 'T': 'F', 'F': 'T', 'J': 'P', 'P': 'J' };
    return pairs[direction];
  },

  // ========== 显示结果 ==========
  showResult() {
    // 先显示过渡动画
    this.showPage('transition');
    document.getElementById('page-transition').scrollIntoView({ behavior: 'smooth' });

    // 模拟分析过程
    setTimeout(() => {
      const result = this.calculateResult();
      this.state.result = result;
      this.renderResult(result);
      this.showPage('result');
      document.getElementById('page-result').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
  },

  // ========== 渲染结果页 ==========
  renderResult(result) {
    const typeData = MBTI_TYPES[result.type];
    if (!typeData) return;

    // 类型字母
    const typeLetters = document.getElementById('type-letters');
    typeLetters.innerHTML = '';
    result.type.split('').forEach((letter, i) => {
      const span = document.createElement('span');
      span.className = 'type-letter';
      span.textContent = letter;
      span.style.animationDelay = (0.1 * i) + 's';
      typeLetters.appendChild(span);
    });

    // 类型名称
    document.getElementById('type-name').textContent = `${typeData.name} (${result.type})`;
    document.getElementById('type-nickname').textContent = typeData.nickname;
    document.getElementById('type-emoji').textContent = typeData.emoji;
    document.getElementById('type-overview').textContent = typeData.overview;

    // 维度条
    this.renderDimensionBar('dim-ei', result.dimensions['EI']);
    this.renderDimensionBar('dim-sn', result.dimensions['SN']);
    this.renderDimensionBar('dim-tf', result.dimensions['TF']);
    this.renderDimensionBar('dim-jp', result.dimensions['JP']);

    // 优势
    const strengthsContainer = document.getElementById('strengths-list');
    strengthsContainer.innerHTML = typeData.strengths.map(s =>
      `<span class="tag tag-strength">✨ ${s}</span>`
    ).join('');

    // 劣势
    const weaknessesContainer = document.getElementById('weaknesses-list');
    weaknessesContainer.innerHTML = typeData.weaknesses.map(w =>
      `<span class="tag tag-weakness">⚡ ${w}</span>`
    ).join('');

    // 职业建议
    const careersContainer = document.getElementById('careers-list');
    careersContainer.innerHTML = typeData.careers.map(c =>
      `<span class="tag tag-career">💼 ${c}</span>`
    ).join('');

    // 兼容类型
    const compatibleContainer = document.getElementById('compatible-list');
    compatibleContainer.innerHTML = typeData.compatible.map(ct => {
      const ctData = MBTI_TYPES[ct];
      const key1 = `${result.type}-${ct}`;
      const key2 = `${ct}-${result.type}`;
      const desc = COMPATIBILITY_MAP[key1] || COMPATIBILITY_MAP[key2] || '有趣的组合';
      return `
        <div class="description-card" style="margin-bottom: 8px;">
          <h4>${ctData ? ctData.emoji : ''} ${ct} ${ctData ? '- ' + ctData.name : ''}</h4>
          <p>${desc}</p>
        </div>
      `;
    }).join('');

    // 格言
    document.getElementById('motto-text').textContent = `"${typeData.motto}"`;
  },

  // ========== 渲染维度条 ==========
  renderDimensionBar(containerId, dim) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const leftLabel = container.querySelector('.dim-left');
    const rightLabel = container.querySelector('.dim-right');
    const fill = container.querySelector('.dimension-fill');
    const percent = container.querySelector('.dimension-percent');

    if (leftLabel) leftLabel.textContent = dim.left;
    if (rightLabel) rightLabel.textContent = dim.right;
    if (fill) {
      fill.style.width = dim.percentLeft + '%';
      fill.className = `dimension-fill ${containerId.replace('dim-', '').toLowerCase()}`;
    }
    if (percent) percent.textContent = `${dim.left} ${dim.percentLeft}% : ${dim.percentRight}% ${dim.right}`;
  },

  // ========== 分享结果 ==========
  shareResult() {
    const result = this.state.result;
    if (!result) return;

    const typeData = MBTI_TYPES[result.type];
    const shareText = `🎭 我的 MBTI 人格类型是：${result.type} - ${typeData.name}\n\n${typeData.nickname}\n\n${typeData.overview.substring(0, 80)}...\n\n快来测测你是什么类型吧！`;

    // 优先使用 Web Share API
    if (navigator.share) {
      navigator.share({
        title: `我的 MBTI 人格：${result.type} - ${typeData.name}`,
        text: shareText,
        url: window.location.href,
      }).catch(() => {
        this.copyToClipboard(shareText);
      });
    } else {
      this.copyToClipboard(shareText);
    }
  },

  // ========== 复制结果 ==========
  copyResult() {
    const result = this.state.result;
    if (!result) return;

    const typeData = MBTI_TYPES[result.type];
    const dims = result.dimensions;
    const copyText = `🎭 我的 MBTI 人格测试结果\n\n` +
      `类型：${result.type} - ${typeData.name}\n` +
      `特质：${typeData.nickname}\n\n` +
      `📊 维度分析：\n` +
      `${dims['EI'].left} ${dims['EI'].percentLeft}% : ${dims['EI'].percentRight}% ${dims['EI'].right}\n` +
      `${dims['SN'].left} ${dims['SN'].percentLeft}% : ${dims['SN'].percentRight}% ${dims['SN'].right}\n` +
      `${dims['TF'].left} ${dims['TF'].percentLeft}% : ${dims['TF'].percentRight}% ${dims['TF'].right}\n` +
      `${dims['JP'].left} ${dims['JP'].percentLeft}% : ${dims['JP'].percentRight}% ${dims['JP'].right}\n\n` +
      `📝 概述：${typeData.overview}\n\n` +
      `💪 优势：${typeData.strengths.join('、')}\n\n` +
      `💼 适合职业：${typeData.careers.join('、')}\n\n` +
      `💕 最佳搭档：${typeData.compatible.join('、')}\n\n` +
      `🌟 格言：${typeData.motto}`;

    this.copyToClipboard(copyText);
  },

  // ========== 复制到剪贴板 ==========
  copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('✅ 已复制到剪贴板！');
      }).catch(() => {
        this.fallbackCopy(text);
      });
    } else {
      this.fallbackCopy(text);
    }
  },

  fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      this.showToast('✅ 已复制到剪贴板！');
    } catch (e) {
      this.showToast('❌ 复制失败，请手动截图保存');
    }
    document.body.removeChild(textarea);
  },

  // ========== Toast 提示 ==========
  showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  },
};

// ========== 启动应用 ==========
document.addEventListener('DOMContentLoaded', () => {
  MBTIApp.init();
});
