window.renderHome = function() {
  const history = window.getHistory();
  const wrongCount = window.getWrongQuestionsCount();
  const typeMap = { single:'单选', multiple:'多选', judge:'判断' };
  const typeText = window.state.allowedTypes.map(t => typeMap[t]).join('、');

  // 生成学习资源列表（一行一个）
  let studyResourcesHTML = '';
  window.studyResources.forEach(res => {
    studyResourcesHTML += `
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
    <div class="home">
      <div class="hero">
        <h1>🌊 浮力与生活</h1>
        <p>阿基米德的发现：浮力与生活中的奇妙现象</p>
      </div>

      <div class="section-title">📚 题库</div>
      <div class="quiz-bank">
        <div class="quiz-bank-left">
          <button onclick="window.openQuizModal()">📖 浏览全部题库（50题）</button>
        </div>
        <div class="quiz-bank-right">🧸📘</div>
      </div>

      <div class="section-title">📝 自我检测</div>
      <div class="self-test">
        <div class="test-buttons">
          <button class="btn-start" onclick="window.startQuiz()">✏️ 开始答题</button>
          <button class="btn-settings" onclick="window.openSettingsModal()">⚙️ 设置</button>
        </div>
        <div style="text-align:center; margin-top:12px; font-size:0.9em; color:#888;">
          当前：每次 ${window.state.questionCount} 题 · 题型：${typeText}
        </div>
      </div>

      <div class="section-title">🎯 功能模块</div>
      <div class="feature-grid">
        <div class="feature-card" onclick="window.viewWrongQuestions()">
          <div class="feature-icon">❌</div>
          <div class="feature-label">错题本</div>
          <div class="feature-count">${wrongCount} 道错题</div>
        </div>
        <div class="feature-card" onclick="window.viewHistory()">
          <div class="feature-icon">📋</div>
          <div class="feature-label">答题历史</div>
          <div class="feature-count">${history.length} 次记录</div>
        </div>
        ${wrongCount > 0 ? `
        <div class="feature-card" onclick="window.practiceAllWrongQuestions()">
          <div class="feature-icon">🔄</div>
          <div class="feature-label">错题练习</div>
          <div class="feature-count">针对复习</div>
        </div>
        ` : ''}
        <div class="feature-card" onclick="window.openQuizModal()">
          <div class="feature-icon">📚</div>
          <div class="feature-label">全部题库</div>
          <div class="feature-count">50道经典题</div>
        </div>
      </div>

      <!-- ========== 新增自主学习模块（底部） ========== -->
      <div class="section-title">📖 自主学习</div>
      <div class="study-module">
        <div class="study-intro">
          <h3>📺 精选学习资源</h3>
          <p>选择感兴趣的内容，点击卡片即可跳转到对应学习平台（B站/可汗学院等）观看视频。</p>
          <p class="study-tip">💡 提示：所有链接均为公开优质学习资源，安全可靠。</p>
        </div>
        <div class="study-list">
          ${studyResourcesHTML}
        </div>
      </div>
    </div>
  `;
};