import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Button,
  Stack,
  Chip,
  CircularProgress,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageContainer from '../ui/PageContainer';
import { motion } from 'framer-motion';
import { useGameState } from '../../contexts/GameStateContext';
import { useTimer } from '../../contexts/TimerContext';
import { useGameIntegration } from '../../hooks/useGameIntegration';
import ProgressTracker from '../features/ProgressTracker';
import TimerDisplay from '../features/TimerDisplay';
import RewardNotification from '../features/RewardNotification';
import CelebrationAnimation from '../animations/CelebrationAnimation';
import DailyLoginReward from '../features/DailyLoginReward';
import { calculateLevelProgress } from '../../utils/rewardCalculator';
import {
  PlayArrow,
  EmojiEvents as EmojiEventsIcon,
  Bolt,
  LocalFireDepartment,
  Star,
  School,
  CheckCircle,
  Lock,
  RocketLaunch,
  AutoAwesome,
} from '@mui/icons-material';

const unitSections = [
  {
    title: 'Unit 1: React Fundamentals',
    status: 'completed',
    steps: [
      { label: 'JSX & Components', status: 'done' },
      { label: 'State & Props', status: 'done' },
      { label: 'Practice Quiz', status: 'current' },
    ],
  },
  {
    title: 'Unit 2: Express API Design',
    status: 'active',
    steps: [
      { label: 'Routes & Controllers', status: 'done' },
      { label: 'Auth Middleware', status: 'current' },
      { label: 'Deployment Prep', status: 'locked' },
    ],
  },
  {
    title: 'Boss Dungeon Battle',
    status: 'locked',
    steps: [
      { label: 'Challenge Brief', status: 'locked' },
      { label: 'Dungeon Run', status: 'locked' },
      { label: 'Final Score', status: 'locked' },
    ],
  },
];

const masteryGoals = [
  'Complete 1 quiz',
  'Earn 100 XP',
  'Clear 1 dungeon node',
];

const Dashboard = () => {
  const { gameState } = useGameState();
  const { createTimer, getTimer } = useTimer();
  const [showCelebration, setShowCelebration] = useState(null);
  const [lastReward, setLastReward] = useState(null);
  const [showRewardNotification, setShowRewardNotification] = useState(false);

  const { completeSession } = useGameIntegration();

  useEffect(() => {
    const studyTimer = getTimer('study_timer');
    if (!studyTimer) {
      createTimer('study_timer', 25 * 60, {
        type: 'Study Session',
        onComplete: async (timer) => {
          const duration = timer.duration;
          try {
            const rewards = await completeSession({ duration, activityType: 'study_session' });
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

  useEffect(() => {
    if (gameState.level > 1 && gameState.recentRewards.length > 0) {
      const latestReward = gameState.recentRewards[0];
      if (latestReward?.leveledUp && Date.now() - latestReward.timestamp < 5000) {
        setShowCelebration({
          type: 'level_up',
          message: `Level ${gameState.level} Reached!`,
          subMessage: `You've earned ${latestReward.amount} XP`,
        });
      }
    }
  }, [gameState.level, gameState.recentRewards]);

  useEffect(() => {
    if (gameState.recentAchievements.length > 0) {
      const latestAchievement = gameState.recentAchievements[0];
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
  const masteryPercent = Math.min(100, Math.round(levelProgress * 100));

  const getStatusColor = (status) => {
    if (status === 'done') return '#14BF96';
    if (status === 'current') return '#FFB800';
    return '#94A3B8';
  };

  return (
    <PageContainer>
      <DailyLoginReward />

      {showCelebration && (
        <CelebrationAnimation
          type={showCelebration.type}
          message={showCelebration.message}
          subMessage={showCelebration.subMessage}
          onComplete={() => setShowCelebration(null)}
        />
      )}

      {showRewardNotification && lastReward && (
        <RewardNotification
          rewards={lastReward}
          onClose={() => {
            setShowRewardNotification(false);
            setLastReward(null);
          }}
        />
      )}

      <Paper
        sx={{
          p: { xs: 2.5, md: 4 },
          mb: 3,
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(20,191,150,0.08), rgba(24,101,242,0.08))',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-soft)',
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
              <Chip label="Active Subject" color="primary" size="small" sx={{ fontWeight: 700 }} />
              <Typography variant="overline" sx={{ color: 'var(--text-secondary)', letterSpacing: 1.5 }}>
                FULL-STACK WEB DEVELOPMENT
              </Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
              Welcome back, Nebiyu! Ready to pick up where you left off?
            </Typography>
            <Typography variant="body1" sx={{ color: 'var(--text-secondary)', maxWidth: 560 }}>
              You’re 76% through your current path. Resume your latest lesson and keep the streak alive.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
              }}
            >
              <Typography variant="caption" sx={{ color: 'var(--text-secondary)' }}>
                Current lesson
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 800, my: 0.75 }}>
                React Hooks & Effects
              </Typography>
              <Button
                component={RouterLink}
                to="/study-dungeon"
                variant="contained"
                fullWidth
                startIcon={<RocketLaunch />}
                sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
              >
                Resume Learning
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2.5, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: 2, background: 'rgba(255,184,0,0.12)', display: 'grid', placeItems: 'center', color: '#FFB800' }}>
                <LocalFireDepartment fontSize="small" />
              </Box>
              <Typography variant="caption" sx={{ color: 'var(--text-secondary)', fontWeight: 700 }}>Streak</Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>{gameState?.dailyStreak ?? 5}</Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>days active</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2.5, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: 2, background: 'rgba(20,191,150,0.12)', display: 'grid', placeItems: 'center', color: '#14BF96' }}>
                <Star fontSize="small" />
              </Box>
              <Typography variant="caption" sx={{ color: 'var(--text-secondary)', fontWeight: 700 }}>XP</Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>{gameState?.totalXP ?? 1250}</Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>energy points</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2.5, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: 2, background: 'rgba(24,101,242,0.12)', display: 'grid', placeItems: 'center', color: '#1865F2' }}>
                <School fontSize="small" />
              </Box>
              <Typography variant="caption" sx={{ color: 'var(--text-secondary)', fontWeight: 700 }}>Level</Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>{gameState?.level ?? 8}</Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>current mastery level</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2.5, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: 2, background: 'rgba(34,197,94,0.12)', display: 'grid', placeItems: 'center', color: '#22C55E' }}>
                <CheckCircle fontSize="small" />
              </Box>
              <Typography variant="caption" sx={{ color: 'var(--text-secondary)', fontWeight: 700 }}>Badge</Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>{masteryPercent}%</Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>current badge progress</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box>
                <Typography variant="overline" sx={{ color: 'var(--text-secondary)', letterSpacing: 1.4 }}>
                  LEARNING PATH
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  Course Progress
                </Typography>
              </Box>
              <Chip label={`${masteryPercent}% overall mastery`} color="primary" sx={{ fontWeight: 700 }} />
            </Box>

            <Stack spacing={3}>
              {unitSections.map((section, sectionIndex) => (
                <Box key={section.title} sx={{ borderRadius: 3, p: 2.25, background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{section.title}</Typography>
                    <Chip
                      label={section.status === 'locked' ? 'Locked' : section.status === 'active' ? 'In Progress' : 'Completed'}
                      size="small"
                      color={section.status === 'locked' ? 'default' : section.status === 'active' ? 'warning' : 'success'}
                      sx={{ fontWeight: 700 }}
                    />
                  </Box>

                  <Box sx={{ display: 'grid', gap: 1.5 }}>
                    {section.steps.map((step, index) => {
                      const isDone = step.status === 'done';
                      const isCurrent = step.status === 'current';
                      const isLocked = step.status === 'locked';

                      return (
                        <Box key={step.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box
                            sx={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              border: `2px solid ${getStatusColor(step.status)}`,
                              background: isDone ? getStatusColor(step.status) : isCurrent ? 'rgba(255,184,0,0.18)' : isLocked ? 'rgba(148,163,184,0.2)' : 'transparent',
                              display: 'grid',
                              placeItems: 'center',
                              color: '#fff',
                              flexShrink: 0,
                            }}
                          >
                            {isDone ? <CheckCircle sx={{ fontSize: 12 }} /> : isLocked ? <Lock sx={{ fontSize: 10 }} /> : null}
                          </Box>
                          {index < section.steps.length - 1 && (
                            <Box sx={{ width: 2, height: 16, background: 'var(--border-color)', ml: 0.6, mr: 0.2 }} />
                          )}
                          <Typography variant="body2" sx={{ fontWeight: isCurrent ? 800 : 600, color: isLocked ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                            {step.label}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Mastery Summary</Typography>
                <AutoAwesome color="primary" />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 1 }}>
                <Box sx={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
                  <CircularProgress
                    variant="determinate"
                    value={masteryPercent}
                    size={120}
                    thickness={7}
                    sx={{ color: '#14BF96' }}
                  />
                  <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 900 }}>{masteryPercent}%</Typography>
                  </Box>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                Overall course completion
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Daily Goals</Typography>
              <List disablePadding>
                {masteryGoals.map((goal) => (
                  <ListItem key={goal} disablePadding sx={{ py: 0.6 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Checkbox edge="start" checked={goal !== 'Clear 1 dungeon node'} sx={{ color: '#14BF96', '&.Mui-checked': { color: '#14BF96' } }} />
                    </ListItemIcon>
                    <ListItemText primary={goal} sx={{ '& .MuiListItemText-primary': { color: 'var(--text-primary)' } }} />
                  </ListItem>
                ))}
              </List>
            </Paper>

            <Paper sx={{ p: 3, borderRadius: 3, background: 'linear-gradient(135deg, rgba(20,191,150,0.12), rgba(24,101,242,0.08))', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Study Dungeon Challenge</Typography>
                <Bolt color="warning" />
              </Box>
              <Typography variant="body2" sx={{ color: 'var(--text-secondary)', mb: 2 }}>
                Clear your next dungeon node and earn a bonus reward streak.
              </Typography>
              <Button component={RouterLink} to="/dungeon" variant="contained" fullWidth startIcon={<PlayArrow />} sx={{ textTransform: 'none', fontWeight: 700 }}>
                Enter Dungeon
              </Button>
            </Paper>
          </Stack>
        </Grid>
      </Grid>

      <Paper sx={{ mt: 3, p: 3, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Progress Snapshot</Typography>
        <ProgressTracker period="daily" />
      </Paper>

      <Box sx={{ mt: 3 }}>
        <TimerDisplay timerId="study_timer" />
      </Box>

      <Box sx={{ mt: 3 }}>
        <Button component={RouterLink} to="/leaderboard" variant="outlined" startIcon={<EmojiEventsIcon />} sx={{ textTransform: 'none', fontWeight: 700 }}>
          View Leaderboard
        </Button>
      </Box>
    </PageContainer>
  );
};

export default Dashboard;
