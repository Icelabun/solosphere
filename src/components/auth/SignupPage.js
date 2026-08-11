import React, { useEffect, useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Alert,
  Divider,
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [formValues, setFormValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });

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
    if (!formValues.fullName || !formValues.email || !formValues.password || !formValues.confirmPassword) {
      setError('All fields are required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      setError('Enter a valid email address.');
      return false;
    }
    if (formValues.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (formValues.password !== formValues.confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await signup({
        fullName: formValues.fullName,
        email: formValues.email,
        password: formValues.password,
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to create account.');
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
          Create Account
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
          Join NEXORA and start leveling your learning experience.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full Name"
            name="fullName"
            value={formValues.fullName}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            sx={{ input: { color: '#fff' } }}
          />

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

          <TextField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={formValues.confirmPassword}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            sx={{ input: { color: '#fff' } }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{ mt: 2, py: 1.5, background: 'linear-gradient(90deg, #4CAAFF, #8B5CF6)' }}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>

          <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.12)' }} />

          <Typography variant="body2" color="text.secondary" align="center">
            Already have an account?{' '}
            <RouterLink to="/login" style={{ color: '#4CAAFF', textDecoration: 'none' }}>
              Sign in
            </RouterLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default SignupPage;
