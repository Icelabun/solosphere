import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  CircularProgress,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameState } from '../../contexts/GameStateContext';
import { calculateLevelProgress, calculateXPForNextLevel } from '../../utils/rewardCalculator';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CelebrationAnimation from '../animations/CelebrationAnimation';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
  borderRadius: theme.spacing(2),
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
  },
}));

const GoldText = styled(Typography)({
  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  fontWeight: 'bold',
});

const BlueText = styled(Typography)({
  color: '#1976d2',
  fontWeight: 'bold',
});

/**
 * Comprehensive Rewards Dashboard
 * Displays all reward information including points, levels, achievements, streaks, and bonuses
 */
const RewardsDashboard = () => {
  const { gameState, loading } = useGameState();
  const [activeTab, setActiveTab] = useState(0);
  const [showCelebration, setShowCelebration] = useState(null);

  useEffect(() => {
    // Check for level ups
    if (gameState.level > 1 && gameState.recentRewards.length > 0) {
      const latestReward = gameState.recentRewards[0];
      if (latestReward?.leveledUp && Date.now() - (latestReward.timestamp || 0) < 5000) {
        setShowCelebration({
          type: 'level_up',
          message: `Level ${gameState.level} Reached!`,
          subMessage: `You've earned ${latestReward.amount} XP`,
        });
        setTimeout(() => setShowCelebration(null), 4000);
      }
    }

    // Check for new achievements
    if (gameState.recentAchievements.length > 0) {
      const latestAchievement = gameState.recentAchievements[0];
      const achievementTime = new Date(latestAchievement.unlockedAt || 0).getTime();
      if (Date.now() - achievementTime < 5000) {
        setShowCelebration({
          type: 'achievement',
          message: 'Achievement Unlocked!',
          subMessage: latestAchievement.name || 'Congratulations!',
        });
        setTimeout(() => setShowCelebration(null), 4000);
      }
    }
  }, [gameState.level, gameState.recentRewards, gameState.recentAchievements]);

  const levelProgress = calculateLevelProgress(gameState.totalXP, gameState.level);
  const xpForNextLevel = calculateXPForNextLevel(gameState.level);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {showCelebration && (
        <CelebrationAnimation
          type={showCelebration.type}
          message={showCelebration.message}
          subMessage={showCelebration.subMessage}
          onComplete={() => setShowCelebration(null)}
        />
      )}

      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <GoldText variant="h3" gutterBottom>
          🏆 Rewards Dashboard
        </GoldText>
        <Typography variant="body1" color="text.secondary">
          Track your progress, achievements, and rewards
        </Typography>
      </Box>

      {/* Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Points */}
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#FFD700', mr: 2 }}>
                    <AccountBalanceWalletIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Total Points
                    </Typography>
                    <GoldText variant="h4">
                      {gameState.totalXP.toLocaleString()}
                    </GoldText>
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  XP earned
                </Typography>
              </CardContent>
            </StyledCard>
          </motion.div>
        </Grid>

        {/* Level */}
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#1976d2', mr: 2 }}>
                    <TrendingUpIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Level
                    </Typography>
                    <BlueText variant="h4">
                      {gameState.level}
                    </BlueText>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={levelProgress * 100}
                  sx={{ height: 8, borderRadius: 4, mb: 1 }}
                />
                <Typography variant="caption" color="text.secondary">
                  {gameState.totalXP} / {xpForNextLevel} XP to next level
                </Typography>
              </CardContent>
            </StyledCard>
          </motion.div>
        </Grid>

        {/* Streak */}
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#FF4500', mr: 2 }}>
                    <LocalFireDepartmentIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Daily Streak
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#FF4500', fontWeight: 'bold' }}>
                      {gameState.dailyStreak}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {gameState.dailyStreak > 0 ? `${gameState.dailyStreak * 5}% bonus active` : 'No active streak'}
                </Typography>
              </CardContent>
            </StyledCard>
          </motion.div>
        </Grid>

        {/* Achievements */}
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#9C27B0', mr: 2 }}>
                    <EmojiEventsIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Achievements
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#9C27B0', fontWeight: 'bold' }}>
                      {gameState.achievements?.length || 0}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  Unlocked
                </Typography>
              </CardContent>
            </StyledCard>
          </motion.div>
        </Grid>
      </Grid>

      {/* Detailed Sections */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="Level Progress" />
          <Tab label="Achievements" />
          <Tab label="Recent Rewards" />
          <Tab label="Statistics" />
        </Tabs>

        {/* Level Progress Tab */}
        {activeTab === 0 && (
          <CardContent>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Level {gameState.level} Progress
              </Typography>
              <Box sx={{ position: 'relative', mb: 2 }}>
                <LinearProgress
                  variant="determinate"
                  value={levelProgress * 100}
                  sx={{
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #4CAF50 0%, #45a049 100%)',
                    },
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    fontWeight: 'bold',
                  }}
                >
                  {Math.round(levelProgress * 100)}%
                </Box>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Current XP
                  </Typography>
                  <Typography variant="h6">{gameState.totalXP}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    XP to Next Level
                  </Typography>
                  <Typography variant="h6">{xpForNextLevel - gameState.totalXP}</Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Level Benefits */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Level Benefits
              </Typography>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      <StarIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary="Streak Bonus"
                    secondary={`+${Math.min(gameState.dailyStreak * 5, 100)}% XP bonus for ${gameState.dailyStreak} day streak`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'success.main' }}>
                      <TrendingUpIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary="Combo Multiplier"
                    secondary={`Higher levels unlock greater combo bonuses`}
                  />
                </ListItem>
              </List>
            </Box>
          </CardContent>
        )}

        {/* Achievements Tab */}
        {activeTab === 1 && (
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Your Achievements ({gameState.achievements?.length || 0})
            </Typography>
            {gameState.achievements && gameState.achievements.length > 0 ? (
              <Grid container spacing={2}>
                {gameState.achievements.map((achievement, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        sx={{
                          height: '100%',
                          bgcolor: achievement.tier === 'platinum' ? '#E5E4E2' :
                                   achievement.tier === 'gold' ? '#FFD700' :
                                   achievement.tier === 'silver' ? '#C0C0C0' : '#CD7F32',
                          color: 'white',
                        }}
                      >
                        <CardContent>
                          <Typography variant="h4" sx={{ mb: 1 }}>
                            {achievement.icon || '🏆'}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                            {achievement.name}
                          </Typography>
                          <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {achievement.description}
                          </Typography>
                          {achievement.unlockedAt && (
                            <Chip
                              label={`Unlocked ${new Date(achievement.unlockedAt).toLocaleDateString()}`}
                              size="small"
                              sx={{ mt: 2, bgcolor: 'rgba(255,255,255,0.3)' }}
                            />
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No achievements unlocked yet. Keep studying to unlock achievements!
              </Typography>
            )}
          </CardContent>
        )}

        {/* Recent Rewards Tab */}
        {activeTab === 2 && (
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Recent Rewards
            </Typography>
            {gameState.recentRewards && gameState.recentRewards.length > 0 ? (
              <List>
                <AnimatePresence>
                  {gameState.recentRewards.slice(0, 10).map((reward, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            <StarIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={`+${reward.amount} XP`}
                          secondary={reward.description || `Earned from ${reward.type || 'activity'}`}
                        />
                        <Chip
                          label={new Date(reward.timestamp).toLocaleTimeString()}
                          size="small"
                          variant="outlined"
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No recent rewards. Complete activities to earn rewards!
              </Typography>
            )}
          </CardContent>
        )}

        {/* Statistics Tab */}
        {activeTab === 3 && (
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Your Statistics
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Total Study Time
                    </Typography>
                    <Typography variant="h5">
                      {Math.floor(gameState.totalStudyTime / 3600)}h{' '}
                      {Math.floor((gameState.totalStudyTime % 3600) / 60)}m
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Quizzes Completed
                    </Typography>
                    <Typography variant="h5">{gameState.totalQuizzesCompleted}</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Average Accuracy
                    </Typography>
                    <Typography variant="h5">
                      {gameState.averageAccuracy.toFixed(1)}%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Highest Combo Streak
                    </Typography>
                    <Typography variant="h5">{gameState.highestComboStreak}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </CardContent>
        )}
      </Card>
    </Container>
  );
};

export default RewardsDashboard;

