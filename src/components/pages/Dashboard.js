import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useGameState } from '../../contexts/GameStateContext';
import { useTimer } from '../../contexts/TimerContext';
import { useGameIntegration } from '../../hooks/useGameIntegration';
import UserMessages from '../features/UserMessages';
import ProgressTracker from '../features/ProgressTracker';
import TimerDisplay from '../features/TimerDisplay';
import RewardDisplay from '../features/RewardDisplay';
import RewardNotification from '../features/RewardNotification';
import CelebrationAnimation from '../animations/CelebrationAnimation';
import DailyLoginReward from '../features/DailyLoginReward';
import { calculateLevel, calculateLevelProgress } from '../../utils/rewardCalculator';

const Dashboard = () => {
  const { gameState, loading } = useGameState();
  const { createTimer, getTimer } = useTimer();
  const [activeTab, setActiveTab] = useState(0);
  const [showCelebration, setShowCelebration] = useState(null);
  const [lastReward, setLastReward] = useState(null);
  const [showRewardNotification, setShowRewardNotification] = useState(false);

  const { completeSession } = useGameIntegration();

  // Create a default study timer if it doesn't exist
  useEffect(() => {
    const studyTimer = getTimer('study_timer');
    if (!studyTimer) {
      createTimer('study_timer', 25 * 60, { // 25 minutes default
        type: 'Study Session',
        onComplete: async (timer) => {
          // Handle timer completion - complete the session
          const duration = timer.duration;
          try {
            const rewards = await completeSession({
              duration,
              activityType: 'study_session',
            });
            
            // Show reward notification
            if (rewards && rewards.totalXP > 0) {
              setLastReward(rewards);
              setShowRewardNotification(true);
            }
          } catch (error) {
            console.error('Error completing session:', error);
          }
        },
      });
    }
  }, [createTimer, getTimer, completeSession]);

  // Check for level ups
  useEffect(() => {
    if (gameState.level > 1 && gameState.recentRewards.length > 0) {
      const latestReward = gameState.recentRewards[0];
      // Only show if it's a new reward (within last 5 seconds)
      if (latestReward?.leveledUp && Date.now() - latestReward.timestamp < 5000) {
        setShowCelebration({
          type: 'level_up',
          message: `Level ${gameState.level} Reached!`,
          subMessage: `You've earned ${latestReward.amount} XP`,
        });
      }
    }
  }, [gameState.level, gameState.recentRewards]);

  // Check for new achievements
  useEffect(() => {
    if (gameState.recentAchievements.length > 0) {
      const latestAchievement = gameState.recentAchievements[0];
      // Only show if it's a new achievement (check unlockedAt timestamp)
      const achievementTime = new Date(latestAchievement.unlockedAt || 0).getTime();
      if (Date.now() - achievementTime < 5000) {
        setShowCelebration({
          type: 'achievement',
          message: 'Achievement Unlocked!',
          subMessage: latestAchievement.name || 'Congratulations!',
        });
      }
    }
  }, [gameState.recentAchievements]);

  const levelProgress = calculateLevelProgress(gameState.totalXP, gameState.level);
  const xpForNextLevel = Math.pow(gameState.level, 2) * 100;

  // Don't block rendering on loading - show UI with default values

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Daily Login Reward Check */}
      <DailyLoginReward />

      {showCelebration && (
        <CelebrationAnimation
          type={showCelebration.type}
          message={showCelebration.message}
          subMessage={showCelebration.subMessage}
          onComplete={() => setShowCelebration(null)}
        />
      )}

      {/* Reward Notification Popup */}
      {showRewardNotification && lastReward && (
        <RewardNotification
          rewards={lastReward}
          onClose={() => {
            setShowRewardNotification(false);
            setLastReward(null);
          }}
        />
      )}

      {/* User Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Level {gameState.level}
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', width: '100%', mb: 2 }}>
                  <Box
                    sx={{
                      width: '100%',
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: 'grey.200',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${levelProgress * 100}%` }}
                      transition={{ duration: 0.5 }}
                      style={{
                        height: '100%',
                        background: 'linear-gradient(90deg, #4CAF50 0%, #45a049 100%)',
                      }}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ position: 'absolute', right: 0, top: -25 }}>
                    {Math.round(levelProgress * 100)}%
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {gameState.totalXP} / {xpForNextLevel} XP
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Daily Streak
                </Typography>
                <Typography variant="h3" color="primary">
                  {gameState.dailyStreak}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Days in a row
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Total Sessions
                </Typography>
                <Typography variant="h3" color="secondary">
                  {gameState.totalSessionsCompleted}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Study sessions completed
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Progress Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label="Daily Progress" />
          <Tab label="Weekly Progress" />
          <Tab label="Monthly Progress" />
        </Tabs>
      </Paper>

      {activeTab === 0 && <ProgressTracker period="daily" />}
      {activeTab === 1 && <ProgressTracker period="weekly" />}
      {activeTab === 2 && <ProgressTracker period="monthly" />}

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {/* Timer */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <TimerDisplay timerId="study_timer" />
          </motion.div>
        </Grid>

        {/* Recent Rewards */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Recent Rewards
              </Typography>
              {gameState.recentRewards.length > 0 ? (
                <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
                  {gameState.recentRewards.slice(0, 5).map((reward, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          mb: 1,
                          borderRadius: 2,
                          bgcolor: 'grey.50',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Box>
                          <Typography variant="body1" fontWeight="bold">
                            {reward.amount} XP
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {reward.source}
                          </Typography>
                        </Box>
                        {reward.leveledUp && (
                          <Typography variant="caption" color="primary">
                            LEVEL UP!
                          </Typography>
                        )}
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No rewards yet. Start studying to earn XP!
                </Typography>
              )}
            </Paper>
          </motion.div>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              {gameState.recentActivities.length > 0 ? (
                <Box>
                  {gameState.recentActivities.slice(0, 5).map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        • {activity.description || activity.type}
                      </Typography>
                    </motion.div>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No recent activity
                </Typography>
              )}
            </Paper>
          </motion.div>
        </Grid>

        {/* Messages */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <UserMessages />
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
