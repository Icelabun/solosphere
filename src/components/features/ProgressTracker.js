import React from 'react';
import {
  Box,
  Paper,
  Typography,
  LinearProgress,
  CircularProgress,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useGameState } from '../../contexts/GameStateContext';

const ProgressTracker = ({ period = 'daily' }) => {
  const { gameState } = useGameState();
  const progressData = gameState.progressData[period] || {
    timeSpent: 0,
    goalsCompleted: 0,
    xpEarned: 0,
    sessionsCompleted: 0,
  };

  const goals = {
    daily: {
      timeSpent: 60 * 60, // 1 hour in seconds
      goalsCompleted: 3,
      xpEarned: 500,
      sessionsCompleted: 2,
    },
    weekly: {
      timeSpent: 5 * 60 * 60, // 5 hours
      goalsCompleted: 15,
      xpEarned: 3000,
      sessionsCompleted: 10,
    },
    monthly: {
      timeSpent: 20 * 60 * 60, // 20 hours
      goalsCompleted: 60,
      xpEarned: 12000,
      sessionsCompleted: 40,
    },
  };

  const periodGoals = goals[period];

  const calculatePercentage = (current, goal) => {
    if (goal === 0) return 0;
    return Math.min((current / goal) * 100, 100);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const progressItems = [
    {
      label: 'Time Spent',
      current: progressData.timeSpent,
      goal: periodGoals.timeSpent,
      format: formatTime,
      color: '#4CAF50',
      icon: '⏱️',
    },
    {
      label: 'Goals Completed',
      current: progressData.goalsCompleted,
      goal: periodGoals.goalsCompleted,
      format: (val) => `${Math.floor(val)}`,
      color: '#2196F3',
      icon: '✅',
    },
    {
      label: 'XP Earned',
      current: progressData.xpEarned,
      goal: periodGoals.xpEarned,
      format: (val) => `${Math.floor(val)}`,
      color: '#FF9800',
      icon: '⭐',
    },
    {
      label: 'Sessions',
      current: progressData.sessionsCompleted,
      goal: periodGoals.sessionsCompleted,
      format: (val) => `${Math.floor(val)}`,
      color: '#9C27B0',
      icon: '📚',
    },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ textTransform: 'capitalize', mb: 3 }}>
        {period} Progress
      </Typography>
      
      <Grid container spacing={3}>
        {progressItems.map((item, index) => {
          const percentage = calculatePercentage(item.current, item.goal);
          
          return (
            <Grid item xs={12} sm={6} md={3} key={item.label}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h4" sx={{ mr: 1 }}>
                        {item.icon}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        {item.label}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="h5" sx={{ color: item.color, mb: 1 }}>
                        {item.format(item.current)} / {item.format(item.goal)}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: 'grey.200',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: item.color,
                          },
                        }}
                      />
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary">
                      {percentage.toFixed(1)}% Complete
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      {/* Overall Progress Circle */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            <CircularProgress
              variant="determinate"
              value={Math.min(
                (progressItems.reduce((sum, item) => 
                  sum + calculatePercentage(item.current, item.goal), 0
                ) / progressItems.length),
                100
              )}
              size={120}
              thickness={4}
              sx={{
                color: 'primary.main',
              }}
            />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h6" component="div" color="text.secondary">
                {Math.round(
                  progressItems.reduce((sum, item) => 
                    sum + calculatePercentage(item.current, item.goal), 0
                  ) / progressItems.length
                )}%
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Paper>
  );
};

export default ProgressTracker;

