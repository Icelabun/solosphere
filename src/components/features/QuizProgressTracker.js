import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useGameState } from '../../contexts/GameStateContext';

/**
 * QuizProgressTracker Component
 * Real-time circular progress indicator for quiz completion
 */
const QuizProgressTracker = ({ current, total, size = 120 }) => {
  const { gameState } = useGameState();
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={percentage}
        size={size}
        thickness={6}
        sx={{
          color: 'primary.main',
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          },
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
          flexDirection: 'column',
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          key={current}
        >
          <Typography
            variant="h4"
            component="div"
            sx={{
              fontWeight: 'bold',
              color: 'primary.main',
            }}
          >
            {current}/{total}
          </Typography>
        </motion.div>
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            mt: 0.5,
          }}
        >
          {percentage}%
        </Typography>
      </Box>
    </Box>
  );
};

export default QuizProgressTracker;

