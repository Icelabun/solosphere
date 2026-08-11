import React from 'react';
import { Container } from '@mui/material';

const PageContainer = ({ children, maxWidth = 'lg', sx = {}, ...props }) => (
  <Container
    maxWidth={maxWidth}
    sx={{
      mt: 4,
      mb: 4,
      px: { xs: 2, sm: 3 },
      ...sx,
    }}
    {...props}
  >
    {children}
  </Container>
);

export default PageContainer;
