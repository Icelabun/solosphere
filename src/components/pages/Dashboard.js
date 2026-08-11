import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  Button,
  Stack,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageContainer from '../ui/PageContainer';
import PageHeader from '../ui/PageHeader';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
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
import {
  PlayArrow,
  AutoAwesome,
  BarChart,
  LocalLibrary,
  EmojiEvents as EmojiEventsIcon,
  Bolt,
} from '@mui/icons-material';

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
    <PageContainer>
      <PageHeader title="Dashboard" subtitle="Overview of your progress, streaks, and rewards" />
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
        <Grid item xs={12} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}>
              <Typography variant="overline" color="text.secondary" gutterBottom>
                Level
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800 }}>
                {gameState.level}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {gameState.totalXP} XP total
              </Typography>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}>
              <Typography variant="overline" color="text.secondary" gutterBottom>
                Streak
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main' }}>
                {gameState.dailyStreak}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Days in a row
              </Typography>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}>
              <Typography variant="overline" color="text.secondary" gutterBottom>
                Sessions
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'secondary.main' }}>
                {gameState.totalSessionsCompleted}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Completed sessions
              </Typography>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}>
              <Typography variant="overline" color="text.secondary" gutterBottom>
                Accuracy
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800 }}> {Math.round(gameState.averageAccuracy)}%</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Average quiz accuracy
              </Typography>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>

      {/* Progress Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)} variant="scrollable" scrollButtons="auto">
          <Tab label="Daily Progress" />
          <Tab label="Weekly Progress" />
          <Tab label="Monthly Progress" />
        </Tabs>
      </Paper>

      {activeTab === 0 && <ProgressTracker period="daily" />}
      {activeTab === 1 && <ProgressTracker period="weekly" />}
      {activeTab === 2 && <ProgressTracker period="monthly" />}

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <TimerDisplay timerId="study_timer" />
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Typography variant="h6" gutterBottom>
                Recent Rewards
              </Typography>
              {gameState.recentRewards.length > 0 ? (
                <Box sx={{ maxHeight: 280, overflowY: 'auto', pr: 1 }}>
                  {gameState.recentRewards.slice(0, 5).map((reward, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}>
                      <Box sx={{ p: 2, mb: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.08)' }}>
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

        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              {gameState.recentActivities.length > 0 ? (
                <Box sx={{ display: 'grid', gap: 1 }}>
                  {gameState.recentActivities.slice(0, 5).map((activity, index) => (
                    <motion.div key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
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

        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Stack spacing={2}>
                <Button component={RouterLink} to="/dungeon" variant="contained" startIcon={<PlayArrow />} sx={{ justifyContent: 'flex-start', textTransform: 'none' }}>
                  Launch Study Dungeon
                </Button>
                <Button component={RouterLink} to="/leaderboard" variant="outlined" startIcon={<EmojiEventsIcon />} sx={{ justifyContent: 'flex-start', textTransform: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.16)' }}>
                  View Leaderboard
                </Button>
                <Button variant="outlined" startIcon={<Bolt />} sx={{ justifyContent: 'flex-start', textTransform: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.16)' }}>
                  Boost XP
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Typography variant="h6" gutterBottom>
                Your Progress Pulse
              </Typography>
              <Box sx={{ display: 'grid', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">XP per hour</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>+142</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">Active study days</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>19</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">New achievements</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>3</Typography>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default Dashboard;
