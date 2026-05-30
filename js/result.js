window.renderResult = function() {
  let correct, total, answers, questionIndices;

  if (window.state.practiceMode && Array.isArray(window.state.practiceQuestionIds)) {
    questionIndices = window.state.practiceQuestionIds;
    total = questionIndices.length;
    answers = window.state.answers;
    correct = answers.filter((ans, idx) => {
      if (ans === null || ans === undefined) return false;
      const qIdx = questionIndices[idx];
      const q = window.quizData[qIdx];
      
      if (q.type === 'multiple') {
        if (!Array.isArray(ans)) return false;
        return JSON.stringify(ans.sort((a,b)=>a-b)) === JSON.stringify(q.correct.sort((a,b)=>a-b));
      } else if (q.type === 'judge') {
        return ans === q.correct;
      } else {
        const correctIdx = window.getCorrectIndexAfterRandomization(qIdx);
        return ans === correctIdx;
      }
    }).length;
  } else if (window.state.practiceMode) {
    const qIdx = window.state.practiceQuestionIds;
    const q = window.quizData[qIdx];
    questionIndices = [qIdx];
    total = 1;
    answers = window.state.answers;
    
    let isCorrect = false;
    if (q.type === 'multiple') {
      const ans = answers[0];
      isCorrect = Array.isArray(ans) && JSON.stringify(ans.sort((a,b)=>a-b)) === JSON.stringify(q.correct.sort((a,b)=>a-b));
    } else if (q.type === 'judge') {
      isCorrect = answers[0] === q.correct;
    } else {
      const correctIdx = window.getCorrectIndexAfterRandomization(qIdx);
      isCorrect = answers[0] === correctIdx;
    }
    correct = isCorrect ? 1 : 0;
  } else {
    questionIndices = window.state.randomizedQuestions;
    total = questionIndices.length;
    answers = window.state.answers;
    correct = answers.filter((ans, idx) => {
      if (ans === null || ans === undefined) return false;
      const qIdx = questionIndices[idx];
      const q = window.quizData[qIdx];
      
      if (q.type === 'multiple') {
        if (!Array.isArray(ans)) return false;
        return JSON.stringify(ans.sort((a,b)=>a-b)) === JSON.stringify(q.correct.sort((a,b)=>a-b));
      } else if (q.type === 'judge') {
        return ans === q.correct;
      } else {
        const correctIdx = window.getCorrectIndexAfterRandomization(qIdx);
        return ans === correctIdx;
      }
    }).length;
  }

  const score = Math.round((correct / total) * 100);

  window.saveToHistory(score, {
    correct: correct,
    total: total,
    answers: answers
  });

  if (!window.state.practiceMode) {
    for (let idx = 0; idx < answers.length; idx++) {
      const ans = answers[idx];
      const qIdx = questionIndices[idx];
      const q = window.quizData[qIdx];
      
      let isWrong = false;
      if (q.type === 'multiple') {
        isWrong = !Array.isArray(ans) || JSON.stringify(ans.sort((a,b)=>a-b)) !== JSON.stringify(q.correct.sort((a,b)=>a-b));
      } else if (q.type === 'judge') {
        isWrong = ans !== q.correct;
      } else {
        const correctIdx = window.getCorrectIndexAfterRandomization(qIdx);
        isWrong = ans !== correctIdx;
      }
      
      if (ans !== null && ans !== undefined && isWrong) {
        window.addWrongQuestion(qIdx, ans);
      }
    }
  }

  window.stopTimer();

  let analysisHTML = '';
  for (let idx = 0; idx < answers.length; idx++) {
    const ans = answers[idx];
    const questionIndex = questionIndices[idx];
    const q = window.quizData[questionIndex];
    
    let className = '';
    let statusText = '';
    let correctAnswerDisplay = '';
    let userAnswerDisplay = '';
    
    if (ans === null || ans === undefined) {
      className = 'unanswered';
      statusText = '⏱️ 未作答';
      if (q.type === 'multiple') {
        correctAnswerDisplay = q.choices.filter((_, i) => q.correct.includes(i)).join('; ');
      } else if (q.type === 'judge') {
        correctAnswerDisplay = q.choices[q.correct];
      } else {
        const randomizedChoices = window.getRandomizedChoices(questionIndex);
        const correctIdx = window.getCorrectIndexAfterRandomization(questionIndex);
        correctAnswerDisplay = randomizedChoices[correctIdx];
      }
    } else {
      let isCorrect = false;
      if (q.type === 'multiple') {
        isCorrect = Array.isArray(ans) && JSON.stringify(ans.sort((a,b)=>a-b)) === JSON.stringify(q.correct.sort((a,b)=>a-b));
        userAnswerDisplay = ans.map(i => q.choices[i]).join('; ');
        correctAnswerDisplay = q.correct.map(i => q.choices[i]).join('; ');
      } else if (q.type === 'judge') {
        isCorrect = ans === q.correct;
        userAnswerDisplay = q.choices[ans];
        correctAnswerDisplay = q.choices[q.correct];
      } else {
        const randomizedChoices = window.getRandomizedChoices(questionIndex);
        const correctIdx = window.getCorrectIndexAfterRandomization(questionIndex);
        isCorrect = ans === correctIdx;
        userAnswerDisplay = randomizedChoices[ans];
        correctAnswerDisplay = randomizedChoices[correctIdx];
      }
      
      if (isCorrect) {
        statusText = '✅ 正确';
      } else {
        className = 'wrong';
        statusText = '❌ 错误';
      }
    }
    
    const typeLabel = q.type === 'single' ? '【单选】' : (q.type === 'multiple' ? '【多选】' : '【判断】');
    let analysisContent = `
      <strong>${typeLabel} 题目 ${statusText}</strong>
      <p><strong>题目：</strong>${q.question}</p>
    `;
    
    if (userAnswerDisplay) {
      analysisContent += `<p><strong>你的答案：</strong>${userAnswerDisplay}</p>`;
    }
    if (ans === null || ans === undefined || (ans !== null && userAnswerDisplay && correctAnswerDisplay !== userAnswerDisplay)) {
      analysisContent += `<p><strong>正确答案：</strong>${correctAnswerDisplay}</p>`;
    }
    
    analysisContent += `<span class="explain">${q.explain}</span>`;
    
    analysisHTML += `<div class="analysis-item ${className}">${analysisContent}</div>`;
  }

  return `
    <div class="score-circle">
      ${score}
      <div class="score-unit">分</div>
    </div>

    <div class="result-stats">
      <p>✅ 正确: <strong>${correct}</strong> 题</p>
      <p>❌ 错误: <strong>${total - correct}</strong> 题</p>
    </div>

    <div class="analysis">
      <h3>📝 答题分析</h3>
      ${analysisHTML}
    </div>

    <div class="result-footer">
      <button class="btn btn-primary" onclick="${window.state.practiceMode ? `window.practiceAllWrongQuestions()` : `window.startQuiz()`}">${window.state.practiceMode ? '再练一遍' : '重新答题'}</button>
      <button class="btn btn-secondary" onclick="window.goHome()">返回首页</button>
    </div>
  `;
};