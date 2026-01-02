import React from 'react';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';

export const AnimatedProgressBar = ({ value, color = 'primary', height = 8 }) => {
  return (
    <Box
      sx={{
        width: '100%',
        height,
        backgroundColor: 'grey.200',
        borderRadius: height / 2,
        overflow: 'hidden',
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          height: '100%',
          backgroundColor: `${color === 'primary' ? '#4CAF50' : color}`,
        }}
      />
    </Box>
  );
};

export const AnimatedCounter = ({ value, duration = 1, format = (v) => v }) => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        key={value}
      >
        {format(value)}
      </motion.span>
    </motion.span>
  );
};

export const FadeInUp = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};

export const ScaleIn = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 200 }}
    >
      {children}
    </motion.div>
  );
};

export default {
  AnimatedProgressBar,
  AnimatedCounter,
  FadeInUp,
  ScaleIn,
};

