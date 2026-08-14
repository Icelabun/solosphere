import React from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Chip,
  Stack,
} from '@mui/material';

const shopItems = [
  { name: 'Dungeon Key', price: 120, type: 'Reward', accent: '#14BF96' },
  { name: 'Streak Freeze', price: 180, type: 'Boost', accent: '#1865F2' },
  { name: 'Study Potion', price: 90, type: 'Support', accent: '#FFB800' },
  { name: 'Focus Shield', price: 220, type: 'Defense', accent: '#8B5CF6' },
];

const ShopPage = () => (
  <Container maxWidth="lg" sx={{ py: 5 }}>
    <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.5 }}>
      REWARDS
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 900, mb: 3 }}>
      Reward shop & inventory
    </Typography>

    <Grid container spacing={3}>
      {shopItems.map((item) => (
        <Grid item xs={12} sm={6} md={3} key={item.name}>
          <Paper
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              boxShadow: 'var(--shadow-soft)',
              height: '100%',
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 2,
                background: `${item.accent}22`,
                display: 'grid',
                placeItems: 'center',
                mb: 2,
                color: item.accent,
                fontWeight: 900,
              }}
            >
              {item.name.charAt(0)}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.name}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1, mb: 2 }}>
              <Chip label={item.type} size="small" />
              <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>{item.price} coins</Typography>
            </Stack>
            <Button variant="contained" fullWidth sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>
              Buy item
            </Button>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default ShopPage;
