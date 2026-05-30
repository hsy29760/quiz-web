// 工具函数：随机打乱数组
window.shuffleArray = function(arr) {
  const newArr = [...arr];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

// 初始化随机顺序（选项乱序）
window.initializeRandomization = function(questionIndices) {
  window.state.randomizedQuestions = questionIndices;
  window.state.randomizedChoices = {};
  window.state.originalCorrectIndices = {};

  for (let idx of questionIndices) {
    const q = window.quizData[idx];
    
    if (q.type === 'judge' || q.type === 'multiple') {
      window.state.randomizedChoices[idx] = null;
      window.state.originalCorrectIndices[idx] = q.correct;
      continue;
    }
    
    const choiceIndices = Array.from({ length: q.choices.length }, (_, i) => i);
    const shuffled = window.shuffleArray(choiceIndices);
    window.state.randomizedChoices[idx] = shuffled;
    
    const originalCorrectIndex = q.correct;
    const newCorrectIndex = shuffled.indexOf(originalCorrectIndex);
    window.state.originalCorrectIndices[idx] = newCorrectIndex;
  }
};

window.getRandomizedChoices = function(questionIndex) {
  const q = window.quizData[questionIndex];
  if (q.type === 'judge' || q.type === 'multiple') {
    return q.choices;
  }
  const mapping = window.state.randomizedChoices[questionIndex];
  return mapping.map(i => q.choices[i]);
};

window.getCorrectIndexAfterRandomization = function(questionIndex) {
  const q = window.quizData[questionIndex];
  if (q.type === 'judge' || q.type === 'multiple') {
    return q.correct;
  }
  return window.state.originalCorrectIndices[questionIndex];
};

// 计时器相关
window.startTimer = function() {
  if (window.state.timerInterval) {
    clearInterval(window.state.timerInterval);
  }

  window.state.timeLeft = 60;
  
  window.state.timerInterval = setInterval(() => {
    window.state.timeLeft--;

    const timerEl = document.getElementById('timer');
    if (timerEl) {
      timerEl.textContent = window.state.timeLeft + 's';
      
      if (window.state.timeLeft <= 10) {
        timerEl.className = 'timer danger';
      } else if (window.state.timeLeft <= 20) {
        timerEl.className = 'timer warning';
      } else {
        timerEl.className = 'timer';
      }
    }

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
  
  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    if (selected === null) {
      window.state.answers[window.state.practiceQuestionIndex] = null;
    } else {
      window.state.answers[window.state.practiceQuestionIndex] = Number(selected.value);
    }
    
    if (window.state.practiceQuestionIndex < window.state.practiceQuestionIds.length - 1) {
      window.state.practiceQuestionIndex++;
      window.render();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  } else if (window.state.practiceMode) {
    if (selected === null) {
      window.state.answers[0] = null;
    } else {
      window.state.answers[0] = Number(selected.value);
    }
    window.state.page = 'result';
    localStorage.removeItem('quiz-progress');
    window.stopTimer();
    window.render();
  } else {
    if (selected === null) {
      window.state.answers[window.state.currentQuestion] = null;
    } else {
      window.state.answers[window.state.currentQuestion] = Number(selected.value);
    }
    
    if (window.state.currentQuestion < window.state.randomizedQuestions.length - 1) {
      window.state.currentQuestion++;
      window.render();
    } else {
      window.state.page = 'result';
      localStorage.removeItem('quiz-progress');
      window.stopTimer();
      window.render();
    }
  }
};