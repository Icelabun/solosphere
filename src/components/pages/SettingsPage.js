import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Avatar,
  Stack,
  Divider,
  Switch,
  FormControlLabel,
  Slider,
  MenuItem,
  Tabs,
  Tab,
  Paper,
  Chip,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Person,
  Security,
  Palette,
  School,
  Notifications,
  Save,
  CheckCircle,
  LightMode,
  DarkMode,
  VolumeUp,
  AutoAwesome,
} from '@mui/icons-material';
import PageContainer from '../ui/PageContainer';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeModeContext';

const tabs = [
  { label: 'Profile Info', value: 'profile', icon: <Person /> },
  { label: 'Account & Security', value: 'security', icon: <Security /> },
  { label: 'Preferences', value: 'preferences', icon: <Palette /> },
  { label: 'Learning Goals', value: 'goals', icon: <School /> },
  { label: 'Notifications', value: 'notifications', icon: <Notifications /> },
];

const avatarOptions = [
  { name: 'E-Rank Hunter', emoji: '🗡️', accent: '#14BF96' },
  { name: 'Code Wizard', emoji: '🧙‍♂️', accent: '#1865F2' },
  { name: 'Star Scholar', emoji: '🌟', accent: '#8B5CF6' },
  { name: 'Quest Runner', emoji: '🏃', accent: '#F59E0B' },
  { name: 'Study Dragon', emoji: '🐉', accent: '#EC4899' },
  { name: 'Night Explorer', emoji: '🌙', accent: '#38BDF8' },
];

const goalPresets = [
  { label: 'Casual', minutes: 10 },
  { label: 'Regular', minutes: 20 },
  { label: 'Serious', minutes: 30 },
];

const SettingsPage = () => {
  const { user } = useAuth();
  const { mode, setMode } = useThemeMode();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[1].name);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || user?.fullName || 'Nebiyu',
    email: user?.email || 'nebiyu@example.com',
    bio: 'I love building, learning, and leveling up my skills one chapter at a time.',
    language: 'English',
    soundEnabled: true,
    volume: 72,
    dailyStudyTarget: 20,
    xpTarget: 250,
    streakReminders: true,
    leaderboardUpdates: true,
    weeklySummaries: true,
  });
  const [toastOpen, setToastOpen] = useState(false);

  const handleTabChange = (_, newValue) => setActiveTab(newValue);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setToastOpen(true);
  };

  const renderTabPanel = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Profile details</Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 2 }}>
                      <Avatar
                        src={user?.photoURL}
                        sx={{ width: 88, height: 88, fontSize: 30, background: 'linear-gradient(135deg, #14BF96, #1865F2)' }}
                      >
                        {selectedAvatar.split(' ').map((word) => word[0]).slice(0, 2).join('') || 'NS'}
                      </Avatar>
                      <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>Active avatar</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={8}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Display name"
                          name="displayName"
                          value={formData.displayName}
                          onChange={handleChange}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email address"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          multiline
                          minRows={4}
                          label="Bio"
                          name="bio"
                          value={formData.bio}
                          onChange={handleChange}
                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Choose your avatar</Typography>
                <Grid container spacing={2}>
                  {avatarOptions.map((avatar) => (
                    <Grid item xs={6} sm={4} md={3} key={avatar.name}>
                      <Paper
                        onClick={() => setSelectedAvatar(avatar.name)}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 3,
                          border: selectedAvatar === avatar.name ? `2px solid ${avatar.accent}` : '1px solid var(--border-color)',
                          background: selectedAvatar === avatar.name ? `${avatar.accent}18` : 'var(--bg-surface)',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          '&:hover': { transform: 'translateY(-1px)' },
                        }}
                      >
                        <Box sx={{ fontSize: 36, mb: 1 }}>{avatar.emoji}</Box>
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>{avatar.name}</Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Stack>
        );
      case 'security':
        return (
          <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Account & security</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Email address" value={formData.email} name="email" onChange={handleChange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Password" type="password" defaultValue="********" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Connected accounts" defaultValue="Google • Connected" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        );
      case 'preferences':
        return (
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Appearance & preferences</Typography>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 3 }}>
                  {['light', 'dark', 'system'].map((option) => (
                    <Chip
                      key={option}
                      label={option === 'system' ? 'System' : option.charAt(0).toUpperCase() + option.slice(1)}
                      onClick={() => setMode(option)}
                      color={mode === option ? 'primary' : 'default'}
                      variant={mode === option ? 'filled' : 'outlined'}
                      icon={option === 'light' ? <LightMode fontSize="small" /> : option === 'dark' ? <DarkMode fontSize="small" /> : <AutoAwesome fontSize="small" />}
                      sx={{ fontWeight: 700, px: 1 }}
                    />
                  ))}
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Language"
                      name="language"
                      value={formData.language}
                      onChange={handleChange}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    >
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Español">Español</MenuItem>
                      <MenuItem value="Français">Français</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControlLabel
                      control={<Switch checked={formData.soundEnabled} onChange={handleChange} name="soundEnabled" />}
                      label="Sound effects for dungeon battles"
                      sx={{ mt: 1 }}
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>Audio volume</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'var(--text-secondary)' }}>
                      <VolumeUp fontSize="small" />
                      <Typography variant="body2">{formData.volume}%</Typography>
                    </Box>
                  </Box>
                  <Slider
                    value={formData.volume}
                    onChange={(_, value) => setFormData((prev) => ({ ...prev, volume: value }))}
                    valueLabelDisplay="auto"
                    min={0}
                    max={100}
                    sx={{ color: '#14BF96' }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Stack>
        );
      case 'goals':
        return (
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Daily study goals</Typography>
                <Grid container spacing={2}>
                  {goalPresets.map((preset) => (
                    <Grid item xs={12} md={4} key={preset.label}>
                      <Paper
                        onClick={() => setFormData((prev) => ({ ...prev, dailyStudyTarget: preset.minutes }))}
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          border: formData.dailyStudyTarget === preset.minutes ? '2px solid #14BF96' : '1px solid var(--border-color)',
                          background: formData.dailyStudyTarget === preset.minutes ? 'rgba(20, 191, 150, 0.08)' : 'var(--bg-surface)',
                          cursor: 'pointer',
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{preset.label}</Typography>
                        <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>{preset.minutes} mins/day</Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>Target XP per day</Typography>
                  <TextField
                    fullWidth
                    type="number"
                    name="xpTarget"
                    value={formData.xpTarget}
                    onChange={handleChange}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Stack>
        );
      case 'notifications':
        return (
          <Card sx={{ borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Notification preferences</Typography>
              <Stack spacing={2}>
                <FormControlLabel
                  control={<Switch checked={formData.streakReminders} onChange={handleChange} name="streakReminders" />}
                  label="Email streak reminders"
                />
                <FormControlLabel
                  control={<Switch checked={formData.leaderboardUpdates} onChange={handleChange} name="leaderboardUpdates" />}
                  label="Leaderboard updates"
                />
                <FormControlLabel
                  control={<Switch checked={formData.weeklySummaries} onChange={handleChange} name="weeklySummaries" />}
                  label="Weekly progress summaries"
                />
              </Stack>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <PageContainer maxWidth="xl">
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" sx={{ color: 'var(--text-secondary)', letterSpacing: 1.6 }}>ACCOUNT</Typography>
        <Typography variant="h3" sx={{ fontWeight: 900 }}>Settings</Typography>
      </Box>

      <Box component="form" onSubmit={handleSave}>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={3}>
            <Paper sx={{ p: 1, borderRadius: 3, background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)', position: 'sticky', top: 24 }}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                orientation={isMobile ? 'horizontal' : 'vertical'}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{
                  minHeight: isMobile ? 64 : 'auto',
                  '& .MuiTabs-flexContainer': {
                    gap: 0.75,
                    flexDirection: isMobile ? 'row' : 'column',
                    alignItems: isMobile ? 'stretch' : 'flex-start',
                  },
                  '& .MuiTabs-indicator': { left: isMobile ? 'auto' : 0, borderRadius: 2, height: 0 },
                }}
              >
                {tabs.map((tab) => (
                  <Tab
                    key={tab.value}
                    value={tab.value}
                    label={tab.label}
                    icon={tab.icon}
                    iconPosition="start"
                    sx={{
                      border: '1px solid transparent',
                      minHeight: 46,
                      px: 1.25,
                      py: 0.75,
                      mr: 0,
                      textTransform: 'none',
                      fontWeight: 700,
                      fontSize: { xs: 12, md: 13 },
                      borderRadius: 2,
                      color: 'var(--text-secondary)',
                      '&.Mui-selected': {
                        background: 'rgba(20, 191, 150, 0.08)',
                        borderColor: 'rgba(20, 191, 150, 0.18)',
                        color: 'var(--text-primary)',
                      },
                      '&:hover': {
                        background: 'rgba(148, 163, 184, 0.05)',
                      },
                    }}
                  />
                ))}
              </Tabs>
            </Paper>
          </Grid>

          <Grid item xs={12} lg={9}>
            {renderTabPanel()}
          </Grid>
        </Grid>

        <Paper
          elevation={0}
          sx={{
            position: 'sticky',
            bottom: 16,
            mt: 3,
            p: 1.5,
            borderRadius: 3,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-soft)',
            backdropFilter: 'blur(12px)',
            zIndex: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>Updates ready to save</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Preferences synced across your learning account</Typography>
            </Box>
            <Button type="submit" variant="contained" startIcon={<Save />} sx={{ borderRadius: 2, px: 3, py: 1.2, textTransform: 'none', fontWeight: 800, width: { xs: '100%', sm: 'auto' } }}>
              Save Changes
            </Button>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={toastOpen}
        autoHideDuration={3500}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setToastOpen(false)} sx={{ minWidth: 260 }}>
          Your settings have been saved successfully!
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default SettingsPage;
