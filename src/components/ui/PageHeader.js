import React from 'react';
import { Box, Typography } from '@mui/material';

const PageHeader = ({ icon, title, subtitle, sx = {} }) => (
  <Box sx={{ mb: subtitle ? 1 : 2, ...sx }}>
    <Typography
      variant="h4"
      component="h1"
      gutterBottom={!!subtitle}
      sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}
    >
      {icon}
      {title}
    </Typography>
    {subtitle && (
      <Typography variant="subtitle2" color="text.secondary">
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default PageHeader;
