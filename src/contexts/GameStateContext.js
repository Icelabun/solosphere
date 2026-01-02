import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { useAuth } from './AuthContext';

const GameStateContext = createContext(null);

export const GameStateProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [gameState, setGameState] = useState({
    // User Stats
    totalXP: 0,
    level: 1,
    dailyStreak: 0,
    
    // Progress
    dailyGoalsCompleted: 0,
    weeklyGoalsCompleted: 0,
    monthlyGoalsCompleted: 0,
    totalStudyTime: 0, // in seconds
    
    // Performance Metrics
    averageAccuracy: 0,
    totalQuizzesCompleted: 0,
    totalSessionsCompleted: 0,
    currentComboStreak: 0,
    highestComboStreak: 0,
    
    // Rewards
    totalRewardsEarned: 0,
    recentRewards: [],
    
    // Progress Tracking
    progressData: {
      daily: {
        timeSpent: 0,
        goalsCompleted: 0,
        xpEarned: 0,
        sessionsCompleted: 0,
      },
      weekly: {
        timeSpent: 0,
        goalsCompleted: 0,
        xpEarned: 0,
        sessionsCompleted: 0,
      },
      monthly: {
        timeSpent: 0,
        goalsCompleted: 0,
        xpEarned: 0,
        sessionsCompleted: 0,
      },
    },
    
    // Achievements
    achievements: [],
    recentAchievements: [],
    
    // Activity History
    recentActivities: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user game state from backend
  const fetchGameState = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Fetch user stats (with fallback)
      let userData = {};
      try {
        const userResponse = await axiosInstance.get('/api/auth/profile');
        userData = userResponse.data.user || userResponse.data || {};
      } catch (err) {
        console.warn('Could not fetch user profile from API, using context data');
      }
      
      // Fetch progress data (optional - fail silently)
      let progressData = null;
      try {
        const progressResponse = await axiosInstance.get('/api/progress/summary');
        progressData = progressResponse.data;
      } catch (err) {
        console.warn('Progress summary endpoint not available, using defaults');
      }
      
      // Fetch recent sessions (optional - fail silently)
      let recentSessions = [];
      try {
        const sessionsResponse = await axiosInstance.get('/api/session/history');
        recentSessions = sessionsResponse.data?.sessions || [];
      } catch (err) {
        console.warn('Session history endpoint not available');
      }
      
      // Fetch achievements (optional - fail silently)
      let achievements = [];
      try {
        const achievementsResponse = await axiosInstance.get('/api/achievements/user');
        achievements = achievementsResponse.data?.achievements || [];
      } catch (err) {
        console.warn('Achievements endpoint not available');
      }
      
      setGameState(prev => ({
        ...prev,
        totalXP: userData.totalXP || user?.totalXP || 0,
        level: userData.level || user?.level || 1,
        dailyStreak: userData.dailyStreak || user?.dailyStreak || 0,
        achievements: achievements,
        progressData: progressData || prev.progressData,
        recentActivities: recentSessions,
      }));
    } catch (err) {
      console.error('Error fetching game state:', err);
      setError(err.message);
      // Fallback to user data from auth context
      if (user) {
        setGameState(prev => ({
          ...prev,
          totalXP: user.totalXP || 0,
          level: user.level || 1,
          dailyStreak: user.dailyStreak || 0,
        }));
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  // Update game state
  const updateGameState = useCallback((updates) => {
    setGameState(prev => ({
      ...prev,
      ...updates,
    }));
  }, []);

  // Add XP and update level
  const addXP = useCallback((amount, source = 'unknown') => {
    setGameState(prev => {
      const newTotalXP = prev.totalXP + amount;
      const newLevel = Math.floor(Math.sqrt(newTotalXP / 100)) + 1;
      const leveledUp = newLevel > prev.level;
      
      const reward = {
        type: 'xp',
        amount,
        source,
        timestamp: Date.now(),
        leveledUp,
      };

      return {
        ...prev,
        totalXP: newTotalXP,
        level: newLevel,
        totalRewardsEarned: prev.totalRewardsEarned + amount,
        recentRewards: [reward, ...prev.recentRewards.slice(0, 9)],
      };
    });
  }, []);

  // Update streak
  const updateStreak = useCallback((newStreak) => {
    setGameState(prev => ({
      ...prev,
      dailyStreak: newStreak,
    }));
  }, []);

  // Record activity
  const recordActivity = useCallback((activity) => {
    setGameState(prev => ({
      ...prev,
      recentActivities: [activity, ...prev.recentActivities.slice(0, 19)],
      totalStudyTime: activity.type === 'session_complete' 
        ? prev.totalStudyTime + (activity.duration || 0)
        : prev.totalStudyTime,
      totalSessionsCompleted: activity.type === 'session_complete'
        ? prev.totalSessionsCompleted + 1
        : prev.totalSessionsCompleted,
    }));
  }, []);

  // Update performance metrics
  const updatePerformanceMetrics = useCallback((metrics) => {
    setGameState(prev => {
      const newTotalQuizzes = prev.totalQuizzesCompleted + (metrics.quizCompleted ? 1 : 0);
      const newAccuracy = metrics.accuracy !== undefined
        ? ((prev.averageAccuracy * prev.totalQuizzesCompleted) + metrics.accuracy) / newTotalQuizzes
        : prev.averageAccuracy;

      return {
        ...prev,
        averageAccuracy: newAccuracy,
        totalQuizzesCompleted: newTotalQuizzes,
        currentComboStreak: metrics.comboStreak || prev.currentComboStreak,
        highestComboStreak: Math.max(prev.highestComboStreak, metrics.comboStreak || 0),
      };
    });
  }, []);

  // Add achievement
  const addAchievement = useCallback((achievement) => {
    setGameState(prev => {
      const alreadyHasAchievement = prev.achievements.some(
        a => a.achievementId === achievement.achievementId || a.id === achievement.id
      );
      
      if (alreadyHasAchievement) return prev;

      return {
        ...prev,
        achievements: [...prev.achievements, achievement],
        recentAchievements: [achievement, ...prev.recentAchievements.slice(0, 4)],
      };
    });
  }, []);

  // Update progress
  const updateProgress = useCallback((period, progress) => {
    setGameState(prev => ({
      ...prev,
      progressData: {
        ...prev.progressData,
        [period]: {
          ...prev.progressData[period],
          ...progress,
        },
      },
    }));
  }, []);

  // Sync with backend
  const syncWithBackend = useCallback(async () => {
    if (!isAuthenticated || !user) return;

    try {
      await axiosInstance.post('/api/progress/sync', {
        totalXP: gameState.totalXP,
        level: gameState.level,
        dailyStreak: gameState.dailyStreak,
        totalStudyTime: gameState.totalStudyTime,
      });
    } catch (err) {
      console.error('Error syncing with backend:', err);
    }
  }, [isAuthenticated, user, gameState]);

  // Load state on mount and when user changes
  useEffect(() => {
    fetchGameState();
  }, [fetchGameState]);

  // Auto-sync every 30 seconds
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const interval = setInterval(() => {
      syncWithBackend();
    }, 30000);

    return () => clearInterval(interval);
  }, [isAuthenticated, syncWithBackend]);

  const value = {
    gameState,
    loading,
    error,
    updateGameState,
    addXP,
    updateStreak,
    recordActivity,
    updatePerformanceMetrics,
    addAchievement,
    updateProgress,
    syncWithBackend,
    fetchGameState,
    refresh: fetchGameState,
  };

  return (
    <GameStateContext.Provider value={value}>
      {children}
    </GameStateContext.Provider>
  );
};

export const useGameState = () => {
  const context = useContext(GameStateContext);
  if (!context) {
    throw new Error('useGameState must be used within a GameStateProvider');
  }
  return context;
};

export default GameStateContext;

