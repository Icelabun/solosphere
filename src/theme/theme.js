import { createTheme, alpha } from '@mui/material/styles';

const focusVisibleStyles = {
  outline: '2px solid',
  outlineColor: '#4CAAFF',
  outlineOffset: 2,
};

export const getNexoraTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#4CAAFF' },
      secondary: { main: '#FF4C4C' },
      ...(mode === 'dark'
        ? {
            background: {
              default: '#0a192f',
              paper: 'rgba(19, 47, 76, 0.95)',
            },
            text: {
              primary: '#e3f2fd',
              secondary: '#90caf9',
            },
          }
        : {
            background: {
              default: '#f5f8fc',
              paper: '#ffffff',
            },
            text: {
              primary: '#0a192f',
              secondary: '#546e7a',
            },
          }),
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        'Oxygen',
        'Ubuntu',
        'Cantarell',
        '"Fira Sans"',
        '"Droid Sans"',
        '"Helvetica Neue"',
        'sans-serif',
      ].join(','),
      h3: {
        fontWeight: 700,
        fontSize: '1.75rem',
        lineHeight: 1.2,
        [`@media (min-width:600px)`]: { fontSize: '2.25rem' },
        [`@media (min-width:900px)`]: { fontSize: '3rem' },
      },
      h4: {
        fontWeight: 700,
        fontSize: '1.5rem',
        lineHeight: 1.3,
        [`@media (min-width:600px)`]: { fontSize: '2rem' },
      },
      h5: { fontWeight: 600, lineHeight: 1.4 },
      h6: { fontWeight: 600, lineHeight: 1.4 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.6 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            transition: 'background-color 0.2s ease, color 0.2s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            '&:focus-visible': focusVisibleStyles,
          },
          sizeSmall: { padding: '4px 12px' },
          sizeMedium: { padding: '8px 16px' },
          sizeLarge: { padding: '10px 22px' },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&:focus-visible': focusVisibleStyles,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            boxShadow:
              theme.palette.mode === 'dark'
                ? '0 4px 32px 0 rgba(76, 170, 255, 0.10)'
                : '0 2px 12px rgba(10, 25, 47, 0.08)',
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            backgroundImage: 'none',
            ...(theme.palette.mode === 'dark' && {
              boxShadow: '0 4px 32px 0 rgba(76, 170, 255, 0.10)',
            }),
          }),
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
              boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.25)}`,
            },
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            fontWeight: 600,
            fontSize: '0.75rem',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            minHeight: 48,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            '&:focus-visible': focusVisibleStyles,
          },
        },
      },
    },
  });

export default getNexoraTheme;
