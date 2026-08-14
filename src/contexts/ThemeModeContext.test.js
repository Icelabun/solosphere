import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeModeProvider, useThemeMode } from './ThemeModeContext';

const ThemeProbe = () => {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <>
      <div data-testid="theme-mode">{mode}</div>
      <button type="button" onClick={toggleTheme}>toggle theme</button>
    </>
  );
};

test('applies the dark class to the document root and persists the selected mode', () => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');

  render(
    <ThemeModeProvider>
      <ThemeProbe />
    </ThemeModeProvider>
  );

  expect(document.documentElement.classList.contains('dark')).toBe(true);
  expect(localStorage.getItem('nexora_theme_mode')).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: /toggle theme/i }));

  expect(document.documentElement.classList.contains('dark')).toBe(false);
  expect(localStorage.getItem('nexora_theme_mode')).toBe('light');
});
