const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// 中间件
app.use(cors()); // 允许跨域请求
app.use(bodyParser.json()); // 解析JSON数据

// ========== 模拟数据库 ==========
let quizDatabase = {
  questions: [
    {
      id: 1,
      type: "single",
      question: "阿基米德是哪个国家的古代数学家？",
      choices: ["古埃及", "古希腊", "古罗马", "古中国"],
      correct: 1
    },
    {
      id: 2,
      type: "single",
      question: "浮力产生的根本原因是什么？",
      choices: ["物体的重力", "液体的流动", "液体对物体上下面的压力差", "物体的形状"],
      correct: 2
    }
    // ... 可以添加更多题目
  ],
  history: [],
  wrongQuestions: {}
};

// ========== API路由 ==========

// 1. 获取所有题目
app.get('/api/questions', (req, res) => {
  res.json({
    code: 200,
    message: '获取题目成功',
    data: quizDatabase.questions
  });
});

// 2. 获取单个题目（根据ID）
app.get('/api/questions/:id', (req, res) => {
  const question = quizDatabase.questions.find(q => q.id === parseInt(req.params.id));
  if (!question) {
    return res.status(404).json({
      code: 404,
      message: '题目不存在',
      data: null
    });
  }
  res.json({
    code: 200,
    message: '获取成功',
    data: question
  });
});

// 3. 随机获取N道题目
app.get('/api/questions/random/:count', (req, res) => {
  const count = parseInt(req.params.count);
  const shuffled = quizDatabase.questions.sort(() => 0.5 - Math.random());
  const randomQuestions = shuffled.slice(0, Math.min(count, quizDatabase.questions.length));
  
  res.json({
    code: 200,
    message: '获取随机题目成功',
    data: randomQuestions
  });
});

// 4. 提交答题记录
app.post('/api/history', (req, res) => {
  const { answers, score, correct, total } = req.body;
  
  if (!answers || score === undefined) {
    return res.status(400).json({
      code: 400,
      message: '参数错误',
      data: null
    });
  }
  
  const record = {
    id: quizDatabase.history.length + 1,
    date: new Date().toLocaleString('zh-CN'),
    answers,
    score,
    correct,
    total,
    timestamp: Date.now()
  };
  
  quizDatabase.history.push(record);
  
  res.json({
    code: 201,
    message: '记录保存成功',
    data: record
  });
});

// 5. 获取答题历史
app.get('/api/history', (req, res) => {
  res.json({
    code: 200,
    message: '获取历史成功',
    data: quizDatabase.history
  });
});

// 6. 删除单条历史记录
app.delete('/api/history/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = quizDatabase.history.findIndex(h => h.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      code: 404,
      message: '记录不存在',
      data: null
    });
  }
  
  quizDatabase.history.splice(index, 1);
  
  res.json({
    code: 200,
    message: '删除成功',
    data: null
  });
});

// 7. 清空所有历史
app.delete('/api/history', (req, res) => {
  quizDatabase.history = [];
  
  res.json({
    code: 200,
    message: '清空成功',
    data: null
  });
});

// 8. 记录错题
app.post('/api/wrong-questions', (req, res) => {
  const { questionId, userAnswer } = req.body;
  
  if (!questionId) {
    return res.status(400).json({
      code: 400,
      message: '参数错误',
      data: null
    });
  }
  
  const qId = 'q_' + questionId;
  if (!quizDatabase.wrongQuestions[qId]) {
    quizDatabase.wrongQuestions[qId] = {
      questionId,
      count: 0,
      lastWrongAnswer: null,
      lastDate: null
    };
  }
  
  quizDatabase.wrongQuestions[qId].count++;
  quizDatabase.wrongQuestions[qId].lastWrongAnswer = userAnswer;
  quizDatabase.wrongQuestions[qId].lastDate = new Date().toLocaleString('zh-CN');
  
  res.json({
    code: 201,
    message: '错题记录成功',
    data: quizDatabase.wrongQuestions[qId]
  });
});

// 9. 获取所有错题
app.get('/api/wrong-questions', (req, res) => {
  res.json({
    code: 200,
    message: '获取错题成功',
    data: quizDatabase.wrongQuestions
  });
});

// 10. 删除单个错题
app.delete('/api/wrong-questions/:id', (req, res) => {
  const qId = 'q_' + req.params.id;
  
  if (!quizDatabase.wrongQuestions[qId]) {
    return res.status(404).json({
      code: 404,
      message: '错题不存在',
      data: null
    });
  }
  
  delete quizDatabase.wrongQuestions[qId];
  
  res.json({
    code: 200,
    message: '删除成功',
    data: null
  });
});

// 启动服务器
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ 服务器运行在 http://localhost:${PORT}`);
});