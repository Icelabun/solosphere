import { createTheme, alpha } from '@mui/material/styles';

const focusVisibleStyles = {
  outline: '2px solid',
  outlineColor: '#14BF96',
  outlineOffset: 2,
};

export const getNexoraTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === 'dark' ? '#34D399' : '#14BF96' },
      secondary: { main: mode === 'dark' ? '#60A5FA' : '#1865F2' },
      warning: { main: '#FFB800' },
      success: { main: '#22C55E' },
      ...(mode === 'dark'
        ? {
            background: {
              default: '#0F172A',
              paper: '#1E293B',
            },
            text: {
              primary: '#F8FAFC',
              secondary: '#94A3B8',
            },
          }
        : {
            background: {
              default: '#F7F9FA',
              paper: '#FFFFFF',
            },
            text: {
              primary: '#0F172A',
              secondary: '#475569',
            },
          }),
    },
    shape: {
      borderRadius: 16,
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
        fontWeight: 800,
        fontSize: '1.75rem',
        lineHeight: 1.2,
        [`@media (min-width:600px)`]: { fontSize: '2.25rem' },
        [`@media (min-width:900px)`]: { fontSize: '3rem' },
      },
      h4: {
        fontWeight: 800,
        fontSize: '1.5rem',
        lineHeight: 1.25,
        [`@media (min-width:600px)`]: { fontSize: '2rem' },
      },
      h5: { fontWeight: 700, lineHeight: 1.4 },
      h6: { fontWeight: 700, lineHeight: 1.4 },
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
            borderRadius: 12,
            textTransform: 'none',
            fontWeight: 700,
            '&:focus-visible': focusVisibleStyles,
          },
          sizeSmall: { padding: '6px 12px' },
          sizeMedium: { padding: '9px 18px' },
          sizeLarge: { padding: '11px 22px' },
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
            borderRadius: 20,
            boxShadow:
              theme.palette.mode === 'dark'
                ? '0 8px 28px rgba(15, 23, 42, 0.32)'
                : '0 8px 24px rgba(15, 23, 42, 0.06)',
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 20,
            backgroundImage: 'none',
            ...(theme.palette.mode === 'dark' && {
              boxShadow: '0 8px 28px rgba(15, 23, 42, 0.32)',
            }),
          }),
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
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
            borderRadius: 999,
            fontWeight: 700,
            fontSize: '0.72rem',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 700,
            minHeight: 48,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            '&:focus-visible': focusVisibleStyles,
          },
        },
      },
    },
  });

export default getNexoraTheme;
