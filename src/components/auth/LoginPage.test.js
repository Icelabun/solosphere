import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from './LoginPage';
import AuthContext from '../../contexts/AuthContext';
import { ToastProvider } from '../../contexts/ToastContext';

const renderLoginPage = (override = {}) => {
  const login = jest.fn().mockResolvedValue({ id: 'demo' });
  const value = {
    login,
    isAuthenticated: false,
    ...override,
  };

  return {
    login,
    ...render(
      <AuthContext.Provider value={value}>
        <ToastProvider>
          <MemoryRouter>
            <LoginPage />
          </MemoryRouter>
        </ToastProvider>
      </AuthContext.Provider>
    ),
  };
};

describe('LoginPage', () => {
  test('offers a demo student access shortcut and a password visibility toggle', async () => {
    const { login } = renderLoginPage();

    fireEvent.click(screen.getByRole('button', { name: /use demo student account/i }));
    expect(screen.getByLabelText(/email/i)).toHaveValue('student@nexora.com');
    expect(screen.getByLabelText(/password/i)).toHaveValue('student123');

    fireEvent.click(screen.getByRole('button', { name: /show password/i }));
    expect(screen.getByLabelText(/password/i)).toHaveAttribute('type', 'text');
    expect(login).not.toHaveBeenCalled();
  });
});
