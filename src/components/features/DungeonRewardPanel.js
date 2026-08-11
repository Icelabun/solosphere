import React from 'react';
import { Box, Typography, Button, Paper, Grid } from '@mui/material';
import { motion } from 'framer-motion';

const DungeonRewardPanel = ({ open, reward, onClaim, onNext }) => {
  if (!open) return null;

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.35 }}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 1400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(5, 12, 26, 0.88)',
        px: 2,
      }}
    >
      <Paper sx={{ width: '100%', maxWidth: 680, p: 4, borderRadius: 3, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(8,18,38,0.98)' }}>
        <Typography variant="h5" sx={{ fontWeight: 900, mb: 2 }}>Floor Complete</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>You conquered the floor and claimed these rewards.</Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)' }}>
              <Typography variant="caption" color="text.secondary">Base XP</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>+{reward.baseXP}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)' }}>
              <Typography variant="caption" color="text.secondary">Combo Bonus</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>+{reward.comboBonus}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)' }}>
              <Typography variant="caption" color="text.secondary">Coins</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>+{reward.coins}</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)' }}>
              <Typography variant="caption" color="text.secondary">Loot</Typography>
              <Typography variant="body1" sx={{ mt: 1, fontWeight: 700 }}>+{reward.keys} Dungeon Keys</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)' }}>
              <Typography variant="caption" color="text.secondary">Item</Typography>
              <Typography variant="body1" sx={{ mt: 1, fontWeight: 700 }}>{reward.item}</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'flex-end' }}>
          <Button variant="outlined" onClick={onClaim} sx={{ px: 4, color: '#fff', borderColor: 'rgba(255,255,255,0.16)' }}>
            Claim & Exit
          </Button>
          <Button variant="contained" onClick={onNext} sx={{ px: 4, background: 'linear-gradient(90deg, #4CAAFF, #8B5CF6)' }}>
            Next Floor
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default DungeonRewardPanel;
