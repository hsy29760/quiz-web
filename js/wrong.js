window.renderWrongQuestions = function() {
  const wrongQuestions = window.getWrongQuestions();
  const wrongQuestionsArray = Object.values(wrongQuestions).sort((a, b) => b.count - a.count);

  if (wrongQuestionsArray.length === 0) {
    return `
      <div class="empty-state">
        <p style="font-size: 1.4em;">🎉 太棒了！</p>
        <p style="margin-top: 10px; font-size: 1.1em;">你已经掌握了所有内容！</p>
        <button class="btn btn-primary" onclick="window.goHome()" style="margin-top: 20px;">返回首页</button>
      </div>
    `;
  }

  const totalWrongCount = window.getTotalWrongCount();

  let wrongItemsHTML = '';
  for (let item of wrongQuestionsArray) {
    const idx = item.questionIndex;
    const q = window.quizData[idx];
    
    let answerDisplay = '';
    let correctDisplay = '';
    
    if (q.type === 'multiple') {
      answerDisplay = Array.isArray(item.lastWrongAnswers) 
        ? item.lastWrongAnswers.map(i => q.choices[i]).join('; ')
        : q.choices[item.lastWrongAnswers];
      correctDisplay = q.correct.map(i => q.choices[i]).join('; ');
    } else if (q.type === 'judge') {
      answerDisplay = q.choices[item.lastWrongAnswers];
      correctDisplay = q.choices[q.correct];
    } else {
      answerDisplay = q.choices[item.lastWrongAnswers];
      correctDisplay = q.choices[q.correct];
    }
    
    const typeLabel = q.type === 'single' ? '【单选】' : (q.type === 'multiple' ? '【多选】' : '【判断】');
    
    wrongItemsHTML += `
      <li class="wrong-item">
        <div class="wrong-item-header">
          <div class="wrong-item-title">${typeLabel} ${q.question}</div>
          <div class="wrong-item-count">错 ${item.count} 次</div>
        </div>
        <div class="wrong-item-info">
          <strong>你经常答：</strong> ${answerDisplay}<br>
          <strong>正确答案：</strong> ${correctDisplay}<br>
          <span style="color: #999; font-size: 0.8em;">最后错误: ${item.lastDate}</span>
        </div>
        <div class="wrong-item-buttons">
          <button class="wrong-item-btn wrong-item-btn-practice" onclick="window.practiceSingleQuestion(${idx})">📝 针对练习</button>
          <button class="wrong-item-btn wrong-item-btn-remove" onclick="window.removeFromWrongList(${idx})">✓ 已掌握</button>
        </div>
      </li>
    `;
  }

  return `
    <div class="page-title">❌ 错题本</div>
    
    <div class="wrong-stats">
      <div class="wrong-stat-box">
        <h4>${wrongQuestionsArray.length}</h4>
        <p>错题总数</p>
      </div>
      <div class="wrong-stat-box">
        <h4>${totalWrongCount}</h4>
        <p>错误总次数</p>
      </div>
    </div>

    <ul class="list-container">
      ${wrongItemsHTML}
    </ul>

    <div class="list-footer">
      <button class="btn btn-secondary" onclick="window.practiceAllWrongQuestions()">🔄 练习所有错题</button>
      <button class="btn btn-danger" onclick="window.doClearWrongQuestions()">🗑️ 清空错题本</button>
      <button class="btn btn-primary" onclick="window.goHome()">返回首页</button>
    </div>
  `;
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
  if (confirm('确定要清空所有错题吗？这个操作无法撤销哦！')) {
    localStorage.removeItem('quiz-wrong-questions');
    window.goHome();
  }
};

window.practiceSingleQuestion = function(questionIndex) {
  window.state.page = 'quiz';
  window.state.currentQuestion = 0;
  window.state.answers = [undefined];
  window.state.timestamp = Date.now();
  window.state.practiceMode = true;
  window.state.practiceQuestionIds = questionIndex;
  window.state.practiceQuestionIndex = 0;

  window.initializeRandomization([questionIndex]);
  
  window.render();
  window.startTimer();
};

window.practiceAllWrongQuestions = function() {
  const wrongQuestions = window.getWrongQuestions();
  const wrongQuestionIndices = Object.values(wrongQuestions)
    .sort((a, b) => b.count - a.count)
    .map(item => item.questionIndex);

  if (wrongQuestionIndices.length === 0) {
    alert('没有错题可以练习啦');
    return;
  }

  window.state.page = 'quiz';
  window.state.currentQuestion = 0;
  window.state.answers = new Array(wrongQuestionIndices.length).fill(undefined);
  window.state.timestamp = Date.now();
  window.state.practiceMode = true;
  window.state.practiceQuestionIds = wrongQuestionIndices;
  window.state.practiceQuestionIndex = 0;

  window.initializeRandomization(wrongQuestionIndices);
  
  window.render();
  window.startTimer();
};