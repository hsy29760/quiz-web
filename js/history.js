window.renderHistory = function() {
  const history = window.getHistory();

  if (history.length === 0) {
    return `
      <div class="empty-state">
        <p style="font-size: 1.2em;">📭 暂无答题记录</p>
        <button class="btn btn-primary" onclick="window.goHome()" style="margin-top: 20px;">返回首页</button>
      </div>
    `;
  }

  let historyHTML = '';
  const reversedHistory = history.slice().reverse();
  for (let displayIdx = 0; displayIdx < reversedHistory.length; displayIdx++) {
    const item = reversedHistory[displayIdx];
    const actualIndex = history.length - displayIdx - 1;
    historyHTML += `
      <li class="list-item" onclick="window.viewHistoryDetail(${actualIndex})">
        <span>#${displayIdx + 1}</span>
        <span style="font-weight: bold; color: #BAE1BA;">${item.score} 分</span>
        <span style="color: #999; font-size: 0.9em;">${item.date}</span>
      </li>
    `;
  }

  return `
    <div class="page-title">📋 答题历史</div>
    <ul class="list-container">
      ${historyHTML}
    </ul>
    <div class="list-footer">
      <button class="btn btn-danger" onclick="window.clearAllHistory()">🗑️ 清空所有记录</button>
      <button class="btn btn-primary" onclick="window.goHome()">返回首页</button>
    </div>
  `;
};

window.renderHistoryDetail = function() {
  const history = window.getHistory();
  const item = history[window.state.selectedHistoryIndex];

  if (!item) {
    return `
      <div class="empty-state">
        <p>记录不存在</p>
        <button class="btn btn-primary" onclick="window.viewHistory()">返回历史</button>
      </div>
    `;
  }

  const correct = item.correct;
  const total = item.total;

  return `
    <div style="text-align: center; margin-bottom: 28px;">
      <h2 style="margin-bottom: 15px; color: var(--text-color);">答题详情</h2>
      <div class="score-circle" style="width: 120px; height: 120px; font-size: 2.5em; margin: 0 auto 15px;">
        ${item.score}
        <div class="score-unit">分</div>
      </div>
      <p style="color: #999; margin: 0;">${item.date}</p>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 13px; margin-bottom: 28px;">
      <div style="background: linear-gradient(135deg, #BAE1BA, rgba(186, 225, 186, 0.3)); padding: 15px; border-radius: 12px; text-align: center; border: 2px solid rgba(186, 225, 186, 0.4);">
        <div style="font-size: 1.5em; font-weight: 900; color: white; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);">✅ ${correct}</div>
        <div style="font-size: 0.85em; color: rgba(255, 255, 255, 0.95); margin-top: 5px; font-weight: 700;">正确题数</div>
      </div>
      <div style="background: linear-gradient(135deg, #FFB3B3, rgba(255, 179, 179, 0.3)); padding: 15px; border-radius: 12px; text-align: center; border: 2px solid rgba(255, 179, 179, 0.4);">
        <div style="font-size: 1.5em; font-weight: 900; color: white; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);">❌ ${total - correct}</div>
        <div style="font-size: 0.85em; color: rgba(255, 255, 255, 0.95); margin-top: 5px; font-weight: 700;">错误题数</div>
      </div>
    </div>

    <div class="list-footer">
      <button class="btn btn-danger" onclick="window.deleteThisHistory()">🗑️ 删除此记录</button>
      <button class="btn btn-primary" onclick="window.viewHistory()">返回历史列表</button>
    </div>
  `;
};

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

window.deleteThisHistory = function() {
  const history = window.getHistory();
  const item = history[window.state.selectedHistoryIndex];
  
  if (confirm(`确定要删除 ${item.date} 的答题记录吗？`)) {
    window.deleteHistoryItemByIndex(window.state.selectedHistoryIndex);
    window.viewHistory();
  }
};