import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import Leaderboard from '../features/Leaderboard';

const LeaderboardPage = () => (
  <Box sx={{ py: 6, minHeight: '80vh' }}>
    <Container maxWidth="lg">
      <Typography variant="overline" sx={{ color: 'primary.light', fontWeight: 800 }}>Leaderboard</Typography>
      <Typography variant="h4" sx={{ fontWeight: 900, mb: 4 }}>Top Learners</Typography>
      <Paper sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <Leaderboard />
      </Paper>
    </Container>
  </Box>
);

export default LeaderboardPage;
