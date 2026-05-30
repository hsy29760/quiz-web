window.renderHome = function() {
  const history = window.getHistory();
  const wrongCount = window.getWrongQuestionsCount();
  const typeMap = { single:'单选', multiple:'多选', judge:'判断' };
  const typeText = window.state.allowedTypes.map(t => typeMap[t]).join('、');
  
  // 习题精讲数据
  const lectureQuestions = [
    {
      id: 1,
      title: '题目 1',
      content: '一个体积为500cm^3的木块，漂浮在水面上，露出水面的体积是总体积的五分之二。求:(1)木块排开水的体积;(2)木块受到的浮力;(3)木块的质量。取g=10N/kg，水的密度为1.0X10kg/m^3。',
      qrCode: 'images/qr-codes/Q1.jpg'
    },
    {
      id: 2,
      title: '题目 2',
      content: '底面积为3X10^2m^2的柱形容器置于水平桌面上，体积为2X10^3m^3金属块浸没在水中，水深0.2米。求金属块受到的浮力F浮',
      qrCode: 'images/qr-codes/Q2.jpg'
    },
    {
      id: 3,
      title: '题目 3',
      content: '一个质量为5.4kg的实心铝块，密度:ρ铝=2.7x10^2kg/m^3，把它完全浸没在水中，水的密度ρ水=1.0x10^3kg/m^3，g取10N/kg.求铝块浸没在水中受到的浮力。',
      qrCode: 'images/qr-codes/Q3.jpg'
    }
  ];
  
  // 生成习题精讲 HTML
  let lectureHTML = `
    <div class="section-title">📖 习题精讲</div>
    <div class="lecture-grid">
  `;
  
  lectureQuestions.forEach(function(q) {
    lectureHTML += `
      <div class="lecture-card">
        <div class="lecture-header">
          <h3 class="lecture-title">${q.title}</h3>
        </div>
        <div class="lecture-content">
          <p class="lecture-text">${q.content}</p>
        </div>
        <div class="lecture-qr">
          <p class="lecture-qr-label">扫码看讲解</p>
          <img src="${q.qrCode}" alt="讲解二维码 ${q.title}" class="qr-image" onclick="window.enlargeQRCode('${q.qrCode}', '${q.title}', event)">
        </div>
      </div>
    `;
  });
  
  lectureHTML += `</div>`;
  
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

      <!-- 习题精讲模块 -->
      ${lectureHTML}
    </div>
  `;
};
