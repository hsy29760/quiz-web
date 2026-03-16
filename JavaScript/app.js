class QuizApp {
  constructor() {
    this.currentUser = 'user-' + Date.now(); // 简单的用户ID
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.isSubmitted = false;
    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
  }

  render() {
    const container = document.getElementById('app');
    
    if (this.currentQuestionIndex === 0 && this.userAnswers.length === 0) {
      // 首页
      container.innerHTML = this.renderHome();
    } else if (this.currentQuestionIndex < quizData.length) {
      // 答题页面
      container.innerHTML = this.renderQuestion();
    } else {
      // 结果页面
      container.innerHTML = this.renderResult();
    }
  }

  renderHome() {
    return `
      <div class="container">
        <div class="home">
          <h1>📚 课后学习中心</h1>
          <p>欢迎来到在线答题平台，提升你的学习效果！</p>
          <div class="stats">
            <div class="stat-item">
              <h3>${quizData.length}</h3>
              <p>总题数</p>
            </div>
          </div>
          <button id="start-btn" class="btn btn-primary">开始���题</button>
          <button id="history-btn" class="btn btn-secondary">查看历史</button>
        </div>
      </div>
    `;
  }

  renderQuestion() {
    const question = quizData[this.currentQuestionIndex];
    const progress = ((this.currentQuestionIndex + 1) / quizData.length * 100).toFixed(0);

    return `
      <div class="container">
        <div class="quiz">
          <div class="progress-bar" style="width: ${progress}%"></div>
          <div class="quiz-header">
            <span class="progress-text">第 ${this.currentQuestionIndex + 1} / ${quizData.length} 题</span>
            <span class="category">${question.category}</span>
          </div>
          
          <div class="question-card">
            <h2>${question.question}</h2>
            <div class="choices">
              ${question.choices.map((choice, index) => `
                <label class="choice-label">
                  <input type="radio" name="answer" value="${index}" 
                    ${this.userAnswers[this.currentQuestionIndex] === index ? 'checked' : ''}>
                  <span class="choice-text">${choice}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="quiz-footer">
            <button id="prev-btn" class="btn btn-outline" ${this.currentQuestionIndex === 0 ? 'disabled' : ''}>
              ← 上一题
            </button>
            <button id="next-btn" class="btn btn-primary">
              ${this.currentQuestionIndex === quizData.length - 1 ? '提交答卷' : '下一题 →'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderResult() {
    const score = StorageManager.calculateScore(this.userAnswers);
    const correctCount = this.userAnswers.filter((ans, idx) => ans === quizData[idx].correctAnswer).length;

    return `
      <div class="container">
        <div class="result">
          <div class="score-circle">
            <div class="score-value">${score}</div>
            <div class="score-label">分</div>
          </div>
          
          <div class="result-stats">
            <p>✅ 正确: <strong>${correctCount}</strong> 题</p>
            <p>❌ 错误: <strong>${quizData.length - correctCount}</strong> 题</p>
          </div>

          <div class="analysis">
            <h3>答题分析</h3>
            ${this.userAnswers.map((ans, idx) => {
              const question = quizData[idx];
              const isCorrect = ans === question.correctAnswer;
              return `
                <div class="analysis-item ${isCorrect ? 'correct' : 'wrong'}">
                  <div class="analysis-header">
                    <span>第 ${idx + 1} 题 ${isCorrect ? '✅ 正确' : '❌ 错误'}</span>
                  </div>
                  <p><strong>题目:</strong> ${question.question}</p>
                  <p><strong>你的答案:</strong> ${question.choices[ans]}</p>
                  ${!isCorrect ? `<p><strong>正确答案:</strong> ${question.choices[question.correctAnswer]}</p>` : ''}
                  <p><strong>解析:</strong> ${question.explanation}</p>
                </div>
              `;
            }).join('')}
          </div>

          <div class="result-footer">
            <button id="restart-btn" class="btn btn-primary">重新答题</button>
            <button id="home-btn" class="btn btn-secondary">返回首页</button>
          </div>
        </div>
      </div>
    `;
  }

  renderHistory() {
    const history = StorageManager.getAllHistory(this.currentUser);
    
    return `
      <div class="container">
        <div class="history">
          <h2>📋 答题历史</h2>
          ${history.length === 0 ? '<p>暂无答题记录</p>' : `
            <div class="history-list">
              ${history.map((item, idx) => `
                <div class="history-item">
                  <span class="history-index">#${idx + 1}</span>
                  <span class="history-score">${item.score}分</span>
                  <span class="history-time">${new Date(item.timestamp).toLocaleString('zh-CN')}</span>
                </div>
              `).join('')}
            </div>
          `}
          <button id="back-btn" class="btn btn-primary">返回首页</button>
        </div>
      </div>
    `;
  }

  bindEvents() {
    const startBtn = document.getElementById('start-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const historyBtn = document.getElementById('history-btn');
    const restartBtn = document.getElementById('restart-btn');
    const homeBtn = document.getElementById('home-btn');
    const backBtn = document.getElementById('back-btn');

    startBtn?.addEventListener('click', () => this.startQuiz());
    prevBtn?.addEventListener('click', () => this.prevQuestion());
    nextBtn?.addEventListener('click', () => this.nextQuestion());
    historyBtn?.addEventListener('click', () => this.showHistory());
    restartBtn?.addEventListener('click', () => this.restart());
    homeBtn?.addEventListener('click', () => this.goHome());
    backBtn?.addEventListener('click', () => this.goHome());

    // 监听选项变化
    document.querySelectorAll('input[name="answer"]').forEach(input => {
      input.addEventListener('change', (e) => {
        this.userAnswers[this.currentQuestionIndex] = parseInt(e.target.value);
      });
    });
  }

  startQuiz() {
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.render();
  }

  nextQuestion() {
    const selectedAnswer = document.querySelector('input[name="answer"]:checked');
    
    if (selectedAnswer === null) {
      alert('请选择一个答案');
      return;
    }

    this.userAnswers[this.currentQuestionIndex] = parseInt(selectedAnswer.value);

    if (this.currentQuestionIndex < quizData.length - 1) {
      this.currentQuestionIndex++;
      this.render();
    } else {
      // 提交答卷
      StorageManager.saveProgress('quiz-1', this.userAnswers);
      this.render();
    }
  }

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      const selectedAnswer = document.querySelector('input[name="answer"]:checked');
      if (selectedAnswer) {
        this.userAnswers[this.currentQuestionIndex] = parseInt(selectedAnswer.value);
      }
      this.currentQuestionIndex--;
      this.render();
    }
  }

  showHistory() {
    const container = document.getElementById('app');
    container.innerHTML = this.renderHistory();
    this.bindEvents();
  }

  restart() {
    this.startQuiz();
  }

  goHome() {
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.render();
  }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
  new QuizApp();
});