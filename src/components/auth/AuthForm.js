import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Grid,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    grade: '',
    qualifications: '',
    expertise: [],
    subjects: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await axiosInstance.post(endpoint, {
        ...formData,
        userType: isLogin ? undefined : userType
      });

      if (response.data.token) {
        await login(response.data.token, response.data.user);
        // Get the dashboard path based on user type
        const dashboardPath = response.data.user.userType === 'teacher' ? '/teacher-dashboard' : '/student-dashboard';
        navigate(dashboardPath);
      } else {
        setError('Login successful but no token received');
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError(error.response?.data?.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  const renderUserTypeSelection = () => (
    <Box sx={{ mb: 3, width: '100%' }}>
      <FormControl component="fieldset" sx={{ width: '100%' }}>
        <FormLabel component="legend" sx={{ 
          color: '#4CAAFF',
          fontSize: '1.1rem',
          mb: 2,
          '&.Mui-focused': {
            color: '#4CAAFF',
          }
        }}>
          Choose Your Role
        </FormLabel>
        <RadioGroup
          row
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Card
            sx={{
              flex: 1,
              cursor: 'pointer',
              border: userType === 'student' ? '2px solid #4CAAFF' : '1px solid rgba(76, 170, 255, 0.2)',
              '&:hover': {
                border: '2px solid #4CAAFF',
                boxShadow: '0 0 15px rgba(76, 170, 255, 0.3)',
              },
            }}
            onClick={() => setUserType('student')}
          >
            <CardContent sx={{ p: 2 }}>
              <FormControlLabel
                value="student"
                control={<Radio sx={{ color: '#4CAAFF' }} />}
                label={
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff' }}>
                      Student
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      Access study materials, track progress, and join classes
                    </Typography>
                  </Box>
                }
                sx={{ width: '100%', m: 0 }}
              />
            </CardContent>
          </Card>

          <Card
            sx={{
              flex: 1,
              cursor: 'pointer',
              border: userType === 'teacher' ? '2px solid #4CAAFF' : '1px solid rgba(76, 170, 255, 0.2)',
              '&:hover': {
                border: '2px solid #4CAAFF',
                boxShadow: '0 0 15px rgba(76, 170, 255, 0.3)',
              },
            }}
            onClick={() => setUserType('teacher')}
          >
            <CardContent sx={{ p: 2 }}>
              <FormControlLabel
                value="teacher"
                control={<Radio sx={{ color: '#4CAAFF' }} />}
                label={
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff' }}>
                      Teacher
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      Create and manage courses, track student progress
                    </Typography>
                  </Box>
                }
                sx={{ width: '100%', m: 0 }}
              />
            </CardContent>
          </Card>
        </RadioGroup>
      </FormControl>
    </Box>
  );

  const renderStudentFields = () => (
    <>
      <TextField
        fullWidth
        label="Grade"
        name="grade"
        value={formData.grade}
        onChange={handleChange}
        margin="normal"
        required
      />
      <TextField
        fullWidth
        label="Subjects (comma separated)"
        name="subjects"
        value={formData.subjects.join(', ')}
        onChange={(e) => setFormData(prev => ({
          ...prev,
          subjects: e.target.value.split(',').map(s => s.trim())
        }))}
        margin="normal"
        helperText="Enter subjects you want to study, separated by commas"
      />
    </>
  );

  const renderTeacherFields = () => (
    <>
      <TextField
        fullWidth
        label="Qualifications"
        name="qualifications"
        value={formData.qualifications}
        onChange={handleChange}
        margin="normal"
        required
      />
      <TextField
        fullWidth
        label="Expertise (comma separated)"
        name="expertise"
        value={formData.expertise.join(', ')}
        onChange={(e) => setFormData(prev => ({
          ...prev,
          expertise: e.target.value.split(',').map(s => s.trim())
        }))}
        margin="normal"
        helperText="Enter your areas of expertise, separated by commas"
      />
    </>
  );

  return (
    <Container component="main" maxWidth="sm">
      <Paper
        elevation={3}
        sx={{
          mt: 8,
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'rgba(19, 47, 76, 0.8)',
          border: '1px solid rgba(76, 170, 255, 0.2)',
          borderRadius: '16px',
          boxShadow: '0 0 20px rgba(76, 170, 255, 0.1)',
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          sx={{
            mb: 3,
            color: '#4CAAFF',
            textShadow: '0 0 10px rgba(76, 170, 255, 0.5)',
          }}
        >
          {isLogin ? 'Welcome Back!' : 'Join StudySphere'}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
          {!isLogin && renderUserTypeSelection()}

          <TextField
            fullWidth
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            required
          />

          {!isLogin && userType === 'student' && renderStudentFields()}
          {!isLogin && userType === 'teacher' && renderTeacherFields()}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              background: 'linear-gradient(45deg, #4CAAFF 30%, #4CAAFF 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #3A8BD6 30%, #3A8BD6 90%)',
              },
            }}
            disabled={loading || (!isLogin && !userType)}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              isLogin ? 'Sign In' : 'Sign Up'
            )}
          </Button>

          <Divider sx={{ my: 2, borderColor: 'rgba(76, 170, 255, 0.2)' }} />

          <Button
            fullWidth
            variant="text"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setUserType('');
              setFormData({
                username: '',
                email: '',
                password: '',
                grade: '',
                qualifications: '',
                expertise: [],
                subjects: []
              });
            }}
            sx={{
              color: '#4CAAFF',
              '&:hover': {
                backgroundColor: 'rgba(76, 170, 255, 0.1)',
              },
            }}
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : 'Already have an account? Sign In'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default AuthForm;