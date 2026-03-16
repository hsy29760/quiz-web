// ========== API配置 ==========
const API_BASE_URL = 'http://localhost:3000/api';

// ========== 统一的HTTP请求函数 ==========
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };
  
  const mergedOptions = { ...defaultOptions, ...options };
  
  try {
    const response = await fetch(url, mergedOptions);
    const data = await response.json();
    
    if (response.ok && data.code === 200) {
      return { success: true, data: data.data };
    } else {
      return { success: false, message: data.message };
    }
  } catch (error) {
    console.error('API请求失败:', error);
    return { success: false, message: '网络错误' };
  }
}

// ========== 具体的API函数 ==========

// 获取所有题目
async function getAllQuestions() {
  return apiRequest('/questions');
}

// 获取随机N道题目
async function getRandomQuestions(count) {
  return apiRequest(`/questions/random/${count}`);
}

// 获取单个题目
async function getQuestion(id) {
  return apiRequest(`/questions/${id}`);
}

// 提交答题记录
async function submitHistory(answers, score, correct, total) {
  return apiRequest('/history', {
    method: 'POST',
    body: JSON.stringify({ answers, score, correct, total })
  });
}

// 获取答题历史
async function getHistory() {
  return apiRequest('/history');
}

// 删除单条历史
async function deleteHistory(id) {
  return apiRequest(`/history/${id}`, { method: 'DELETE' });
}

// 清空所有历史
async function clearAllHistory() {
  return apiRequest('/history', { method: 'DELETE' });
}

// 记录错题
async function recordWrongQuestion(questionId, userAnswer) {
  return apiRequest('/wrong-questions', {
    method: 'POST',
    body: JSON.stringify({ questionId, userAnswer })
  });
}

// 获取所有错题
async function getWrongQuestions() {
  return apiRequest('/wrong-questions');
}

// 删除错题
async function deleteWrongQuestion(id) {
  return apiRequest(`/wrong-questions/${id}`, { method: 'DELETE' });
}