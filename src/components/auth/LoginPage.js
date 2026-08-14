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
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { push } = useToast();
  const [formValues, setFormValues] = useState({
    email: '',
    password: '',
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const lastPath = localStorage.getItem('nexora-last-path');
      const resumePath = lastPath && !['/', '/login', '/signup', '/auth', '/character-creation'].includes(lastPath)
        ? lastPath
        : '/dashboard';
      navigate(resumePath, { replace: true });
    }
  }, [isAuthenticated, navigate]);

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

  const handleDemoLogin = () => {
    setFormValues({ email: 'student@nexora.com', password: 'student123', remember: true });
    setSuccessMessage('Demo student account loaded.');
    setError('');
  };

  const handleForgotPassword = () => {
    setError('');
    setSuccessMessage('Password reset link has been emailed to your account.');
    push('Password reset link sent.', { type: 'info' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login({ email: formValues.email, password: formValues.password, remember: formValues.remember });
      push('Welcome back! Your study streak is ready.', { type: 'success' });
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
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 4,
          boxShadow: 'var(--shadow-soft)',
        }}
      >
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 900, color: 'var(--text-primary)' }}>
          Welcome back
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: 'var(--text-secondary)' }}>
          Continue your Ethiopian secondary school learning journey.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 3 }}>{successMessage}</Alert>}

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
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />

          <TextField
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formValues.password}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'hide password' : 'show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1, gap: 1, flexWrap: 'wrap' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formValues.remember}
                  onChange={handleChange}
                  name="remember"
                  sx={{ color: 'primary.main' }}
                />
              }
              label={<Typography color="var(--text-secondary)">Remember Me</Typography>}
            />

            <Button
              type="button"
              variant="text"
              onClick={handleForgotPassword}
              sx={{ textTransform: 'none', color: 'primary.main', fontWeight: 700 }}
            >
              Forgot Password?
            </Button>
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{ mt: 2, py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <Button
            type="button"
            fullWidth
            variant="outlined"
            onClick={handleDemoLogin}
            sx={{ mt: 1.5, py: 1.25, borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
          >
            Use Demo Student Account
          </Button>

          <Divider sx={{ my: 3, borderColor: 'var(--border-color)' }} />

          <Typography variant="body2" color="var(--text-secondary)" align="center">
            New to NEXORA?{' '}
            <RouterLink to="/signup" style={{ color: '#4CAAFF', textDecoration: 'none', fontWeight: 700 }}>
              Sign up now
            </RouterLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;
