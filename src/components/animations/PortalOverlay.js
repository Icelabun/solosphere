import React, { useEffect } from 'react';
import { Box, Typography, keyframes } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
`;

const PortalOverlay = ({ open, onComplete, duration = 1700, message = 'Entering the Study Dungeon...' }) => {
  useEffect(() => {
    if (!open) return undefined;
    const timeout = window.setTimeout(() => {
      onComplete?.();
    }, duration);

    return () => window.clearTimeout(timeout);
  }, [open, duration, onComplete]);

  return (
    <AnimatePresence>
      {open && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1500,
            pointerEvents: 'auto',
            background: 'radial-gradient(circle at center, rgba(88, 126, 255, 0.2), rgba(5, 12, 26, 0.95))',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.07), transparent 40%), radial-gradient(circle at 30% 30%, rgba(76,170,255,0.08), transparent 18%), radial-gradient(circle at 70% 70%, rgba(139,92,246,0.08), transparent 18%)',
            }}
          />

          <Box sx={{ position: 'relative', width: 420, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Box
              component={motion.div}
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              sx={{
                position: 'absolute',
                width: 340,
                height: 340,
                borderRadius: '50%',
                border: '2px solid rgba(90, 164, 255, 0.46)',
                boxShadow: '0 0 90px rgba(90, 164, 255, 0.28)',
              }}
            />
            <Box
              component={motion.div}
              animate={{ rotate: -360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              sx={{
                position: 'absolute',
                width: 280,
                height: 280,
                borderRadius: '50%',
                border: '1px dashed rgba(255, 255, 255, 0.18)',
                boxShadow: '0 0 60px rgba(139, 92, 246, 0.22)',
              }}
            />
            <Box
              component={motion.div}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              sx={{
                position: 'absolute',
                width: 220,
                height: 220,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(76,170,255,0.24), transparent 60%)',
                filter: 'blur(1px)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: 170,
                height: 170,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                boxShadow: '0 0 40px rgba(255,255,255,0.2)',
                animation: `${pulse} 1.8s ease-in-out infinite`,
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: 110,
                height: 110,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(139,92,246,0.3) 45%, transparent 90%)',
                boxShadow: '0 0 90px rgba(139,92,246,0.45)',
              }}
            />
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: 48,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              px: 3,
            }}
          >
            <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800, letterSpacing: 1.2, textAlign: 'center' }}>
              {message}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)', textAlign: 'center', maxWidth: 520 }}>
              Brace yourself for the portal surge. Your study adventure begins in just a moment.
            </Typography>
          </Box>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at center, rgba(255,255,255,0.08), transparent 25%)',
              pointerEvents: 'none',
              animation: `${pulse} 1.7s ease-in-out infinite`,
            }}
          />
        </Box>
      )}
    </AnimatePresence>
  );
};

export default PortalOverlay;
