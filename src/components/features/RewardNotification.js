import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { formatRewardBreakdown } from '../../utils/rewardCalculator';

const RewardNotification = ({ rewards, onClose, duration = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) {
        setTimeout(onClose, 500);
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!rewards || !rewards.totalXP) {
    return null;
  }

  const breakdown = formatRewardBreakdown(rewards);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{
            position: 'fixed',
            top: 80,
            right: typeof window !== 'undefined' && window.innerWidth < 600 ? 8 : 20,
            left: typeof window !== 'undefined' && window.innerWidth < 600 ? 8 : 'auto',
            zIndex: 9999,
            maxWidth: typeof window !== 'undefined' && window.innerWidth < 600 ? 'calc(100vw - 16px)' : 400,
          }}
        >
          <Paper
            elevation={10}
            sx={{
              p: 3,
              background: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, #132F4C 0%, #4CAAFF 100%)'
                  : 'linear-gradient(135deg, #4CAAFF 0%, #1565c0 100%)',
              color: 'white',
              position: 'relative',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            <IconButton
              onClick={() => {
                setIsVisible(false);
                if (onClose) setTimeout(onClose, 500);
              }}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
              }}
              size="small"
            >
              <CloseIcon />
            </IconButton>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <motion.div
                animate={{ 
                  rotate: [0, -10, 10, -10, 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.6, repeat: 2 }}
              >
                <EmojiEventsIcon sx={{ fontSize: 40, mr: 2 }} />
              </motion.div>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  +{rewards.totalXP} XP Earned!
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Great job completing your session!
                </Typography>
              </Box>
            </Box>

            {rewards.coins > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <StarIcon sx={{ mr: 1 }} />
                <Typography variant="h6">+{rewards.coins} Coins</Typography>
              </Box>
            )}

            {breakdown.length > 1 && (
              <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                <Typography variant="caption" sx={{ opacity: 0.8, mb: 1, display: 'block' }}>
                  Bonus Breakdown:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {breakdown.slice(1, 5).map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Chip
                        label={`${item.label}: +${item.value}`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          fontSize: '0.7rem',
                          height: 24,
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>
              </Box>
            )}
          </Paper>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RewardNotification;

