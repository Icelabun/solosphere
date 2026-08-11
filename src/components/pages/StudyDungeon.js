import React, { useState } from 'react';
import { Box, Container, Grid, Paper, Typography, Button, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSound } from '../../contexts/SoundContext';
import PortalOverlay from '../animations/PortalOverlay';

const STAGES = [
  { id: 'floor-1', title: 'Floor 1: Syntax Sanctuary', difficulty: 'Easy', requiredLevel: 1, xp: 50, coins: 20, locked: false },
  { id: 'floor-2', title: 'Floor 2: Logic Labyrinth', difficulty: 'Medium', requiredLevel: 3, xp: 120, coins: 60, locked: false },
  { id: 'floor-3', title: 'Floor 3: Boss Arena', difficulty: 'Hard', requiredLevel: 6, xp: 400, coins: 200, locked: true },
];

const StageCard = ({ s, onEnter }) => (
  <Paper sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <Box>
      <Chip label={s.difficulty} color={s.locked ? 'default' : 'primary'} size="small" sx={{ mb: 2 }} />
      <Typography variant="h6" sx={{ fontWeight: 800 }}>{s.title}</Typography>
      <Typography variant="caption" color="text.secondary">Required Level: {s.requiredLevel}</Typography>
    </Box>

    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
      <Box>
        <Typography variant="subtitle2">Rewards</Typography>
        <Typography variant="caption" color="text.secondary">{s.xp} XP • {s.coins} coins</Typography>
      </Box>
      <Button disabled={s.locked} variant={s.locked ? 'contained' : 'outlined'} onClick={() => onEnter(s)}>Enter</Button>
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
        <Typography variant="overline" sx={{ color: 'primary.light', fontWeight: 800 }}>DUNGEON</Typography>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 4 }}>Choose a Floor</Typography>

        <Grid container spacing={3}>
          {STAGES.map((s) => (
            <Grid item xs={12} sm={6} md={4} key={s.id}>
              <StageCard s={s} onEnter={handleEnter} />
            </Grid>
          ))}
        </Grid>
      </Container>
      <PortalOverlay open={portalOpen} onComplete={onPortalComplete} message={selectedStage ? `Warping to ${selectedStage.title}...` : 'Preparing portal...'} />
    </Box>
  );
};

export default StudyDungeon;
 