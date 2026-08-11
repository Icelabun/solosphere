import { useCallback } from 'react';
import { useGameState } from '../contexts/GameStateContext';
import { useSound } from '../contexts/SoundContext';
import { calculateRewards } from '../utils/rewardCalculator';
import axiosInstance from '../utils/axiosInstance';
import { useAuth } from '../contexts/AuthContext';

/**
 * Hook to integrate all game systems together
 * Handles timer completion, reward calculation, progress updates, and animations
 */
export const useGameIntegration = () => {
  const {
    gameState,
    addXP,
    updateStreak,
    recordActivity,
    updatePerformanceMetrics,
    addAchievement,
    updateProgress,
  } = useGameState();

  const { playSound } = useSound();
  const { user } = useAuth();

  /**
   * Complete a study session and calculate rewards
   */
  const completeSession = useCallback(async (sessionData) => {
    const {
      duration,
      accuracy = 100,
      difficulty = 'medium',
      comboStreak = 0,
      activityType = 'study_session',
    } = sessionData;

    // Calculate rewards using the complex formula
    const rewards = calculateRewards({
      baseXP: Math.floor((duration / 60) * 10), // 10 XP per minute
      duration,
      accuracy,
      streak: gameState.dailyStreak,
      comboStreak,
      difficulty,
      activityType,
      attributes: {}, // Can be enhanced with user attributes
    });

    // Check if user will level up
    const currentLevel = gameState.level;
    const newTotalXP = gameState.totalXP + rewards.totalXP;
    const newLevel = Math.floor(Math.sqrt(newTotalXP / 100)) + 1;
    const willLevelUp = newLevel > currentLevel;

    // Add XP to game state
    addXP(rewards.totalXP, activityType);

    // Play success sound
    playSound('session_complete');
    
    // Play level up sound if leveling up
    if (willLevelUp) {
      setTimeout(() => playSound('level_up'), 500);
    }

    // Record activity
    recordActivity({
      type: 'session_complete',
      description: `Completed ${activityType} - Earned ${rewards.totalXP} XP`,
      duration,
      xpEarned: rewards.totalXP,
      timestamp: Date.now(),
    });

    // Update progress
    updateProgress('daily', {
      timeSpent: gameState.progressData.daily.timeSpent + duration,
      xpEarned: gameState.progressData.daily.xpEarned + rewards.totalXP,
      sessionsCompleted: gameState.progressData.daily.sessionsCompleted + 1,
    });

    // Sync with backend
    try {
      await axiosInstance.post('/api/session/session-complete', {
        userId: user?.id || user?._id,
        dungeonName: activityType,
        difficulty,
        duration,
        baseXP: rewards.baseXP,
        bonusXP: rewards.totalXP - rewards.baseXP,
        comboStreak,
        wasSuccessful: true,
      });
    } catch (error) {
      console.error('Error syncing session with backend:', error);
    }

    return rewards;
  }, [
    gameState,
    addXP,
    recordActivity,
    updateProgress,
    playSound,
  ]);

  /**
   * Complete a quiz and calculate rewards
   */
  const completeQuiz = useCallback(async (quizData) => {
    const {
      score,
      totalQuestions,
      accuracy,
      duration,
      comboStreak = 0,
      difficulty = 'medium',
      hintsUsed = 0,
      avgTimeToAnswer = 0,
    } = quizData;

    // Calculate base XP (15 per question, reduced by hints)
    const hintPenalty = 1 - (hintsUsed * 0.1); // 10% reduction per hint
    const baseXP = Math.floor(totalQuestions * 15 * hintPenalty);

    // Calculate rewards
    const rewards = calculateRewards({
      baseXP,
      duration,
      accuracy: accuracy || (score / totalQuestions) * 100,
      streak: gameState.dailyStreak,
      comboStreak,
      difficulty,
      activityType: 'quiz',
      // Speed bonus: faster answers = more bonus
      timeBonus: avgTimeToAnswer > 0 ? Math.max(0, (30 - avgTimeToAnswer) * 2) : 0,
    });

    // Add XP
    addXP(rewards.totalXP, 'quiz');

    // Play sound based on performance
    if (accuracy >= 80) {
      playSound('quiz_complete');
    } else {
      playSound('quiz_incorrect');
    }

    // Update performance metrics
    updatePerformanceMetrics({
      quizCompleted: true,
      accuracy: (score / totalQuestions) * 100,
      comboStreak,
    });

    // Record activity
    recordActivity({
      type: 'quiz_complete',
      description: `Completed quiz with ${score}/${totalQuestions} correct`,
      duration,
      xpEarned: rewards.totalXP,
      timestamp: Date.now(),
    });

    // Sync with backend
    try {
      await axiosInstance.post('/api/quiz/complete', {
        userId: user?.id || user?._id,
        score,
        totalQuestions,
        accuracy: (score / totalQuestions) * 100,
        comboStreak,
        xpEarned: rewards.totalXP,
      });
    } catch (error) {
      console.error('Error syncing quiz with backend:', error);
    }

    return rewards;
  }, [
    gameState,
    addXP,
    updatePerformanceMetrics,
    recordActivity,
    playSound,
  ]);

  /**
   * Handle timer completion
   */
  const handleTimerComplete = useCallback(async (timerId, timerData = {}) => {
    // This will be used by TimerContext to handle completion
    // We'll need to get timer from context in the component
    // For now, we'll handle it in the component itself
    playSound('timer_complete');
    return null;
  }, [playSound]);

  return {
    completeSession,
    completeQuiz,
    handleTimerComplete,
  };
};

export default useGameIntegration;

