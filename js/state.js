// 全局状态
window.state = {
  page: 'home',
  currentQuestion: 0,
  answers: [],
  timestamp: null,
  timeLeft: 60,
  timerInterval: null,
  selectedHistoryIndex: null,
  practiceMode: false,
  practiceQuestionIds: null,
  practiceQuestionIndex: 0,
  randomizedQuestions: [],
  randomizedChoices: {},
  originalCorrectIndices: {},
  questionCount: 10,
  allowedTypes: ['single', 'multiple', 'judge']
};

// ========== localStorage 操作 ==========
window.getWrongQuestions = function() {
  const data = localStorage.getItem('quiz-wrong-questions') || '{}';
  return JSON.parse(data);
};
window.saveWrongQuestions = function(wrongQuestions) {
  localStorage.setItem('quiz-wrong-questions', JSON.stringify(wrongQuestions));
};
window.addWrongQuestion = function(questionIndex, userAnswer) {
  const wrongQuestions = window.getWrongQuestions();
  const qId = 'q_' + questionIndex;
  if (!wrongQuestions[qId]) {
    wrongQuestions[qId] = { questionIndex: questionIndex, count: 0, lastWrongAnswers: [] };
  }
  wrongQuestions[qId].count++;
  wrongQuestions[qId].lastWrongAnswers = userAnswer;
  wrongQuestions[qId].lastDate = new Date().toLocaleString('zh-CN');
  window.saveWrongQuestions(wrongQuestions);
  if (window.recordWrongQuestion) {
    window.recordWrongQuestion(questionIndex, userAnswer).catch(err => console.error(err));
  }
};
window.removeWrongQuestion = function(questionIndex) {
  const wrongQuestions = window.getWrongQuestions();
  delete wrongQuestions['q_' + questionIndex];
  window.saveWrongQuestions(wrongQuestions);
};
window.getWrongQuestionsCount = function() {
  return Object.keys(window.getWrongQuestions()).length;
};
window.getTotalWrongCount = function() {
  const wrongQuestions = window.getWrongQuestions();
  let total = 0;
  for (let key in wrongQuestions) total += wrongQuestions[key].count;
  return total;
};
window.saveProgress = function() {
  localStorage.setItem('quiz-progress', JSON.stringify({
    answers: window.state.answers,
    currentQuestion: window.state.currentQuestion,
    timestamp: Date.now(),
    practiceMode: window.state.practiceMode,
    practiceQuestionIds: window.state.practiceQuestionIds
  }));
};
window.loadProgress = function() {
  const data = localStorage.getItem('quiz-progress');
  return data ? JSON.parse(data) : null;
};
window.saveToHistory = function(score, details) {
  if (window.apiRequest) {
    window.apiRequest('/history', {
      method: 'POST',
      body: JSON.stringify({ answers: details.answers, score: score, correct: details.correct, total: details.total })
    }).catch(err => console.error('上传历史失败:', err));
  }
  let history = JSON.parse(localStorage.getItem('quiz-history') || '[]');
  history.push({
    date: new Date().toLocaleString('zh-CN'),
    score: score,
    correct: details.correct,
    total: details.total,
    timestamp: Date.now(),
    answers: details.answers
  });
  localStorage.setItem('quiz-history', JSON.stringify(history));
};
window.getHistory = function() {
  return JSON.parse(localStorage.getItem('quiz-history') || '[]');
};
window.deleteHistoryItemByIndex = function(index) {
  let history = window.getHistory();
  history.splice(index, 1);
  localStorage.setItem('quiz-history', JSON.stringify(history));
};
window.clearAllHistory = function() {
  if (confirm('⚠️ 确定要删除所有答题记录吗？此操作无法撤销！')) {
    if (window.apiRequest) window.apiRequest('/history', { method: 'DELETE' }).catch(err => console.error(err));
    localStorage.removeItem('quiz-history');
    if (window.viewHistory) window.viewHistory();
  }
};
window.apiRequest = async function(endpoint, options = {}) {
  const API_BASE_URL = 'http://localhost:3000/api';
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
    const data = await response.json();
    if (response.ok && data.code === 200) return { success: true, data: data.data };
    else return { success: false, message: data.message };
  } catch (error) {
    console.error('API请求失败:', error);
    return { success: false, message: '后端连接失败' };
  }
};
window.recordWrongQuestion = function(questionId, userAnswer) {
  return window.apiRequest('/wrong-questions', { method: 'POST', body: JSON.stringify({ questionId, userAnswer }) });
};

// 题型设置
window.saveTypeSettings = function(types) {
  localStorage.setItem('quiz-allowed-types', JSON.stringify(types));
  window.state.allowedTypes = types;
};
window.loadTypeSettings = function() {
  const saved = localStorage.getItem('quiz-allowed-types');
  window.state.allowedTypes = saved ? JSON.parse(saved) : ['single', 'multiple', 'judge'];
};