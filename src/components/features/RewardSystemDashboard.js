import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { useStats } from '../../contexts/StatsContext';
import axiosInstance from '../../utils/axiosInstance';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const GlowingText = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  textShadow: '0 0 10px rgba(76, 170, 255, 0.5)',
}));

const StatCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(45deg, #132F4C 30%, #173d5d 90%)',
  border: '1px solid rgba(76, 170, 255, 0.3)',
  height: '100%'
}));

const RewardSystemDashboard = () => {
  const { stats } = useStats();
  const [achievements, setAchievements] = useState([]);
  const [sessionStats, setSessionStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load achievements
      const achievementsRes = await axiosInstance.get('/achievements/user');
      setAchievements(achievementsRes.data.achievements || []);

      // Load session stats
      const statsRes = await axiosInstance.get('/session/stats');
      setSessionStats(statsRes.data.stats);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLevelProgress = () => {
    const currentLevelXP = (stats.level - 1) ** 2 * 100;
    const nextLevelXP = stats.level ** 2 * 100;
    const progressXP = stats.exp - currentLevelXP;
    const requiredXP = nextLevelXP - currentLevelXP;
    return (progressXP / requiredXP) * 100;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <GlowingText variant="h4" gutterBottom>
          Reward Dashboard
        </GlowingText>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Track your progress, achievements, and stats
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Level & XP Card */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StatCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <StarIcon />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">Level {stats.level}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stats.rank}
                    </Typography>
                  </Box>
                  <Chip
                    label={`${stats.exp} XP`}
                    color="primary"
                    variant="outlined"
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={getLevelProgress()}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: 'rgba(76, 170, 255, 0.2)',
                  }}
                />
                <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                  {Math.round(getLevelProgress())}% to Level {stats.level + 1}
                </Typography>
              </CardContent>
            </StatCard>
          </motion.div>
        </Grid>

        {/* Daily Streak Card */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <StatCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
                    <LocalFireDepartmentIcon />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">Daily Streak</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Keep it going!
                    </Typography>
                  </Box>
                  <Typography variant="h4" color="warning.main">
                    {sessionStats?.dailyStreak || 0}
                  </Typography>
                </Box>
                <Typography variant="body2">
                  Study sessions completed: {sessionStats?.totalSessions || 0}
                </Typography>
                <Typography variant="body2">
                  Success rate: {sessionStats?.totalSessions > 0
                    ? Math.round((sessionStats.successfulSessions / sessionStats.totalSessions) * 100)
                    : 0}%
                </Typography>
              </CardContent>
            </StatCard>
          </motion.div>
        </Grid>

        {/* Attributes Card */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <StatCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                    <TrendingUpIcon />
                  </Avatar>
                  <Typography variant="h6">Attributes</Typography>
                </Box>
                {Object.entries(stats.attributes || {}).map(([key, value]) => (
                  <Box key={key} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                        {key}
                      </Typography>
                      <Typography variant="body2" color="primary">
                        {value}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={(value / 100) * 100}
                      sx={{ height: 6, borderRadius: 3 }}
                    />
                  </Box>
                ))}
              </CardContent>
            </StatCard>
          </motion.div>
        </Grid>

        {/* Achievements Card */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <StatCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                    <EmojiEventsIcon />
                  </Avatar>
                  <Typography variant="h6">Achievements</Typography>
                  <Chip
                    label={achievements.length}
                    size="small"
                    color="secondary"
                    sx={{ ml: 'auto' }}
                  />
                </Box>
                <Divider sx={{ mb: 2 }} />
                {loading ? (
                  <Typography variant="body2" color="text.secondary">
                    Loading achievements...
                  </Typography>
                ) : achievements.length > 0 ? (
                  <List sx={{ maxHeight: 200, overflow: 'auto' }}>
                    {achievements.slice(0, 5).map((achievement, index) => (
                      <ListItem key={index} disablePadding sx={{ mb: 1 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'rgba(76, 170, 255, 0.2)' }}>
                            {achievement.achievementId?.icon || '🏆'}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={achievement.achievementId?.name || 'Achievement'}
                          secondary={new Date(achievement.unlockedAt).toLocaleDateString()}
                          primaryTypographyProps={{ variant: 'body2' }}
                          secondaryTypographyProps={{ variant: 'caption' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No achievements yet. Keep studying to unlock them!
                  </Typography>
                )}
              </CardContent>
            </StatCard>
          </motion.div>
        </Grid>

        {/* Skills Card */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <StatCard>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Active Skills
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  {(stats.skills || []).map((skill, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
                        <CardContent>
                          <Typography variant="subtitle2" gutterBottom>
                            {skill.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" display="block">
                            {skill.description}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                            <Chip label={`Lv. ${skill.level}`} size="small" color="primary" />
                            <Typography variant="caption" color="text.secondary">
                              CD: {skill.cooldown}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </StatCard>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RewardSystemDashboard;

