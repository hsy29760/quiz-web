// AI 助手知识库和应答逻辑
const aiKnowledgeBase = {
  浮力: [
    { keyword: ['浮力', '定义', '是什么'], answer: '浮力是物体在流体中受到的向上的作用力。根据阿基米德原理，浮力等于物体排开流体的重量。' },
    { keyword: ['阿基米德', '原理'], answer: '阿基米德原理：物体在流体中受到的浮力，等于该物体排开流体的重量。即 F浮 = ρ流gV排' },
    { keyword: ['计算', '公式', '怎么算'], answer: '浮力计算公式：F浮 = ρ液gV排，其中ρ液是液体密度，g是重力加速度，V排是排开液体的体积。' },
    { keyword: ['上浮', '下沉', '悬浮'], answer: '物体在液体中的状态：\n- 浮力>重力：物体上浮\n- 浮力=重力：物体悬浮\n- 浮力<重力：物体下沉' },
    { keyword: ['密度', '关系'], answer: '物体密度与浮力的关系：\n- 物体密度<液体密度：物体会上浮\n- 物体密度=液体密度：物体会悬浮\n- 物体密度>液体密度：物体会下沉' },
  ],
  应用: [
    { keyword: ['轮船', '船'], answer: '轮船能浮起来是因为轮船的平均密度小于水的密度。轮船下部是空心的，使得整个轮船的平均密度<1000kg/m³，所以能浮在水面上。' },
    { keyword: ['潜水艇', '潜艇'], answer: '潜水艇通过改变舱内进水和排水来改变自身重力，从而改变浮力和重力的关系，实现上升、悬浮和下潜。' },
    { keyword: ['气球', '热气球'], answer: '热气球利用加热空气使其密度小于周围空气，产生向上的浮力，从而升空。' },
    { keyword: ['死海', '漂浮'], answer: '死海水的盐分浓度很高，密度大于人体密度，使人在死海中容易浮起来。' },
  ],
  解题技巧: [
    { keyword: ['怎么做', '如何做', '技巧', '方法'], answer: '浮力题目解题技巧：\n1. 确定物体是否在流体中\n2. 明确排开流体的体积\n3. 判断物体的浮沉状态\n4. 建立力的平衡方程\n5. 代入数据计算' },
    { keyword: ['受力分析'], answer: '浮力题目受力分析步骤：\n1. 画出物体受到的所有力：重力、浮力、支持力等\n2. 选择合适的坐标系\n3. 根据物体的运动状态列出平衡或非平衡方程\n4. 求解未知量' },
  ],
  其他: [
    { keyword: ['帮助', '功能', '能做什么'], answer: '我是你的浮力学习助手，可以帮你：\n✓ 解释浮力的基本概念\n✓ 讲解阿基米德原理\n✓ 分析浮力的应用场景\n✓ 提供解题方法和技巧\n✓ 回答相关物理问题\n\n随时提问吧！' },
  ]
};

// 打开/关闭 AI 助手
function toggleAIAssistant() {
  const assistant = document.getElementById('aiAssistant');
  const fab = document.getElementById('aiFab');
  
  if (assistant.classList.contains('hidden')) {
    assistant.classList.remove('hidden');
    fab.style.display = 'none';
  } else {
    assistant.classList.add('hidden');
    fab.style.display = 'flex';
  }
}

// 发送问题
function sendAIQuestion() {
  const input = document.getElementById('aiInput');
  const question = input.value.trim();
  
  if (!question) return;
  
  // 显示用户消息
  addAIMessage(question, 'user');
  input.value = '';
  
  // 模拟 AI 思考
  showAITyping();
  
  // 延迟后显示回复
  setTimeout(() => {
    removeAITyping();
    const answer = searchAIAnswer(question);
    addAIMessage(answer, 'assistant');
  }, 1500);
}

// 在消息框中添加消息
function addAIMessage(text, sender) {
  const chatBox = document.getElementById('aiChatBox');
  
  if (chatBox.querySelector('.ai-welcome')) {
    chatBox.querySelector('.ai-welcome').remove();
  }
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `ai-message ${sender}`;
  messageDiv.innerHTML = `<div class="ai-message-bubble">${text}</div>`;
  
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 显示正在输入效果
function showAITyping() {
  const chatBox = document.getElementById('aiChatBox');
  const typingDiv = document.createElement('div');
  typingDiv.className = 'ai-message assistant';
  typingDiv.id = 'aiTyping';
  typingDiv.innerHTML = `<div class="ai-typing"><span></span><span></span><span></span></div>`;
  
  chatBox.appendChild(typingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 移除输入效果
function removeAITyping() {
  const typing = document.getElementById('aiTyping');
  if (typing) typing.remove();
}

// 根据问题搜索答案
function searchAIAnswer(question) {
  let bestMatch = null;
  let maxScore = 0;
  
  // 遍历知识库
  for (const category in aiKnowledgeBase) {
    const items = aiKnowledgeBase[category];
    
    for (const item of items) {
      for (const keyword of item.keyword) {
        const score = calculateSimilarity(question, keyword);
        if (score > maxScore) {
          maxScore = score;
          bestMatch = item.answer;
        }
      }
    }
  }
  
  // 如果没有匹配到，返回默认回复
  if (!bestMatch || maxScore < 0.3) {
    return '这是个很好的问题！😊 我的知识库中暂时没有相关内容。建议你：\n1. 查阅课本\n2. 向老师提问\n3. 用更具体的词汇重新提问\n\n常见问题：浮力、阿基米德原理、应用等';
  }
  
  return bestMatch;
}

// 计算文本相似度（简单算法）
function calculateSimilarity(text1, text2) {
  text1 = text1.toLowerCase();
  text2 = text2.toLowerCase();
  
  if (text1.includes(text2) || text2.includes(text1)) {
    return 1;
  }
  
  let commonChars = 0;
  for (let char of text2) {
    if (text1.includes(char)) {
      commonChars++;
    }
  }
  
  return commonChars / Math.max(text1.length, text2.length);
}

// 回车发送
document.addEventListener('DOMContentLoaded', function() {
  const aiInput = document.getElementById('aiInput');
  if (aiInput) {
    aiInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendAIQuestion();
      }
    });
  }
});