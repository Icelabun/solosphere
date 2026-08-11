import React from 'react';
import { Box } from '@mui/material';

const FormRow = ({ children, sx = {}, ...props }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' },
      flexWrap: 'wrap',
      gap: 2,
      alignItems: { xs: 'stretch', sm: 'center' },
      mb: 3,
      ...sx,
    }}
    {...props}
  >
    {children}
  </Box>
);

export default FormRow;
