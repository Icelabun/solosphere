import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  List,
  ListItem,
  ListItemText,
  Avatar,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { formatRewardBreakdown } from '../../utils/rewardCalculator';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const RewardDisplay = ({ rewards, showBreakdown = true, animated = true }) => {
  if (!rewards || !rewards.totalXP) {
    return null;
  }

  const breakdown = formatRewardBreakdown(rewards);

  return (
    <motion.div
      initial={animated ? { scale: 0.8, opacity: 0 } : {}}
      animate={animated ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: 0.3 }}
    >
      <Paper
        sx={{
          p: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
            <EmojiEventsIcon />
          </Avatar>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
              {rewards.totalXP} XP
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Rewards Earned
            </Typography>
          </Box>
        </Box>

        {rewards.coins > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <StarIcon sx={{ mr: 1 }} />
            <Typography variant="h6">{rewards.coins} Coins</Typography>
          </Box>
        )}

        {showBreakdown && breakdown.length > 0 && (
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            <Typography variant="subtitle2" sx={{ mb: 1, opacity: 0.9 }}>
              Breakdown:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <AnimatePresence>
                {breakdown.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Chip
                      label={`${item.label}: ${item.value}`}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </Box>
          </Box>
        )}
      </Paper>
    </motion.div>
  );
};

export default RewardDisplay;

