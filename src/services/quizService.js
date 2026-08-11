import axiosInstance from '../utils/axiosInstance';

export const submitQuiz = async ({ userId, quizId, score, total, timeSpent = 0, difficulty = 1 }) => {
  const response = await axiosInstance.post('/api/quiz/submit', { userId, quizId, score, total, timeSpent, difficulty });
  return response.data;
};

export default { submitQuiz };
