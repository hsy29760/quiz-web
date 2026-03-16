// localStorage 操作函数
class StorageManager {
  // 保存答题进度
  static saveProgress(userId, quizId, answers) {
    const key = `quiz-progress-${userId}`;
    const progress = this.getProgress(userId) || {};
    progress[quizId] = {
      answers,
      timestamp: new Date().toISOString(),
      score: this.calculateScore(answers)
    };
    localStorage.setItem(key, JSON.stringify(progress));
  }

  // 获取答题进度
  static getProgress(userId) {
    const key = `quiz-progress-${userId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  // 删除答题记录
  static clearProgress(userId) {
    const key = `quiz-progress-${userId}`;
    localStorage.removeItem(key);
  }

  // 计算得分
  static calculateScore(answers) {
    let correctCount = 0;
    answers.forEach((answer, index) => {
      if (answer === quizData[index].correctAnswer) {
        correctCount++;
      }
    });
    return (correctCount / answers.length * 100).toFixed(2);
  }

  // 获取所有历史记录
  static getAllHistory(userId) {
    const progress = this.getProgress(userId);
    return progress ? Object.entries(progress).map(([id, data]) => ({
      quizId: id,
      ...data
    })) : [];
  }
}