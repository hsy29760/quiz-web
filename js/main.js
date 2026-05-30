// ========== 自主学习资源数据 ==========
window.studyResources = [
  {
    id: 1,
    title: "【浮力原理】阿基米德的故事",
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV11V411f7qw/",
    description: "生动动画讲解浮力发现过程",
    category: "物理故事"
  },
  {
    id: 2,
    title: "初中物理：浮力专题讲解",
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV1H5XKBQEVW/",
    description: "系统讲解浮力计算与实验",
    category: "课程学习"
  },
  {
    id: 3,
    title: "为什么轮船不会沉？浮力应用",
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV1vE41177T9/",
    description: "生活中的浮力现象解析",
    category: "生活应用"
  },
  {
    id: 4,
    title: "潜水艇的浮沉原理",
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV1nT411R7VM/",
    description: "军事科技中的浮力应用",
    category: "科技探索"
  },
  {
    id: 5,
    title: "浮力公式妙用",
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV1NL5czAE5E/",
    description: "深入讲解浮力公式的灵活运用",
    category: "解题技巧"
  }
];

// 打开外部链接（新标签页）
window.openResource = function(url) {
  window.open(url, '_blank');
};

// ========== 模态框函数 ==========
window.openQuizModal = function() {
  const modal = document.getElementById('quizModal');
  const list = document.getElementById('quizModalList');
  list.innerHTML = '';
  window.quizData.forEach((q, idx) => {
    const typeLabel = q.type === 'single' ? '单选' : (q.type === 'multiple' ? '多选' : '判断');
    let choicesHTML = '';
    if (q.type === 'judge') {
      choicesHTML = '<div class="modal-question-choices">' + q.choices.map((c, i) => `<div><strong>${q.correct === i ? '✓' : '✗'}</strong> ${c}</div>`).join('') + '</div>';
    } else if (q.type === 'multiple') {
      choicesHTML = '<div class="modal-question-choices">' + q.choices.map((c, i) => `<div><strong>${q.correct.includes(i) ? '✓' : '✗'}</strong> ${c}</div>`).join('') + '</div>';
    } else {
      choicesHTML = '<div class="modal-question-choices">' + q.choices.map((c, i) => `<div><strong>${q.correct === i ? '✓' : '✗'}</strong> ${c}</div>`).join('') + '</div>';
    }
    list.innerHTML += `
      <div class="modal-question-item">
        <div class="modal-question-type">${typeLabel}</div>
        <div>第${idx+1}题</div>
        <div>${q.question}</div>
        ${choicesHTML}
        <div><strong>答案：</strong>${Array.isArray(q.correct) ? q.correct.map(i=>q.choices[i]).join('; ') : q.choices[q.correct]}</div>
        <div class="modal-explain">${q.explain}</div>
      </div>
    `;
  });
  modal.classList.add('show');
};

window.closeQuizModal = function() {
  document.getElementById('quizModal').classList.remove('show');
};

window.openSettingsModal = function() {
  document.getElementById('questionCountInput').value = window.state.questionCount;
  document.getElementById('typeSingle').checked = window.state.allowedTypes.includes('single');
  document.getElementById('typeMultiple').checked = window.state.allowedTypes.includes('multiple');
  document.getElementById('typeJudge').checked = window.state.allowedTypes.includes('judge');
  document.getElementById('settingsModal').classList.add('show');
};

window.closeSettingsModal = function() {
  document.getElementById('settingsModal').classList.remove('show');
};

window.saveSettings = function() {
  const count = parseInt(document.getElementById('questionCountInput').value);
  if (count >= 1 && count <= 50) {
    localStorage.setItem('quiz-question-count', count);
    window.state.questionCount = count;
  } else {
    alert('题数必须为1-50');
    return;
  }
  const types = [];
  if (document.getElementById('typeSingle').checked) types.push('single');
  if (document.getElementById('typeMultiple').checked) types.push('multiple');
  if (document.getElementById('typeJudge').checked) types.push('judge');
  if (types.length === 0) {
    alert('请至少选择一种题型');
    return;
  }
  localStorage.setItem('quiz-allowed-types', JSON.stringify(types));
  window.state.allowedTypes = types;
  alert('设置已保存');
  window.closeSettingsModal();
  window.render();
};

// ========== 导航栏渲染（新增自主学习按钮） ==========
function renderNavBar() {
  const wrongCount = window.getWrongQuestionsCount();
  const isHome = window.state.page === 'home';
  const isHistory = window.state.page === 'history' || window.state.page === 'detail';
  const isWrong = window.state.page === 'wrong-questions';
  const isStudy = window.state.page === 'study';
  return `
    <div class="nav-container">
      <div class="nav-logo" onclick="window.goHome()">🌊 浮力与生活</div>
      <div class="nav-links">
        <button class="nav-link ${isHome ? 'active' : ''}" onclick="window.goHome()">🏠 首页</button>
        <button class="nav-link ${isStudy ? 'active' : ''}" onclick="window.openStudy()">📖 自主学习</button>
        <button class="nav-link ${isHistory ? 'active' : ''}" onclick="window.viewHistory()">📋 历史</button>
        <button class="nav-link ${isWrong ? 'active' : ''}" onclick="window.viewWrongQuestions()" style="position:relative;">
          ❌ 错题本
          ${wrongCount > 0 ? `<div class="nav-badge">${wrongCount}</div>` : ''}
        </button>
      </div>
    </div>
  `;
}

// ========== 自主学习页面渲染 ==========
window.renderStudyPage = function() {
  let resourcesHTML = '';
  window.studyResources.forEach(res => {
    resourcesHTML += `
      <div class="study-item" onclick="window.openResource('${res.url}')">
        <div class="study-item-title">📺 ${res.title}</div>
        <div class="study-item-desc">${res.description}</div>
        <div class="study-item-tags">
          <span class="study-tag-category">${res.category}</span>
          <span class="study-tag-platform">${res.platform === 'bilibili' ? 'B站视频' : '外部链接'}</span>
        </div>
      </div>
    `;
  });
  return `
    <div class="page-title">📖 自主学习中心</div>
    <div class="study-intro">
      <h3>📺 精选学习资源</h3>
      <p>选择感兴趣的内容，点击卡片即可跳转到对应学习平台（B站）观看视频。</p>
      <p class="study-tip">💡 提示：所有链接均为公开优质学习资源，安全可靠。</p>
    </div>
    <div class="study-list">
      ${resourcesHTML}
    </div>
    <div class="list-footer" style="margin-top: 20px;">
      <button class="btn btn-primary" onclick="window.goHome()">返回首页</button>
    </div>
  `;
};

window.openStudy = function() {
  window.state.page = 'study';
  window.render();
};

// ========== 答题相关函数（保持不变） ==========
window.startTimer = function() {
  if (window.state.timerInterval) clearInterval(window.state.timerInterval);
  window.state.timeLeft = 60;
  window.state.timerInterval = setInterval(() => {
    window.state.timeLeft--;
    const timerEl = document.getElementById('timer');
    if (timerEl) timerEl.innerText = window.state.timeLeft + 's';
    if (window.state.timeLeft <= 0) {
      clearInterval(window.state.timerInterval);
      window.autoNextQuestion();
    }
  }, 1000);
};

window.stopTimer = function() {
  if (window.state.timerInterval) {
    clearInterval(window.state.timerInterval);
    window.state.timerInterval = null;
  }
};

window.autoNextQuestion = function() {
  const selected = document.querySelector('input[name="answer"]:checked');
  const currentIdx = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)
    ? window.state.practiceQuestionIndex
    : (window.state.practiceMode ? 0 : window.state.currentQuestion);
  
  if (selected === null) {
    window.state.answers[currentIdx] = null;
  } else {
    window.state.answers[currentIdx] = parseInt(selected.value);
  }
  
  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (window.state.practiceQuestionIndex < window.state.practiceQuestionIds.length - 1) {
      window.state.practiceQuestionIndex++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  } else if (window.state.practiceMode) {
    window.state.page = 'result';
    localStorage.removeItem('quiz-progress');
    window.stopTimer();
    window.render();
  } else {
    if (window.state.currentQuestion < window.state.randomizedQuestions.length - 1) {
      window.state.currentQuestion++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  }
};

window.nextQuestion = function() {
  const currentIdx = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)
    ? window.state.practiceQuestionIndex
    : (window.state.practiceMode ? 0 : window.state.currentQuestion);
  
  const q = window.quizData[window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)
    ? window.state.practiceQuestionIds[window.state.practiceQuestionIndex]
    : (window.state.practiceMode ? window.state.practiceQuestionIds : window.state.randomizedQuestions[window.state.currentQuestion])];
  
  let answer = null;
  if (q.type === 'multiple') {
    const selected = document.querySelectorAll('input[type="checkbox"].multi-select:checked');
    if (selected.length === 0) {
      alert('请至少选择一个答案！');
      return;
    }
    answer = Array.from(selected).map(cb => parseInt(cb.value)).sort((a,b)=>a-b);
  } else {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      alert('请选择一个答案！');
      return;
    }
    answer = parseInt(selected.value);
  }
  
  window.state.answers[currentIdx] = answer;
  window.saveProgress();
  
  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (window.state.practiceQuestionIndex < window.state.practiceQuestionIds.length - 1) {
      window.state.practiceQuestionIndex++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  } else if (window.state.practiceMode) {
    window.state.page = 'result';
    localStorage.removeItem('quiz-progress');
    window.stopTimer();
    window.render();
  } else {
    if (window.state.currentQuestion < window.state.randomizedQuestions.length - 1) {
      window.state.currentQuestion++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  }
};

window.previousQuestion = function() {
  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (window.state.practiceQuestionIndex > 0) {
      window.state.practiceQuestionIndex--;
      window.render();
      window.startTimer();
    }
  } else if (!window.state.practiceMode) {
    if (window.state.currentQuestion > 0) {
      window.state.currentQuestion--;
      window.render();
      window.startTimer();
    }
  }
};

window.startQuiz = function() {
  let filtered = window.quizData.filter(q => window.state.allowedTypes.includes(q.type));
  if (filtered.length === 0) {
    alert('请至少选择一种题型（在设置中开启）');
    return;
  }
  let count = Math.min(window.state.questionCount, filtered.length);
  let shuffledAll = window.shuffleArray([...filtered]);
  let selectedQuestions = shuffledAll.slice(0, count);
  let questionIndices = selectedQuestions.map(q => q.id - 1);
  
  window.state.page = 'quiz';
  window.state.currentQuestion = 0;
  window.state.answers = new Array(questionIndices.length).fill(undefined);
  window.state.timestamp = Date.now();
  window.state.practiceMode = false;
  window.state.practiceQuestionIds = null;
  window.state.practiceQuestionIndex = 0;
  
  window.initializeRandomization(questionIndices);
  
  const saved = window.loadProgress();
  if (saved && saved.answers.length === questionIndices.length && !saved.practiceMode) {
    if (confirm('检测到上次未完成的练习，是否恢复？')) {
      window.state.answers = saved.answers;
      window.state.currentQuestion = saved.currentQuestion;
    }
  }
  window.render();
  window.startTimer();
};

// ========== 页面路由 ==========
window.viewHistory = function() {
  window.state.page = 'history';
  window.state.selectedHistoryIndex = null;
  window.stopTimer();
  window.render();
};

window.viewHistoryDetail = function(index) {
  window.state.page = 'detail';
  window.state.selectedHistoryIndex = index;
  window.render();
};

window.viewWrongQuestions = function() {
  window.state.page = 'wrong-questions';
  window.stopTimer();
  window.render();
};

window.removeFromWrongList = function(questionIndex) {
  window.removeWrongQuestion(questionIndex);
  window.viewWrongQuestions();
};

window.doClearWrongQuestions = function() {
  if (confirm('确定要清空所有错题吗？')) {
    localStorage.removeItem('quiz-wrong-questions');
    window.goHome();
  }
};

window.practiceSingleQuestion = function(questionIndex) {
  window.state.page = 'quiz';
  window.state.currentQuestion = 0;
  window.state.answers = [undefined];
  window.state.practiceMode = true;
  window.state.practiceQuestionIds = questionIndex;
  window.state.practiceQuestionIndex = 0;
  window.initializeRandomization([questionIndex]);
  window.render();
  window.startTimer();
};

window.practiceAllWrongQuestions = function() {
  const wrong = window.getWrongQuestions();
  const indices = Object.values(wrong).sort((a,b)=>b.count - a.count).map(v=>v.questionIndex);
  if (indices.length === 0) {
    alert('没有错题可以练习');
    return;
  }
  window.state.page = 'quiz';
  window.state.currentQuestion = 0;
  window.state.answers = new Array(indices.length).fill(undefined);
  window.state.practiceMode = true;
  window.state.practiceQuestionIds = indices;
  window.state.practiceQuestionIndex = 0;
  window.initializeRandomization(indices);
  window.render();
  window.startTimer();
};

window.goHome = function() {
  window.state.page = 'home';
  window.state.currentQuestion = 0;
  window.state.answers = [];
  window.state.selectedHistoryIndex = null;
  window.state.practiceMode = false;
  window.state.practiceQuestionIds = null;
  window.state.practiceQuestionIndex = 0;
  window.state.randomizedQuestions = [];
  window.state.randomizedChoices = {};
  window.state.originalCorrectIndices = {};
  localStorage.removeItem('quiz-progress');
  window.stopTimer();
  window.render();
};

// ========== 主渲染（增加 study 分支） ==========
window.render = function() {
  document.getElementById('nav-bar').innerHTML = renderNavBar();
  const app = document.getElementById('app');
  if (window.state.page === 'home') {
    app.innerHTML = window.renderHome();
  } else if (window.state.page === 'quiz') {
    app.innerHTML = window.renderQuiz();
  } else if (window.state.page === 'result') {
    app.innerHTML = window.renderResult();
  } else if (window.state.page === 'history') {
    app.innerHTML = window.renderHistory();
  } else if (window.state.page === 'detail') {
    app.innerHTML = window.renderHistoryDetail();
  } else if (window.state.page === 'wrong-questions') {
    app.innerHTML = window.renderWrongQuestions();
  } else if (window.state.page === 'study') {
    app.innerHTML = window.renderStudyPage();
  }
};

// ========== 初始化 ==========
window.addEventListener('load', () => {
  const savedCount = localStorage.getItem('quiz-question-count');
  window.state.questionCount = savedCount ? parseInt(savedCount) : 10;
  const savedTypes = localStorage.getItem('quiz-allowed-types');
  window.state.allowedTypes = savedTypes ? JSON.parse(savedTypes) : ['single', 'multiple', 'judge'];
  window.render();
  console.log('✅ 应用已加载，自主学习模块为独立页面');
});

window.addEventListener('click', (e) => {
  if (e.target === document.getElementById('quizModal')) window.closeQuizModal();
  if (e.target === document.getElementById('settingsModal')) window.closeSettingsModal();
});