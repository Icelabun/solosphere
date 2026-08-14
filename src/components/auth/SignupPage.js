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
  MenuItem,
  Chip,
  Stack,
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const avatarOptions = [
  { name: 'Code Wizard', emoji: '🧙‍♂️' },
  { name: 'Quest Runner', emoji: '🏃' },
  { name: 'Star Scholar', emoji: '🌟' },
  { name: 'Study Dragon', emoji: '🐉' },
];

const gradeOptions = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const streams = ['Natural Science', 'Social Science', 'Business', 'Technology'];

const goalOptions = ['National Exam Prep', 'University Readiness', 'STEM Excellence', 'Balanced Growth'];

const subjectOptions = {
  'Natural Science': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'ICT'],
  'Social Science': ['History', 'Geography', 'Economics', 'Civics', 'English'],
  Business: ['Accounting', 'Business Studies', 'Economics', 'English', 'Computer Skills'],
  Technology: ['Computer Science', 'Robotics', 'Design', 'Mathematics', 'Physics'],
};

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gradeLevel: 'Grade 11',
    stream: 'Natural Science',
    avatar: 'Code Wizard',
    primaryGoal: 'National Exam Prep',
    selectedSubjects: ['Mathematics', 'Physics'],
  });

  useEffect(() => {
    if (isAuthenticated) {
      const lastPath = localStorage.getItem('nexora-last-path');
      const resumePath = lastPath && !['/', '/login', '/signup', '/auth', '/character-creation'].includes(lastPath)
        ? lastPath
        : '/dashboard';
      navigate(resumePath, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const updateField = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const toggleSubject = (subject) => {
    setFormValues((prev) => {
      const selectedSubjects = prev.selectedSubjects.includes(subject)
        ? prev.selectedSubjects.filter((item) => item !== subject)
        : [...prev.selectedSubjects, subject];
      return { ...prev, selectedSubjects };
    });
  };

  const validateStep = () => {
    if (step === 0) {
      if (!formValues.fullName || !formValues.email || !formValues.password || !formValues.confirmPassword || !formValues.dateOfBirth) {
        setError('Please complete your personal details.');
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
      setError('');
      return true;
    }

    if (step === 2 && formValues.selectedSubjects.length === 0) {
      setError('Select at least one subject.');
      return false;
    }

    setError('');
    return true;
  };

  const stepTitles = [
    'Personal details',
    'Grade & stream',
    'Subjects & goals',
    'Review & confirm',
  ];

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(prev + 1, stepTitles.length - 1));
  };

  const handlePrevious = () => setStep((prev) => Math.max(prev - 1, 0));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);
    try {
      await signup({
        fullName: formValues.fullName,
        email: formValues.email,
        password: formValues.password,
        dateOfBirth: formValues.dateOfBirth,
        gradeLevel: formValues.gradeLevel,
        stream: formValues.stream,
        avatar: formValues.avatar,
        selectedSubjects: formValues.selectedSubjects,
        primaryGoal: formValues.primaryGoal,
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField label="Full name" value={formValues.fullName} onChange={(e) => updateField('fullName', e.target.value)} fullWidth />
            <TextField label="Email" type="email" value={formValues.email} onChange={(e) => updateField('email', e.target.value)} fullWidth />
            <TextField label="Date of birth" type="date" InputLabelProps={{ shrink: true }} value={formValues.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} fullWidth />
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              {avatarOptions.map((avatar) => (
                <Chip
                  key={avatar.name}
                  label={`${avatar.emoji} ${avatar.name}`}
                  clickable
                  color={formValues.avatar === avatar.name ? 'primary' : 'default'}
                  onClick={() => updateField('avatar', avatar.name)}
                  sx={{ mb: 1 }}
                />
              ))}
            </Stack>
            <TextField label="Password" type="password" value={formValues.password} onChange={(e) => updateField('password', e.target.value)} fullWidth />
            <TextField label="Confirm password" type="password" value={formValues.confirmPassword} onChange={(e) => updateField('confirmPassword', e.target.value)} fullWidth />
          </Box>
        );
      case 1:
        return (
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField select label="Grade level" value={formValues.gradeLevel} onChange={(e) => updateField('gradeLevel', e.target.value)} fullWidth>
              {gradeOptions.map((grade) => (
                <MenuItem key={grade} value={grade}>{grade}</MenuItem>
              ))}
            </TextField>
            <TextField select label="Academic stream" value={formValues.stream} onChange={(e) => updateField('stream', e.target.value)} fullWidth>
              {streams.map((stream) => (
                <MenuItem key={stream} value={stream}>{stream}</MenuItem>
              ))}
            </TextField>
          </Box>
        );
      case 2:
        return (
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField select label="Primary learning goal" value={formValues.primaryGoal} onChange={(e) => updateField('primaryGoal', e.target.value)} fullWidth>
              {goalOptions.map((goal) => (
                <MenuItem key={goal} value={goal}>{goal}</MenuItem>
              ))}
            </TextField>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>Choose your subjects</Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              {subjectOptions[formValues.stream].map((subject) => (
                <Chip
                  key={subject}
                  label={subject}
                  clickable
                  color={formValues.selectedSubjects.includes(subject) ? 'primary' : 'default'}
                  onClick={() => toggleSubject(subject)}
                  sx={{ mb: 1 }}
                />
              ))}
            </Stack>
          </Box>
        );
      case 3:
        return (
          <Box sx={{ display: 'grid', gap: 2 }}>
            <Paper sx={{ p: 2, borderRadius: 2, background: 'var(--bg-surface)' }}>
              <Typography variant="subtitle2" color="var(--text-secondary)">Profile summary</Typography>
              <Typography><strong>Name:</strong> {formValues.fullName}</Typography>
              <Typography><strong>Grade:</strong> {formValues.gradeLevel}</Typography>
              <Typography><strong>Stream:</strong> {formValues.stream}</Typography>
              <Typography><strong>Goal:</strong> {formValues.primaryGoal}</Typography>
              <Typography><strong>Subjects:</strong> {formValues.selectedSubjects.join(', ')}</Typography>
            </Paper>
          </Box>
        );
      default:
        return null;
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
          Create your account
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: 'var(--text-secondary)' }}>
          Set up your study path for Ethiopian high school success.
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          {stepTitles.map((title, index) => (
            <Chip
              key={title}
              label={`${index + 1}. ${title}`}
              color={step === index ? 'primary' : 'default'}
              variant={step === index ? 'filled' : 'outlined'}
            />
          ))}
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          {renderStep()}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, gap: 1 }}>
            <Button type="button" variant="text" onClick={handlePrevious} disabled={step === 0} sx={{ textTransform: 'none' }}>
              Back
            </Button>
            {step < stepTitles.length - 1 ? (
              <Button type="button" variant="contained" onClick={handleNext} sx={{ textTransform: 'none', fontWeight: 700 }}>
                Next
              </Button>
            ) : (
              <Button type="submit" variant="contained" disabled={loading} sx={{ textTransform: 'none', fontWeight: 700 }}>
                {loading ? 'Creating account...' : 'Create account'}
              </Button>
            )}
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'var(--border-color)' }} />

        <Typography variant="body2" color="var(--text-secondary)" align="center">
          Already have an account?{' '}
          <RouterLink to="/login" style={{ color: '#4CAAFF', textDecoration: 'none', fontWeight: 700 }}>
            Sign in
          </RouterLink>
        </Typography>
      </Paper>
    </Container>
  );
};

export default SignupPage;
