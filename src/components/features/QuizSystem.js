import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  LinearProgress,
  Card,
  CardContent,
  Chip,
  Select,
  MenuItem,
  InputLabel,
  Alert,
  Tooltip,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../../contexts/SoundContext';
import { useGameIntegration } from '../../hooks/useGameIntegration';
import { useSocket } from '../../contexts/SocketContext';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import ComboPopup from './ComboPopup';
import QuizProgressTracker from './QuizProgressTracker';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import TimerIcon from '@mui/icons-material/Timer';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

const GlowingText = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  textShadow: '0 0 10px rgba(76, 170, 255, 0.5)',
}));

const AnimatedCard = styled(motion.div)({
  width: '100%'
});

const AnswerCard = styled(Card)(({ isSelected, isCorrect, showFeedback }) => ({
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  border: isSelected ? '2px solid' : '2px solid transparent',
  borderColor: showFeedback 
    ? (isCorrect ? 'success.main' : isSelected && !isCorrect ? 'error.main' : 'transparent')
    : (isSelected ? 'primary.main' : 'transparent'),
  backgroundColor: showFeedback && isCorrect 
    ? 'rgba(76, 175, 80, 0.1)' 
    : showFeedback && isSelected && !isCorrect
    ? 'rgba(244, 67, 54, 0.1)'
    : 'transparent',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: 3,
  },
}));

/**
 * Enhanced Quiz System with Real-Time Progress Monitoring
 * Features:
 * - Question management with no-repeat logic
 * - Real-time answer processing with animations
 * - Combo streak system with visual feedback
 * - Hint system with reward penalty
 * - Real-time progress tracking via WebSockets
 * - Integrated reward calculation
 */
const QuizSystem = () => {
  const { playSound } = useSound();
  const { completeQuiz } = useGameIntegration();
  const { socket, connected } = useSocket();
  const { user } = useAuth();
  
  // Quiz state
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('easy');
  const [availableTopics, setAvailableTopics] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [quizStartTime, setQuizStartTime] = useState(null);
  const [questionStartTime, setQuestionStartTime] = useState(null);
  
  // Progress tracking
  const [comboStreak, setComboStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [targetQuestions, setTargetQuestions] = useState(10);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState([]);
  const [usedQuestionIds, setUsedQuestionIds] = useState(new Set());
  
  // Hint system
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [currentHint, setCurrentHint] = useState('');
  const maxHints = 3;
  
  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeToAnswer, setTimeToAnswer] = useState(0);
  
  // WebSocket session ID for real-time tracking
  const sessionIdRef = useRef(null);

  useEffect(() => {
    loadTopics();
    return () => {
      // Clean up WebSocket session on unmount
      if (sessionIdRef.current && socket && connected) {
        socket.emit('quizSessionEnd', { sessionId: sessionIdRef.current });
      }
    };
  }, []);

  useEffect(() => {
    // Track time to answer for current question
    if (questionStartTime && !showFeedback) {
      const interval = setInterval(() => {
        setTimeToAnswer(Math.floor((Date.now() - questionStartTime) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [questionStartTime, showFeedback]);

  const loadTopics = async () => {
    try {
      const response = await axiosInstance.get('/api/quiz/topics');
      setAvailableTopics(response.data.topics);
      if (response.data.topics.length > 0) {
        setTopic(response.data.topics[0]);
      }
    } catch (error) {
      console.error('Error loading topics:', error);
      setAvailableTopics(['math', 'science', 'history', 'programming']);
      setTopic('math');
    }
  };

  /**
   * Load next question with no-repeat logic
   */
  const loadNextQuestion = async () => {
    if (!topic) {
      setError('Please select a topic first');
      return;
    }

    setLoading(true);
    setError('');
    setShowFeedback(false);
    setSelectedAnswer('');
    setHintRevealed(false);
    setCurrentHint('');
    setTimeToAnswer(0);
    setQuestionStartTime(Date.now());

    try {
      // Request question excluding already used ones
      const response = await axiosInstance.get('/api/quiz/question', {
        params: { 
          topic, 
          difficulty,
          excludeIds: Array.from(usedQuestionIds)
        }
      });
      
      if (response.data) {
        setCurrentQuestion(response.data);
        // Mark question as used
        setUsedQuestionIds(prev => new Set([...prev, response.data._id]));
        setLoading(false);
        
        // Emit real-time progress update
        if (socket && connected && sessionIdRef.current) {
          socket.emit('quizProgress', {
            sessionId: sessionIdRef.current,
            userId: user?.id,
            questionNumber: totalQuestions + 1,
            totalQuestions: targetQuestions,
            progress: Math.round(((totalQuestions + 1) / targetQuestions) * 100),
          });
        }
      }
    } catch (error) {
      console.error('Error loading question:', error);
      setError('Failed to load question. Please try again.');
      setLoading(false);
    }
  };

  /**
   * Get context-aware hint based on question type and difficulty
   */
  const getHint = () => {
    if (hintsUsed >= maxHints) {
      setError(`Maximum ${maxHints} hints allowed per session`);
      return;
    }

    if (!currentQuestion) return;

    let hint = '';
    const questionText = currentQuestion.question.toLowerCase();
    const difficultyMultiplier = difficulty === 'easy' ? 0.5 : difficulty === 'medium' ? 0.3 : 0.2;

    // Generate context-aware hints
    if (questionText.includes('what is') || questionText.includes('calculate')) {
      hint = `This question requires ${difficulty} level calculation. Consider the basic operations first.`;
    } else if (questionText.includes('which') || questionText.includes('choose')) {
      // Eliminate one wrong answer
      const wrongAnswers = currentQuestion.answers.filter(a => !a.isCorrect);
      if (wrongAnswers.length > 0) {
        hint = `Hint: "${wrongAnswers[0].text}" is not the correct answer.`;
      }
    } else if (questionText.includes('when') || questionText.includes('year')) {
      hint = `Think about major historical events related to this topic.`;
    } else if (questionText.includes('who') || questionText.includes('person')) {
      hint = `Consider the most significant figures in this field.`;
    } else {
      hint = `Pay attention to key terms in the question. Review the ${difficulty === 'easy' ? 'fundamental' : difficulty === 'medium' ? 'intermediate' : 'advanced'} concepts.`;
    }

    // Add explanation if available
    if (currentQuestion.explanation && Math.random() > difficultyMultiplier) {
      hint += ` ${currentQuestion.explanation.substring(0, 100)}...`;
    }

    setCurrentHint(hint);
    setHintRevealed(true);
    setHintsUsed(prev => prev + 1);
    playSound('hint');
  };

  /**
   * Process answer with real-time feedback and scoring
   */
  const handleSubmitAnswer = () => {
    if (!selectedAnswer) {
      setError('Please select an answer');
      return;
    }

    const correct = selectedAnswer === currentQuestion.correctAnswer;
    const answerTime = Math.floor((Date.now() - questionStartTime) / 1000);
    
    setIsCorrect(correct);
    setShowFeedback(true);

    // Calculate points based on speed and accuracy
    let pointsEarned = 0;
    if (correct) {
      // Base points + speed bonus
      const basePoints = 10;
      const speedBonus = Math.max(0, 30 - answerTime); // Bonus decreases with time
      pointsEarned = basePoints + Math.floor(speedBonus / 2);
      
      setScore(prev => prev + 1);
      const newCombo = comboStreak + 1;
      setComboStreak(newCombo);
      
      // Play sound based on combo level
      if (newCombo >= 5) {
        playSound('combo_high');
      } else if (newCombo >= 3) {
        playSound('combo_medium');
      } else {
        playSound('quiz_correct');
      }
    } else {
      setComboStreak(0);
      playSound('quiz_incorrect');
    }

    // Apply hint penalty (reduce points by 20% per hint)
    const hintPenalty = 1 - (hintsUsed * 0.2);
    const finalPoints = Math.floor(pointsEarned * hintPenalty);

    setTotalQuestions(prev => prev + 1);

    // Track question for session
    const questionData = {
      questionId: currentQuestion._id,
      userAnswer: selectedAnswer,
      isCorrect: correct,
      timeToAnswer: answerTime,
      hintsUsed: hintRevealed ? 1 : 0,
      pointsEarned: finalPoints,
    };

    setQuestionsAnswered([...questionsAnswered, questionData]);

    // Emit real-time answer update
    if (socket && connected && sessionIdRef.current) {
      socket.emit('quizAnswer', {
        sessionId: sessionIdRef.current,
        userId: user?.id,
        questionNumber: totalQuestions + 1,
        isCorrect: correct,
        comboStreak: correct ? comboStreak + 1 : 0,
        timeToAnswer: answerTime,
      });
    }
  };

  const handleNextQuestion = () => {
    if (totalQuestions >= targetQuestions) {
      handleEndQuiz();
    } else {
      loadNextQuestion();
    }
  };

  /**
   * Start quiz session with real-time tracking
   */
  const handleStartQuiz = () => {
    setScore(0);
    setTotalQuestions(0);
    setComboStreak(0);
    setQuestionsAnswered([]);
    setUsedQuestionIds(new Set());
    setHintsUsed(0);
    setQuizStartTime(Date.now());
    setQuestionStartTime(Date.now());
    
    // Create WebSocket session
    sessionIdRef.current = `quiz_${user?.id}_${Date.now()}`;
    
    if (socket && connected) {
      socket.emit('quizSessionStart', {
        sessionId: sessionIdRef.current,
        userId: user?.id,
        username: user?.username,
        topic,
        difficulty,
        targetQuestions,
      });
    }
    
    loadNextQuestion();
  };

  /**
   * Complete quiz and calculate final rewards
   */
  const handleEndQuiz = async () => {
    try {
      if (!quizStartTime || totalQuestions === 0) {
        setError('Please complete at least one question first');
        return;
      }

      const quizDuration = Math.floor((Date.now() - quizStartTime) / 1000);
      const accuracy = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
      const avgTime = questionsAnswered.length > 0
        ? questionsAnswered.reduce((sum, q) => sum + q.timeToAnswer, 0) / questionsAnswered.length
        : 0;
      
      // Use the integrated system to calculate and apply rewards
      const rewards = await completeQuiz({
        score,
        totalQuestions,
        accuracy,
        duration: quizDuration,
        comboStreak,
        difficulty,
        hintsUsed,
        avgTimeToAnswer: avgTime,
      });
      
      // Save to backend with full session data
      try {
        await axiosInstance.post('/api/quiz/session', {
          userId: user?.id || user?._id,
          topic,
          difficulty,
          questions: questionsAnswered,
          score,
          totalQuestions,
          comboStreak,
          xpEarned: rewards.totalXP,
          hintsUsed,
          avgTimeToAnswer: avgTime,
          duration: quizDuration,
        });
      } catch (error) {
        console.warn('Could not save quiz session to backend:', error);
      }

      // Emit quiz completion event
      if (socket && connected && sessionIdRef.current) {
        socket.emit('quizSessionComplete', {
          sessionId: sessionIdRef.current,
          userId: user?.id,
          score,
          totalQuestions,
          accuracy,
          xpEarned: rewards.totalXP,
          comboStreak,
        });
      }

      // Show success message with rewards
      if (rewards) {
        playSound('quiz_complete');
        alert(`Quiz completed!\n\nScore: ${score}/${totalQuestions} (${accuracy.toFixed(1)}%)\nCombo Streak: ${comboStreak}x\nXP Earned: ${rewards.totalXP}\n\nHints Used: ${hintsUsed}/${maxHints}`);
      }
      
      // Reset state
      setCurrentQuestion(null);
      setScore(0);
      setTotalQuestions(0);
      setComboStreak(0);
      setQuestionsAnswered([]);
      setShowFeedback(false);
      setQuizStartTime(null);
      setHintsUsed(0);
      setHintRevealed(false);
      setUsedQuestionIds(new Set());
      sessionIdRef.current = null;
    } catch (error) {
      console.error('Error completing quiz:', error);
      setError('Failed to complete quiz');
      playSound('error');
    }
  };

  const accuracy = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
  const progress = targetQuestions > 0 ? (totalQuestions / targetQuestions) * 100 : 0;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <GlowingText variant="h4" gutterBottom>
          Intelligent Quiz System
        </GlowingText>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Test your knowledge with real-time progress tracking and combo streaks!
        </Typography>
      </Box>

      {/* Combo Popup */}
      <ComboPopup comboStreak={comboStreak} />

      {!currentQuestion ? (
        <Paper sx={{ p: 4 }}>
          <Typography variant="h6" gutterBottom>
            Start a Quiz
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Topic</InputLabel>
            <Select
              value={topic}
              label="Topic"
              onChange={(e) => setTopic(e.target.value)}
            >
              {availableTopics.map((t) => (
                <MenuItem key={t} value={t}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Difficulty</InputLabel>
            <Select
              value={difficulty}
              label="Difficulty"
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Number of Questions</InputLabel>
            <Select
              value={targetQuestions}
              label="Number of Questions"
              onChange={(e) => setTargetQuestions(e.target.value)}
            >
              <MenuItem value={5}>5 Questions</MenuItem>
              <MenuItem value={10}>10 Questions</MenuItem>
              <MenuItem value={15}>15 Questions</MenuItem>
              <MenuItem value={20}>20 Questions</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleStartQuiz}
            disabled={!topic}
          >
            Start Quiz
          </Button>
        </Paper>
      ) : (
        <AnimatePresence mode="wait">
          <AnimatedCard
            key={currentQuestion._id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Paper sx={{ p: 4, bgcolor: 'rgba(255, 255, 255, 0.95)' }}>
              {/* Real-Time Progress Tracker */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <QuizProgressTracker current={totalQuestions} total={targetQuestions} />
              </Box>

              {/* Stats Bar */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  label={`Score: ${score}/${totalQuestions}`}
                  color="primary"
                  variant="outlined"
                />
                <Chip
                  label={`Accuracy: ${accuracy.toFixed(1)}%`}
                  color={accuracy >= 80 ? 'success' : accuracy >= 60 ? 'warning' : 'error'}
                  variant="outlined"
                />
                <Chip
                  icon={<LocalFireDepartmentIcon />}
                  label={`Combo: ${comboStreak}🔥`}
                  color="secondary"
                  variant="outlined"
                  sx={{
                    animation: comboStreak > 0 ? 'pulse 1s infinite' : 'none',
                    '@keyframes pulse': {
                      '0%, 100%': { transform: 'scale(1)' },
                      '50%': { transform: 'scale(1.1)' },
                    },
                  }}
                />
                <Chip
                  label={difficulty.toUpperCase()}
                  color="info"
                  variant="outlined"
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <TimerIcon fontSize="small" />
                  <Typography variant="body2">{timeToAnswer}s</Typography>
                </Box>
              </Box>

              {/* Hints Remaining */}
              <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Chip
                  label={`Hints: ${maxHints - hintsUsed}/${maxHints}`}
                  color={maxHints - hintsUsed > 1 ? 'default' : 'warning'}
                  size="small"
                />
              </Box>

              {/* Progress Bar */}
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ mb: 3, height: 8, borderRadius: 4 }}
              />

              {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              {/* Hint Display */}
              {hintRevealed && currentHint && (
                <Alert severity="info" sx={{ mb: 2 }}>
                  <Typography variant="body2"><strong>Hint:</strong> {currentHint}</Typography>
                </Alert>
              )}

              {/* Question */}
              <Card sx={{ mb: 3, bgcolor: 'rgba(76, 170, 255, 0.1)' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Question {totalQuestions + 1} of {targetQuestions}
                  </Typography>
                  <Typography variant="body1" sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                    {currentQuestion.question}
                  </Typography>
                </CardContent>
              </Card>

              {/* Answers */}
              {!showFeedback ? (
                <FormControl component="fieldset" fullWidth sx={{ mb: 3 }}>
                  <RadioGroup
                    value={selectedAnswer}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                  >
                    {currentQuestion.answers.map((answer, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <AnswerCard
                          isSelected={selectedAnswer === answer.text}
                          onClick={() => setSelectedAnswer(answer.text)}
                          sx={{ mb: 2 }}
                        >
                          <FormControlLabel
                            value={answer.text}
                            control={<Radio />}
                            label={answer.text}
                            sx={{ width: '100%', p: 2, m: 0 }}
                          />
                        </AnswerCard>
                      </motion.div>
                    ))}
                  </RadioGroup>
                </FormControl>
              ) : (
                <Box sx={{ mb: 3 }}>
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Alert 
                      severity={isCorrect ? 'success' : 'error'} 
                      sx={{ mb: 2, fontSize: '1.1rem' }}
                    >
                      <Typography variant="h6">
                        {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                      </Typography>
                      {!isCorrect && (
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Correct answer: {currentQuestion.correctAnswer}
                        </Typography>
                      )}
                    </Alert>
                  </motion.div>
                  
                  {currentQuestion.explanation && (
                    <Card sx={{ bgcolor: 'rgba(255, 255, 255, 0.5)' }}>
                      <CardContent>
                        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
                          Explanation:
                        </Typography>
                        <Typography variant="body2">
                          {currentQuestion.explanation}
                        </Typography>
                      </CardContent>
                    </Card>
                  )}
                </Box>
              )}

              {/* Actions */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {!showFeedback ? (
                  <>
                    <Tooltip title={`Get a hint (${maxHints - hintsUsed} remaining). Each hint reduces final score by 20%.`}>
                      <Button
                        variant="outlined"
                        startIcon={<LightbulbIcon />}
                        onClick={getHint}
                        disabled={hintsUsed >= maxHints || hintRevealed}
                        color="warning"
                      >
                        Hint
                      </Button>
                    </Tooltip>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={handleSubmitAnswer}
                      disabled={!selectedAnswer || loading}
                      sx={{ flex: 1 }}
                    >
                      Submit Answer
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleEndQuiz}
                      disabled={totalQuestions === 0}
                    >
                      End Quiz
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={handleNextQuestion}
                      sx={{ flex: 1 }}
                    >
                      {totalQuestions >= targetQuestions ? 'View Results' : 'Next Question'}
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleEndQuiz}
                    >
                      End Quiz
                    </Button>
                  </>
                )}
              </Box>
            </Paper>
          </AnimatedCard>
        </AnimatePresence>
      )}
    </Container>
  );
};

export default QuizSystem;
