import React, { useState } from 'react';
import {
  Drawer, Box, Typography, IconButton, Divider, Switch, TextField, Button, Card, CardContent, Slider, Snackbar, Alert
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import TimerIcon from '@mui/icons-material/Timer';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import MoodIcon from '@mui/icons-material/Mood';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import { useSound } from '../../contexts/SoundContext';

const funFacts = [
  'Honey never spoils.',
  'Bananas are berries, but strawberries are not.',
  'A group of flamingos is called a "flamboyance".',
  'Octopuses have three hearts.',
  'The Eiffel Tower can be 15 cm taller during hot days.'
];
const quotes = [
  'Success is the sum of small efforts, repeated day in and day out.',
  'The secret of getting ahead is getting started.',
  "Don't watch the clock; do what it does. Keep going.",
  'The future depends on what you do today.'
];

const SettingsDrawer = ({ open, onClose, themeMode, toggleTheme, user, onProfileSave }) => {
  const { soundEnabled, volume, toggleSound, setSoundVolume } = useSound();
  const [profile, setProfile] = useState({ username: user?.username || '', email: user?.email || '' });
  const [goal, setGoal] = useState(60);
  const [pomodoro, setPomodoro] = useState(25);
  const [showFact, setShowFact] = useState(funFacts[0]);
  const [showQuote, setShowQuote] = useState(quotes[0]);
  const [emailError, setEmailError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    if (e.target.name === 'email') setEmailError('');
  };

  const handleProfileSave = () => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email);
    if (!emailValid) {
      setEmailError('Please enter a valid email address');
      return;
    }
    if (onProfileSave) onProfileSave(profile);
    setSaveSuccess(true);
  };

  const randomFact = () => setShowFact(funFacts[Math.floor(Math.random() * funFacts.length)]);
  const randomQuote = () => setShowQuote(quotes[Math.floor(Math.random() * quotes.length)]);

  return (
    <>
      <Drawer anchor="right" open={open} onClose={onClose}>
        <Box sx={{
          width: { xs: '100vw', sm: 340 },
          maxWidth: '100%',
          p: 3,
          bgcolor: 'background.default',
          height: '100%',
          overflowY: 'auto',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <SettingsIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6" sx={{ flexGrow: 1 }}>Settings</Typography>
            <IconButton onClick={onClose} aria-label="Close settings"><CloseIcon /></IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Theme</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LightModeIcon />
              <Switch checked={themeMode === 'dark'} onChange={toggleTheme} inputProps={{ 'aria-label': 'Toggle dark mode' }} />
              <DarkModeIcon />
            </Box>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Sound Effects</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              {soundEnabled ? <VolumeUpIcon /> : <VolumeOffIcon />}
              <Switch checked={soundEnabled} onChange={toggleSound} />
              <Typography variant="body2">{soundEnabled ? 'Enabled' : 'Disabled'}</Typography>
            </Box>
            {soundEnabled && (
              <Box sx={{ px: 2 }}>
                <Typography variant="body2" gutterBottom>Volume</Typography>
                <Slider
                  value={volume * 100}
                  onChange={(e, value) => setSoundVolume(value / 100)}
                  min={0}
                  max={100}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value}%`}
                />
              </Box>
            )}
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Profile</Typography>
            <TextField label="Username" name="username" value={profile.username} onChange={handleProfileChange} fullWidth sx={{ mb: 1 }} />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
              fullWidth
              sx={{ mb: 1 }}
              error={!!emailError}
              helperText={emailError}
            />
            <Button variant="contained" onClick={handleProfileSave} fullWidth>Save</Button>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Productivity</Typography>
            <Card sx={{ mb: 1 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <TimerIcon color="primary" />
                  <Typography variant="body1">Pomodoro Timer: {pomodoro} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                  <Button size="small" variant="outlined" onClick={() => setPomodoro(25)}>25 min</Button>
                  <Button size="small" variant="outlined" onClick={() => setPomodoro(50)}>50 min</Button>
                </Box>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="body2">Daily Study Goal (min):</Typography>
                <TextField type="number" value={goal} onChange={e => setGoal(e.target.value)} size="small" sx={{ width: 80, ml: 1, mt: 1 }} />
              </CardContent>
            </Card>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Motivation</Typography>
            <Card sx={{ mb: 1, bgcolor: 'action.hover' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap' }}>
                  <EmojiObjectsIcon color="warning" sx={{ flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ minWidth: 0, flex: 1 }}>{showQuote}</Typography>
                </Box>
                <Button size="small" onClick={randomQuote} sx={{ mt: 1 }}>New Quote</Button>
              </CardContent>
            </Card>
            <Card sx={{ bgcolor: 'action.hover' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap' }}>
                  <MoodIcon color="success" sx={{ flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ minWidth: 0, flex: 1 }}>{showFact}</Typography>
                </Box>
                <Button size="small" onClick={randomFact} sx={{ mt: 1 }}>Fun Fact</Button>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Drawer>
      <Snackbar open={saveSuccess} autoHideDuration={3000} onClose={() => setSaveSuccess(false)}>
        <Alert severity="success" onClose={() => setSaveSuccess(false)}>Profile saved</Alert>
      </Snackbar>
    </>
  );
};

export default SettingsDrawer;
