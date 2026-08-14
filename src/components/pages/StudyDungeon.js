import React, { useState } from 'react';
import { Box, Container, Grid, Paper, Typography, Button, Chip, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Lock, PlayArrow, Route, Star } from '@mui/icons-material';
import { useSound } from '../../contexts/SoundContext';
import PortalOverlay from '../animations/PortalOverlay';

const STAGES = [
  { id: 'floor-1', title: 'Unit 1: Fundamentals', kind: 'Practice Quiz', difficulty: 'Easy', requiredLevel: 1, xp: 50, coins: 20, locked: false },
  { id: 'floor-2', title: 'Unit 2: Problem Solving', kind: 'Skill Builder', difficulty: 'Medium', requiredLevel: 3, xp: 120, coins: 60, locked: false },
  { id: 'floor-3', title: 'Boss Dungeon Challenge', kind: 'Final Sprint', difficulty: 'Hard', requiredLevel: 6, xp: 400, coins: 200, locked: true },
];

const StageCard = ({ s, onEnter }) => (
  <Paper
    sx={{
      p: 3,
      borderRadius: 3,
      border: `1px solid ${s.locked ? 'var(--border-color)' : 'rgba(20, 191, 150, 0.4)'}`,
      background: s.locked ? 'var(--bg-surface)' : 'linear-gradient(135deg, rgba(20, 191, 150, 0.08), rgba(24,101,242,0.04))',
      boxShadow: 'var(--shadow-soft)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 200,
    }}
  >
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Chip
          label={s.difficulty}
          color={s.locked ? 'default' : 'primary'}
          size="small"
          sx={{ fontWeight: 700 }}
        />
        {s.locked ? <Lock color="disabled" /> : <CheckCircle color="success" />}
      </Box>

      <Typography variant="overline" sx={{ color: 'var(--text-secondary)', letterSpacing: 1.4 }}>
        {s.kind}
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
        {s.title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
        Required Level: {s.requiredLevel}
      </Typography>
    </Box>

    <Box sx={{ mt: 3 }}>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
        <Star fontSize="small" sx={{ color: '#FFB800' }} />
        <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
          {s.xp} XP • {s.coins} coins
        </Typography>
      </Stack>

      <Button
        fullWidth
        disabled={s.locked}
        variant={s.locked ? 'contained' : 'outlined'}
        onClick={() => onEnter(s)}
        startIcon={s.locked ? <Lock /> : <PlayArrow />}
        sx={{ borderRadius: 2, fontWeight: 700 }}
      >
        {s.locked ? 'Locked' : 'Start'}
      </Button>
    </Box>
  </Paper>
);

const StudyDungeon = () => {
  const navigate = useNavigate();
  const { playSound } = useSound();
  const [portalOpen, setPortalOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState(null);

  const handleEnter = (stage) => {
    setSelectedStage(stage);
    setPortalOpen(true);
    playSound('enter_dungeon', { volume: 0.65 });
  };

  const onPortalComplete = () => {
    setPortalOpen(false);
    if (selectedStage) {
      navigate('/study-dungeon/play', { state: { stage: selectedStage } });
    }
  };

  return (
    <Box sx={{ minHeight: '80vh', py: 6, background: 'transparent' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Route color="primary" />
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.5 }}>
            LEARNING PATH
          </Typography>
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 900, mb: 4 }}>
          Choose your next challenge
        </Typography>

        <Grid container spacing={3}>
          {STAGES.map((s, index) => (
            <React.Fragment key={s.id}>
              <Grid item xs={12} sm={6} md={4}>
                <StageCard s={s} onEnter={handleEnter} />
              </Grid>
              {index < STAGES.length - 1 && (
                <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Box sx={{ width: 2, height: 28, borderRadius: 999, background: 'linear-gradient(180deg, var(--primary-accent), transparent)' }} />
                </Grid>
              )}
            </React.Fragment>
          ))}
        </Grid>
      </Container>
      <PortalOverlay open={portalOpen} onComplete={onPortalComplete} message={selectedStage ? `Warping to ${selectedStage.title}...` : 'Preparing portal...'} />
    </Box>
  );
};

export default StudyDungeon;
 