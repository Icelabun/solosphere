import React, { useEffect, useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
  Container,
  Paper,
  Alert,
  Divider,
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formValues, setFormValues] = useState({ email: '', password: '', remember: true });

  useEffect(() => {
    if (isAuthenticated) {
      const lastPath = localStorage.getItem('nexora-last-path');
      const resumePath = lastPath && !['/', '/login', '/signup', '/auth', '/character-creation'].includes(lastPath)
        ? lastPath
        : '/dashboard';
      navigate(resumePath, { replace: true });
    }
  }, [isAuthenticated, navigate]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!formValues.email || !formValues.password) {
      setError('Email and password are required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      setError('Enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login({ email: formValues.email, password: formValues.password, remember: formValues.remember });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid credentials. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="sm">
      <Paper
        elevation={3}
        sx={{
          mt: 8,
          p: 4,
          background: 'rgba(14, 23, 44, 0.95)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 800, color: '#fff' }}>
          Sign In
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
          Access your NEXORA journey and continue leveling up.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formValues.email}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            sx={{ input: { color: '#fff' } }}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            value={formValues.password}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            sx={{ input: { color: '#fff' } }}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={formValues.remember}
                onChange={handleChange}
                name="remember"
                sx={{ color: '#4CAAFF' }}
              />
            }
            label={<Typography color="text.secondary">Remember Me</Typography>}
            sx={{ mt: 1 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{ mt: 2, py: 1.5, background: 'linear-gradient(90deg, #4CAAFF, #8B5CF6)' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.12)' }} />

          <Typography variant="body2" color="text.secondary" align="center">
            New to NEXORA?{' '}
            <RouterLink to="/signup" style={{ color: '#4CAAFF', textDecoration: 'none' }}>
              Sign up now
            </RouterLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;
