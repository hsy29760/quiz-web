window.renderQuiz = function() {
  let questionIndex, totalQuestions, currentDisplayIndex;

  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    questionIndex = window.state.practiceQuestionIds[window.state.practiceQuestionIndex];
    totalQuestions = window.state.practiceQuestionIds.length;
    currentDisplayIndex = window.state.practiceQuestionIndex + 1;
  } else if (window.state.practiceMode) {
    questionIndex = window.state.practiceQuestionIds;
    totalQuestions = 1;
    currentDisplayIndex = 1;
  } else {
    questionIndex = window.state.randomizedQuestions[window.state.currentQuestion];
    totalQuestions = window.state.randomizedQuestions.length;
    currentDisplayIndex = window.state.currentQuestion + 1;
  }

  const q = window.quizData[questionIndex];
  const progress = Math.round((currentDisplayIndex / totalQuestions) * 100);
  const isLastQuestion = currentDisplayIndex === totalQuestions;

  let choicesHTML = '';
  
  if (q.type === 'single') {
    const randomizedChoices = window.getRandomizedChoices(questionIndex);
    for (let i = 0; i < randomizedChoices.length; i++) {
      const choice = randomizedChoices[i];
      const answerArrayIndex = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds) 
        ? window.state.practiceQuestionIndex 
        : (window.state.practiceMode ? 0 : window.state.currentQuestion);
      const isChecked = window.state.answers[answerArrayIndex] === i ? 'checked' : '';
      choicesHTML += `
        <label class="choice-label">
          <input type="radio" name="answer" value="${i}" ${isChecked}>
          <span class="choice-text">${choice}</span>
        </label>
      `;
    }
  } else if (q.type === 'multiple') {
    const answerArrayIndex = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds) 
      ? window.state.practiceQuestionIndex 
      : (window.state.practiceMode ? 0 : window.state.currentQuestion);
    const selectedAnswers = Array.isArray(window.state.answers[answerArrayIndex]) ? window.state.answers[answerArrayIndex] : [];
    
    for (let i = 0; i < q.choices.length; i++) {
      const choice = q.choices[i];
      const isChecked = selectedAnswers.includes(i) ? 'checked' : '';
      choicesHTML += `
        <label class="choice-label">
          <input type="checkbox" name="answer" value="${i}" ${isChecked} class="multi-select">
          <span class="choice-text">${choice}</span>
        </label>
      `;
    }
  } else if (q.type === 'judge') {
    const answerArrayIndex = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds) 
      ? window.state.practiceQuestionIndex 
      : (window.state.practiceMode ? 0 : window.state.currentQuestion);
    const isChecked0 = window.state.answers[answerArrayIndex] === 0 ? 'checked' : '';
    const isChecked1 = window.state.answers[answerArrayIndex] === 1 ? 'checked' : '';
    
    choicesHTML += `
      <label class="choice-label">
        <input type="radio" name="answer" value="0" ${isChecked0}>
        <span class="choice-text">${q.choices[0]}</span>
      </label>
      <label class="choice-label">
        <input type="radio" name="answer" value="1" ${isChecked1}>
        <span class="choice-text">${q.choices[1]}</span>
      </label>
    `;
  }

  const practiceBadge = window.state.practiceMode ? `<div class="practice-mode-badge">📝 错题练习模式</div>` : '';
  const typeLabel = q.type === 'single' ? '【单选】' : (q.type === 'multiple' ? '【多选】' : '【判断】');

  return `
    ${practiceBadge}
    <div class="progress-wrapper">
      <div class="progress-text">
        <span>${typeLabel} 第 ${currentDisplayIndex} / ${totalQuestions} 题</span>
        <span id="timer" class="timer">60s</span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar" style="width: ${progress}%"></div>
      </div>
    </div>

    <div class="quiz-card">
      <h2>${q.question}</h2>
      <div class="choices">
        ${choicesHTML}
      </div>
    </div>

    <div class="quiz-footer">
      <button class="btn btn-primary" onclick="window.previousQuestion()" 
        ${currentDisplayIndex === 1 ? 'disabled' : ''}>
        ← 上一题
      </button>
      <button class="btn btn-primary" onclick="window.nextQuestion()">
        ${isLastQuestion ? '提交答卷' : '下一题 →'}
      </button>
    </div>
  `;
};

window.nextQuestion = function() {
  const currentQuestionIndex = window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)
    ? window.state.practiceQuestionIndex
    : (window.state.practiceMode ? 0 : window.state.currentQuestion);
  
  const q = window.quizData[window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)
    ? window.state.practiceQuestionIds[window.state.practiceQuestionIndex]
    : (window.state.practiceMode ? window.state.practiceQuestionIds : window.state.randomizedQuestions[window.state.currentQuestion])];

  let answer = null;

  if (q.type === 'multiple') {
    const selectedCheckboxes = document.querySelectorAll('input[type="checkbox"].multi-select:checked');
    if (selectedCheckboxes.length === 0) {
      alert('请至少选择一个答案！');
      return;
    }
    answer = Array.from(selectedCheckboxes).map(cb => parseInt(cb.value)).sort((a, b) => a - b);
  } else {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected === null) {
      alert('请先选择一个答案呀！');
      return;
    }
    answer = parseInt(selected.value);
  }
  
  window.state.answers[currentQuestionIndex] = answer;
  window.saveProgress();

  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (window.state.practiceQuestionIndex < window.state.practiceQuestionIds.length - 1) {
      window.state.practiceQuestionIndex++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.render();
    }
  } else if (window.state.practiceMode) {
    window.state.page = 'result';
    localStorage.removeItem('quiz-progress');
    window.render();
  } else {
    if (window.state.currentQuestion < window.state.randomizedQuestions.length - 1) {
      window.state.currentQuestion++;
      window.render();
      window.startTimer();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.render();
    }
  }
};

window.previousQuestion = function() {
  const selected = document.querySelector('input[name="answer"]:checked, input[type="checkbox"].multi-select:checked');
  
  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (selected !== null) {
      const q = window.quizData[window.state.practiceQuestionIds[window.state.practiceQuestionIndex]];
      if (q.type === 'multiple') {
        const selectedCheckboxes = document.querySelectorAll('input[type="checkbox"].multi-select:checked');
        window.state.answers[window.state.practiceQuestionIndex] = Array.from(selectedCheckboxes).map(cb => parseInt(cb.value)).sort((a, b) => a - b);
      } else {
        window.state.answers[window.state.practiceQuestionIndex] = parseInt(selected.value);
      }
    }
    if (window.state.practiceQuestionIndex > 0) {
      window.state.practiceQuestionIndex--;
      window.render();
      window.startTimer();
    }
  } else if (!window.state.practiceMode) {
    if (selected !== null) {
      const q = window.quizData[window.state.randomizedQuestions[window.state.currentQuestion]];
      if (q.type === 'multiple') {
        const selectedCheckboxes = document.querySelectorAll('input[type="checkbox"].multi-select:checked');
        window.state.answers[window.state.currentQuestion] = Array.from(selectedCheckboxes).map(cb => parseInt(cb.value)).sort((a, b) => a - b);
      } else {
        window.state.answers[window.state.currentQuestion] = parseInt(selected.value);
      }
    }
    if (window.state.currentQuestion > 0) {
      window.state.currentQuestion--;
      window.render();
      window.startTimer();
    }
  }
};