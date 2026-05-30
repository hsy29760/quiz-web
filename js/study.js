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


// ========== 自主学习页面总渲染函数 ==========
window.renderStudyPage = function() {
  const lectureHTML = window.renderQuestionLectures();
  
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
    <div class="study-container">
      <div class="page-title">📚 自主学习</div>
      <div style="margin-bottom: 30px; text-align: center; color: #666;">
        选择你感兴趣的学习资源，拓展浮力知识
      </div>

      <!-- 习题精讲模块 -->
      ${lectureHTML}

      <div class="section-title">📺 视频资源</div>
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
    </div>
  `;
};

// ========== 打开外部链接 ==========
window.openResource = function(url) {
  window.open(url, '_blank');
};

// ========== 返回首页 ==========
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

// ========== 打开自主学习页面 ==========
window.openStudy = function() {
  window.state.page = 'study';
  window.render();
};