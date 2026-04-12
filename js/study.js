// 自主学习界面渲染
window.renderStudy = function() {
  return `
    <div class="study-container">
      <div class="page-title">📚 自主学习</div>
      <div style="margin-bottom: 30px; text-align: center; color: #666;">
        选择你感兴趣的学习资源，拓展浮力知识
      </div>

      <div class="section-title">🎥 视频课程</div>
      <div class="feature-grid" style="margin-bottom: 30px;">
        <div class="feature-card" onclick="window.openLink('https://search.bilibili.com/article?keyword=浮力原理')">
          <div class="feature-icon">📖</div>
          <div class="feature-label">B站专栏：浮力原理</div>
          <div class="feature-count">图文详解</div>
        </div>
        <div class="feature-card" onclick="window.openLink('https://www.bilibili.com/video/BV1kx411A7jL')">
          <div class="feature-icon">🎬</div>
          <div class="feature-label">阿基米德的故事</div>
          <div class="feature-count">趣味动画</div>
        </div>
        <div class="feature-card" onclick="window.openLink('https://www.bilibili.com/video/BV1GJ411x7h7')">
          <div class="feature-icon">⚓</div>
          <div class="feature-label">浮力实验大合集</div>
          <div class="feature-count">动手学科学</div>
        </div>
        <div class="feature-card" onclick="window.openLink('https://www.bilibili.com/video/BV1C4411u7Uo')">
          <div class="feature-icon">🚢</div>
          <div class="feature-label">轮船与浮力</div>
          <div class="feature-count">工程应用</div>
        </div>
      </div>

      <div class="section-title">🔗 推荐网站</div>
      <div class="feature-grid">
        <div class="feature-card" onclick="window.openLink('https://www.kepuchina.cn/')">
          <div class="feature-icon">🌐</div>
          <div class="feature-label">科普中国</div>
          <div class="feature-count">权威科普</div>
        </div>
        <div class="feature-card" onclick="window.openLink('https://www.bilibili.com/')">
          <div class="feature-icon">📺</div>
          <div class="feature-label">Bilibili</div>
          <div class="feature-count">搜索“浮力”</div>
        </div>
      </div>

      <div class="list-footer" style="margin-top: 40px;">
        <button class="btn btn-primary" onclick="window.goHome()">返回首页</button>
      </div>
    </div>
  `;
};

// 打开外部链接
window.openLink = function(url) {
  window.open(url, '_blank');
};