import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Typography, Paper } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const CelebrationAnimation = ({ 
  type = 'achievement', 
  message, 
  subMessage,
  onComplete,
  duration = 3000 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) {
        setTimeout(onComplete, 500);
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  const icons = {
    achievement: <EmojiEventsIcon sx={{ fontSize: 60 }} />,
    level_up: <TrendingUpIcon sx={{ fontSize: 60 }} />,
    reward: <StarIcon sx={{ fontSize: 60 }} />,
  };

  const colors = {
    achievement: ['#FFD700', '#FFA500'],
    level_up: ['#667eea', '#764ba2'],
    reward: ['#4CAF50', '#45a049'],
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15,
            }}
          >
            <Paper
              sx={{
                p: 4,
                textAlign: 'center',
                background: `linear-gradient(135deg, ${colors[type]?.[0] || '#667eea'} 0%, ${colors[type]?.[1] || '#764ba2'} 100%)`,
                color: 'white',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, -10, 10, -10, 10, 0],
                  scale: [1, 1.1, 1, 1.1, 1],
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: 3,
                }}
              >
                {icons[type] || icons.achievement}
              </motion.div>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Typography variant="h4" sx={{ mt: 2, fontWeight: 'bold' }}>
                  {message || 'Congratulations!'}
                </Typography>
                {subMessage && (
                  <Typography variant="body1" sx={{ mt: 1, opacity: 0.9 }}>
                    {subMessage}
                  </Typography>
                )}
              </motion.div>

              {/* Confetti effect */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: 10,
                    height: 10,
                    backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i % 5],
                    borderRadius: '50%',
                  }}
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  animate={{
                    x: (Math.random() - 0.5) * 400,
                    y: (Math.random() - 0.5) * 400,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </Paper>
          </motion.div>
        </Box>
      )}
    </AnimatePresence>
  );
};

export default CelebrationAnimation;

