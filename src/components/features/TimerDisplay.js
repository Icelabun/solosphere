import React, { useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  CircularProgress,
  Button,
  ButtonGroup,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import StopIcon from '@mui/icons-material/Stop';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { motion, AnimatePresence } from 'framer-motion';
import { useTimer } from '../../contexts/TimerContext';
import { useSound } from '../../contexts/SoundContext';

const TimerDisplay = ({ timerId, showControls = true, size = 'medium' }) => {
  const { getTimer, startTimer, pauseTimer, resumeTimer, resetTimer, formatTime, getProgress } = useTimer();
  const { playSound } = useSound();
  
  const timer = getTimer(timerId);

  if (!timer) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">No timer found</Typography>
      </Paper>
    );
  }

  const progress = getProgress(timerId);
  const isActive = timer.isActive && !timer.isPaused;
  const timeLeft = timer.timeLeft || 0;

  const handleStart = () => {
    if (timer.isPaused) {
      resumeTimer(timerId);
    } else {
      startTimer(timerId);
    }
  };

  const handlePause = () => {
    pauseTimer(timerId);
  };

  const handleReset = () => {
    resetTimer(timerId);
    playSound('timer_pause');
  };

  const sizeMap = {
    small: { circle: 80, fontSize: '1rem' },
    medium: { circle: 150, fontSize: '1.5rem' },
    large: { circle: 200, fontSize: '2rem' },
  };

  const currentSize = sizeMap[size] || sizeMap.medium;

  return (
    <Paper
      sx={{
        p: 3,
        textAlign: 'center',
        background: isActive
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          : 'background.default',
        color: isActive ? 'white' : 'text.primary',
        transition: 'all 0.3s ease',
      }}
    >
      <Box sx={{ position: 'relative', display: 'inline-flex', mb: 3 }}>
        <CircularProgress
          variant="determinate"
          value={progress}
          size={currentSize.circle}
          thickness={4}
          sx={{
            color: isActive ? 'rgba(255,255,255,0.3)' : 'primary.main',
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
          <AnimatePresence mode="wait">
            <motion.div
              key={timeLeft}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: currentSize.fontSize,
                  fontWeight: 'bold',
                  fontFamily: 'monospace',
                }}
              >
                {formatTime(timeLeft)}
              </Typography>
            </motion.div>
          </AnimatePresence>
          {timer.type && (
            <Typography variant="caption" sx={{ mt: 1, opacity: 0.8 }}>
              {timer.type}
            </Typography>
          )}
        </Box>
      </Box>

      {showControls && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
          {!isActive && !timer.isPaused && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<PlayArrowIcon />}
              onClick={handleStart}
              size="large"
            >
              Start
            </Button>
          )}

          {isActive && (
            <Button
              variant="contained"
              color="secondary"
              startIcon={<PauseIcon />}
              onClick={handlePause}
              size="large"
            >
              Pause
            </Button>
          )}

          {timer.isPaused && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<PlayArrowIcon />}
              onClick={handleStart}
              size="large"
            >
              Resume
            </Button>
          )}

          {(isActive || timer.isPaused) && (
            <Button
              variant="outlined"
              color={isActive ? 'inherit' : 'primary'}
              startIcon={<RestartAltIcon />}
              onClick={handleReset}
              size="large"
              sx={{
                borderColor: isActive ? 'rgba(255,255,255,0.5)' : undefined,
                color: isActive ? 'white' : undefined,
              }}
            >
              Reset
            </Button>
          )}
        </Box>
      )}

      {/* Progress Bar */}
      <Box sx={{ mt: 2 }}>
        <Box
          sx={{
            width: '100%',
            height: 4,
            backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'grey.300',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            style={{
              height: '100%',
              backgroundColor: isActive ? 'white' : 'primary.main',
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default TimerDisplay;

