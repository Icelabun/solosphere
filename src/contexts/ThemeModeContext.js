import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import getNexoraTheme from '../theme/theme';

const THEME_STORAGE_KEY = 'nexora_theme_mode';

const ThemeModeContext = createContext(null);

const getInitialMode = () => {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'light' || saved === 'dark' || saved === 'system') {
    return saved;
  }

  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }

  return 'dark';
};

const resolveThemeMode = (mode) => {
  if (mode === 'system') {
    if (typeof window === 'undefined') {
      return 'dark';
    }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  return mode === 'light' ? 'light' : 'dark';
};

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialMode);
  const resolvedMode = useMemo(() => resolveThemeMode(mode), [mode]);

  const theme = useMemo(() => getNexoraTheme(resolvedMode), [resolvedMode]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const root = document.documentElement;
    root.classList.toggle('dark', resolvedMode === 'dark');
    root.setAttribute('data-theme', resolvedMode);
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, [mode, resolvedMode]);

  const toggleTheme = () => {
    setMode((prev) => {
      if (prev === 'system') {
        return resolveThemeMode(prev) === 'dark' ? 'light' : 'dark';
      }
      return prev === 'dark' ? 'light' : 'dark';
    });
  };

  const value = useMemo(
    () => ({ mode, toggleTheme, setMode }),
    [mode]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
};

export default ThemeModeContext;
