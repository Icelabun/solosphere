import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Typography } from '@mui/material';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

/**
 * ComboPopup Component
 * Displays animated combo streak notifications
 */
const ComboPopup = ({ comboStreak, onComplete }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (comboStreak > 1) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onComplete) setTimeout(onComplete, 500);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [comboStreak, onComplete]);

  if (comboStreak <= 1) return null;

  const getComboMessage = (streak) => {
    if (streak >= 10) return { text: 'INFERNO!', color: '#FF4500' };
    if (streak >= 7) return { text: 'ON FIRE!', color: '#FF6B35' };
    if (streak >= 5) return { text: 'STREAKING!', color: '#FF8C00' };
    if (streak >= 3) return { text: 'COMBO!', color: '#FFA500' };
    return { text: 'NICE!', color: '#FFD700' };
  };

  const message = getComboMessage(comboStreak);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0, y: -50 }}
          animate={{ 
            scale: [0, 1.2, 1],
            opacity: [0, 1, 1],
            y: [50, 0, 0],
            rotate: [0, 5, -5, 0]
          }}
          exit={{ scale: 0, opacity: 0, y: -50 }}
          transition={{ 
            duration: 0.6,
            type: 'spring',
            stiffness: 300,
            damping: 20
          }}
          style={{
            position: 'fixed',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(0, 0, 0, 0.8)',
              borderRadius: 4,
              p: 3,
              boxShadow: `0 0 30px ${message.color}`,
              border: `2px solid ${message.color}`,
            }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 0.8,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              <LocalFireDepartmentIcon 
                sx={{ 
                  fontSize: 60, 
                  color: message.color,
                  filter: `drop-shadow(0 0 10px ${message.color})`
                }} 
              />
            </motion.div>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 'bold',
                color: message.color,
                textShadow: `0 0 20px ${message.color}`,
                mt: 1,
                fontFamily: 'monospace',
              }}
            >
              {message.text}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 'bold',
                color: 'white',
                mt: 1,
              }}
            >
              {comboStreak}x COMBO!
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255,255,255,0.8)',
                mt: 1,
              }}
            >
              +{Math.floor(comboStreak * 5)}% Bonus XP
            </Typography>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ComboPopup;

