import React from 'react';
import { Box, Typography } from '@mui/material';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';

const EmptyState = ({
  icon = <InboxOutlinedIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.6 }} />,
  title = 'Nothing here yet',
  description,
  action,
  sx = {},
}) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      py: 4,
      px: 2,
      gap: 1,
      ...sx,
    }}
  >
    {icon}
    <Typography variant="subtitle1" fontWeight={600}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
        {description}
      </Typography>
    )}
    {action}
  </Box>
);

export default EmptyState;
