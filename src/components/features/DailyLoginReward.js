import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Avatar,
  LinearProgress,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../../contexts/SoundContext';
import { useGameState } from '../../contexts/GameStateContext';
import axiosInstance from '../../utils/axiosInstance';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

/**
 * Daily Login Reward Component
 * Checks and awards daily login bonuses automatically
 */
const DailyLoginReward = () => {
  const { playSound } = useSound();
  const { gameState, addXP } = useGameState();
  const [showDialog, setShowDialog] = useState(false);
  const [rewardData, setRewardData] = useState(null);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    checkDailyLogin();
  }, []);

  const checkDailyLogin = async () => {
    try {
      const response = await axiosInstance.post('/api/rewards/daily-login');
      
      if (!response.data.alreadyClaimed && response.data.xpEarned > 0) {
        setRewardData({
          xpEarned: response.data.xpEarned,
          streak: response.data.streak,
          message: response.data.streak > 1 
            ? `Amazing! ${response.data.streak} day streak!`
            : 'Welcome back!',
        });
        setShowDialog(true);
        playSound('reward_earned');
        
        // Update game state
        addXP(response.data.xpEarned, 'daily_login');
      }
    } catch (error) {
      console.error('Error checking daily login:', error);
      // Fail silently - don't show error to user
    }
  };

  const handleClose = () => {
    setShowDialog(false);
    setRewardData(null);
  };

  return (
    <AnimatePresence>
      {showDialog && rewardData && (
        <Dialog
          open={showDialog}
          onClose={handleClose}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
            },
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 0.6, repeat: 2 }}
                >
                  <Avatar sx={{ width: 80, height: 80, bgcolor: 'rgba(255,255,255,0.2)' }}>
                    <EmojiEventsIcon sx={{ fontSize: 50 }} />
                  </Avatar>
                </motion.div>
              </Box>
              <Typography variant="h4" align="center" sx={{ fontWeight: 'bold' }}>
                {rewardData.message}
              </Typography>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
                  +{rewardData.xpEarned} XP
                </Typography>
                
                {rewardData.streak > 1 && (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
                    <LocalFireDepartmentIcon sx={{ fontSize: 30, color: '#FF4500' }} />
                    <Typography variant="h5">
                      {rewardData.streak} Day Streak!
                    </Typography>
                  </Box>
                )}

                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Keep up the great work! Your streak bonus increases each day.
                </Typography>
              </Box>

              {/* Streak progress */}
              {rewardData.streak > 0 && (
                <Box>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min((rewardData.streak / 30) * 100, 100)}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: '#FF4500',
                      },
                    }}
                  />
                  <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                    {30 - rewardData.streak} days until next milestone
                  </Typography>
                </Box>
              )}
            </DialogContent>
            <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
              <Button
                onClick={handleClose}
                variant="contained"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                }}
              >
                Awesome!
              </Button>
            </DialogActions>
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

export default DailyLoginReward;

