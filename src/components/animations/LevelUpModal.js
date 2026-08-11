import React from 'react';
import { Dialog, DialogContent, Typography, Box, Button } from '@mui/material';
import { motion } from 'framer-motion';

const LevelUpModal = ({ open, fromLevel, toLevel, bonusCoins, onClose }) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogContent sx={{ textAlign: 'center', py: 4, bgcolor: 'rgba(8, 18, 38, 0.96)' }}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}>
        <Typography variant="h4" sx={{ fontWeight: 900, color: '#FFD54F', mb: 1 }}>LEVEL UP!</Typography>
        <Typography variant="subtitle1" sx={{ color: 'rgba(255,255,255,0.78)', mb: 3 }}>You advanced from level {fromLevel} to level {toLevel}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 3 }}>
          <Box sx={{ px: 3, py: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.06)' }}>
            <Typography variant="body2" color="text.secondary">New Title</Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Adept</Typography>
          </Box>
          <Box sx={{ px: 3, py: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.06)' }}>
            <Typography variant="body2" color="text.secondary">Bonus Coins</Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>+{bonusCoins}</Typography>
          </Box>
        </Box>
        <Button variant="contained" onClick={onClose} sx={{ mt: 1, px: 4, background: 'linear-gradient(90deg, #4CAAFF, #8B5CF6)' }}>
          Continue
        </Button>
      </motion.div>
    </DialogContent>
  </Dialog>
);

export default LevelUpModal;
