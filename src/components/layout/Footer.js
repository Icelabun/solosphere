import React from 'react';
import { Box, Typography, Container, Link, Grid } from '@mui/material';

const Footer = () => (
  <Box component="footer" sx={{ py: 8, mt: 8, borderTop: '1px solid rgba(255,255,255,0.04)', bgcolor: '#071025', color: 'rgba(255,255,255,0.9)' }}>
    <Container maxWidth="lg">
      <Grid container spacing={4} alignItems="flex-start">
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ fontWeight: 900, textTransform: 'lowercase' }}>nexora</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Build engaging learning experiences with gamified progression and robust analytics.</Typography>
        </Grid>

        <Grid item xs={6} md={4}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Useful links</Typography>
          <Box sx={{ display: 'flex', gap: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Link href="/features" color="inherit">Features</Link>
              <Link href="/pricing" color="inherit">Pricing</Link>
              <Link href="/docs" color="inherit">Docs</Link>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Link href="/about" color="inherit">About</Link>
              <Link href="/careers" color="inherit">Careers</Link>
              <Link href="/blog" color="inherit">Blog</Link>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={6} md={4}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Community</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Link href="#" color="inherit">Twitter</Link>
            <Link href="#" color="inherit">LinkedIn</Link>
            <Link href="#" color="inherit">Discord</Link>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 6, borderTop: '1px solid rgba(255,255,255,0.04)', pt: 4 }}>
        <Box>
          <Link href="/privacy" color="inherit" sx={{ mr: 3 }}>Privacy Policy</Link>
          <Link href="/terms" color="inherit" sx={{ mr: 3 }}>Terms of Use</Link>
          <Link href="/cookies" color="inherit">Cookie Settings</Link>
        </Box>
        <Typography variant="body2" color="text.secondary">Copyright © 2026 NEXORA</Typography>
      </Box>
    </Container>
  </Box>
);

export default Footer;
