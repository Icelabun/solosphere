import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Box,
  Divider,
  Badge,
  Container,
  Menu,
  Avatar,
  Tooltip,
  MenuItem,
  Paper,
  InputBase,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home,
  Dashboard,
  Book,
  Forum,
  Person,
  School,
  LocalLibrary,
  SmartToy,
  Analytics,
  EmojiEvents,
  Group,
  Assignment,
  Notifications,
  ExitToApp as LogoutIcon,
  Settings as SettingsIcon,
  Search,
  ExpandMore,
  LocalFireDepartment,
  Star,
  WbSunny,
  DarkMode,
  MenuBook,
} from '@mui/icons-material';

import { useStats } from '../../contexts/StatsContext';
import { useGameState } from '../../contexts/GameStateContext';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeModeContext';
import { useMessages } from '../../hooks/useMessages';
import { styled } from '@mui/material/styles';
import SettingsDrawer from './SettingsDrawer';
import MailIcon from '@mui/icons-material/Mail';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#FF4C4C',
    color: '#fff',
    boxShadow: '0 0 10px rgba(255, 76, 76, 0.5)',
  },
}));

const GlowingIcon = styled(ListItemIcon)(({ theme }) => ({
  color: theme.palette.primary.main,
  '& .MuiSvgIcon-root': {
    filter: 'drop-shadow(0 0 2px rgba(76, 170, 255, 0.5))',
  },
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
  margin: '4px 8px',
  borderRadius: '8px',
  '&:hover': {
    backgroundColor: 'rgba(76, 170, 255, 0.1)',
    '& .MuiListItemIcon-root': {
      '& .MuiSvgIcon-root': {
        transform: 'scale(1.1)',
        filter: 'drop-shadow(0 0 4px rgba(76, 170, 255, 0.8))',
      },
    },
  },
  transition: 'all 0.3s ease',
}));

const RankBadge = styled(Box)(({ theme }) => ({
  padding: '4px 12px',
  borderRadius: '16px',
  background: 'linear-gradient(45deg, #FF4C4C 30%, #FF8E53 90%)',
  color: '#fff',
  boxShadow: '0 0 10px rgba(255, 76, 76, 0.5)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
}));

const NavButton = styled(Button)(({ theme }) => ({
  borderRadius: '8px',
  padding: '6px 12px',
  color: '#fff',
  '&:hover': {
    backgroundColor: 'rgba(76, 170, 255, 0.1)',
    '& .MuiSvgIcon-root': {
      transform: 'scale(1.1)',
      filter: 'drop-shadow(0 0 4px rgba(76, 170, 255, 0.8))',
    },
  },
  '& .MuiSvgIcon-root': {
    transition: 'all 0.3s ease',
  },
  [theme.breakpoints.down('lg')]: {
    minWidth: 'auto',
    padding: '6px 8px',
    '& .MuiButton-startIcon': {
      margin: 0,
    },
    '& .MuiButton-endIcon': {
      margin: 0,
    },
  },
  [theme.breakpoints.down('md')]: {
    '& .MuiButton-startIcon': {
      margin: 0,
    },
    '& .MuiTypography-root': {
      display: 'none',
    },
  },
}));

const mainMenuItems = [
  { text: 'Tasks', icon: <School />, path: '/study-dungeon' },
  { text: 'AI Assistant', icon: <SmartToy />, path: '/ai-tutor' },
  { text: 'Progress', icon: <Analytics />, path: '/analytics' },
];

const navLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Dungeon', href: '/study-dungeon' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'Profile', href: '/profile' },
];

const allMenuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', category: 'Navigation' },
  { text: 'Study Dungeon', icon: <School />, path: '/dungeon', category: 'Navigation' },
  { text: 'Subjects & Curriculum', icon: <Book />, path: '/subjects', category: 'Navigation' },
  { text: 'Leaderboard & Ranks', icon: <EmojiEvents />, path: '/leaderboard', category: 'Navigation' },
  { text: 'Reward Shop & Inventory', icon: <Assignment />, path: '/shop', category: 'Navigation' },
  { text: 'User Profile & Settings', icon: <Person />, path: '/settings', category: 'Navigation' },
  { text: 'Resources', icon: <LocalLibrary />, path: '/study-materials', category: 'Productivity' },
  { text: 'Flashcards', icon: <Book />, path: '/flashcards', category: 'Productivity' },
  { text: 'Community', icon: <Forum />, path: '/forum', category: 'Social' },
  { text: 'Friends', icon: <Group />, path: '/social', category: 'Social' },
  { text: 'AI Assistant', icon: <SmartToy />, path: '/ai-tutor', category: 'Tools' },
  { text: 'Progress', icon: <Analytics />, path: '/analytics', category: 'Tools' },
  { text: 'Goals', icon: <Assignment />, path: '/quests', category: 'Goals' },
  { text: 'Milestones', icon: <EmojiEvents />, path: '/achievements', category: 'Goals' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { gameState } = useGameState();
  const { mode, toggleTheme } = useThemeMode();
  const navigate = useNavigate();
  const { unreadCount } = useMessages();
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const { stats } = useStats();
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [courseMenuAnchor, setCourseMenuAnchor] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  const location = useLocation();

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCourseMenuOpen = (event) => {
    setCourseMenuAnchor(event.currentTarget);
  };

  const handleCourseMenuClose = () => {
    setCourseMenuAnchor(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth');
    } catch (error) {
      alert('Failed to log out. Please try again.');
      console.error('Failed to log out:', error);
    }
  };

  const drawer = (
    <Box sx={{ 
      bgcolor: 'background.default',
      height: '100%',
      background: 'linear-gradient(180deg, #0A1929 0%, #132F4C 100%)',
    }}>
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        alignItems: 'center',
        borderBottom: '1px solid rgba(76, 170, 255, 0.2)',
      }}>
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#4CAAFF',
            textShadow: '0 0 10px rgba(76, 170, 255, 0.5)',
            fontWeight: 'bold',
          }}
        >
          NEXORA
        </Typography>
      </Box>

      {Object.entries(
        allMenuItems.reduce((acc, item) => {
          if (!acc[item.category]) {
            acc[item.category] = [];
          }
          acc[item.category].push(item);
          return acc;
        }, {})
      ).map(([category, items], categoryIndex) => (
        <React.Fragment key={category}>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              color: 'rgba(76, 170, 255, 0.8)',
              px: 3,
              pt: 2,
              pb: 1,
              fontWeight: 'bold',
            }}
          >
            {category}
          </Typography>
          <List>
            {items.map((item) => (
              <StyledListItem
                key={item.text}
                component={RouterLink}
                to={item.path}
                onClick={handleDrawerToggle}
                button
                aria-current={location?.pathname?.startsWith(item.path) ? 'page' : undefined}
              >
                <GlowingIcon sx={{ minWidth: 40 }}>{item.icon}</GlowingIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    '& .MuiListItemText-primary': {
                      color: '#fff',
                      fontWeight: 500,
                    },
                  }}
                />
              </StyledListItem>
            ))}
          </List>
          {categoryIndex < Object.entries(allMenuItems).length - 1 && (
            <Divider sx={{ 
              my: 1,
              borderColor: 'rgba(76, 170, 255, 0.2)',
              boxShadow: '0 0 5px rgba(76, 170, 255, 0.1)',
            }} />
          )}
        </React.Fragment>
      ))}
      <List>
        <ListItem
          onClick={handleLogout}
        >
          <ListItemIcon sx={{ color: 'rgba(255, 76, 76, 0.7)' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText 
            primary="Logout"
            sx={{
              '& .MuiListItemText-primary': {
                color: '#fff',
              },
            }}
          />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      sx={{
        background: mode === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)',
        color: 'var(--text-primary)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 76, gap: 2, px: { xs: 1, md: 0 } }}>
          <IconButton
            edge="start"
            onClick={handleDrawerToggle}
            aria-label="open navigation"
            sx={{ display: { xs: 'flex', md: 'none' }, color: 'var(--text-primary)' }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0, flexShrink: 0 }}>
            <Box
              component={RouterLink}
              to={user ? '/dashboard' : '/'}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                color: 'var(--text-primary)',
                fontWeight: 900,
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  background: 'linear-gradient(135deg, #14BF96, #1865F2)',
                  color: '#fff',
                  boxShadow: '0 8px 16px rgba(20, 191, 150, 0.25)',
                }}
              >
                <MenuBook fontSize="small" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '0.08em' }}>
                NEXORA
              </Typography>
            </Box>
          </Box>

          {!isTablet && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1, minWidth: 0 }}>
              <Button
                onClick={handleCourseMenuOpen}
                variant="contained"
                startIcon={<School />}
                endIcon={<ExpandMore />}
                sx={{
                  background: 'linear-gradient(135deg, #14BF96 0%, #1865F2 100%)',
                  borderRadius: 2,
                  px: 1.75,
                  py: 0.9,
                  textTransform: 'none',
                  fontWeight: 700,
                  boxShadow: 'none',
                }}
              >
                Explore Courses
              </Button>
              <Menu
                anchorEl={courseMenuAnchor}
                open={Boolean(courseMenuAnchor)}
                onClose={handleCourseMenuClose}
                PaperProps={{ sx: { mt: 1, minWidth: 260, borderRadius: 2 } }}
              >
                <MenuItem disabled sx={{ opacity: 1, fontWeight: 800 }}>Natural Science Stream</MenuItem>
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'IT'].map((course) => (
                  <MenuItem key={course} onClick={handleCourseMenuClose}>
                    {course}
                  </MenuItem>
                ))}
                <Divider />
                <MenuItem disabled sx={{ opacity: 1, fontWeight: 800 }}>Social Science Stream</MenuItem>
                {['History', 'Geography', 'Economics', 'Civics', 'English'].map((course) => (
                  <MenuItem key={course} onClick={handleCourseMenuClose}>
                    {course}
                  </MenuItem>
                ))}
              </Menu>

              <Paper
                elevation={0}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  flex: 1,
                  maxWidth: 420,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 2,
                  border: '1px solid var(--border-color)',
                  background: mode === 'dark' ? 'rgba(30, 41, 59, 0.7)' : 'rgba(247, 249, 250, 0.9)',
                }}
              >
                <Search sx={{ color: 'var(--text-secondary)', fontSize: 18 }} />
                <InputBase
                  placeholder="Search topics…"
                  fullWidth
                  sx={{ color: 'var(--text-primary)', fontSize: 14 }}
                />
              </Paper>
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, ml: 'auto', minWidth: 0 }}>
            {user ? (
              <>
                <Paper
                  elevation={0}
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.25,
                    py: 0.6,
                    borderRadius: 999,
                    background: 'rgba(255, 184, 0, 0.12)',
                    border: '1px solid rgba(255, 184, 0, 0.2)',
                    color: '#FFB800',
                  }}
                >
                  <LocalFireDepartment fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {gameState?.dailyStreak ?? stats.dailyStreak ?? 5} Days
                  </Typography>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.25,
                    py: 0.6,
                    borderRadius: 999,
                    background: 'rgba(20, 191, 150, 0.12)',
                    border: '1px solid rgba(20, 191, 150, 0.2)',
                    color: '#14BF96',
                  }}
                >
                  <Star fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {gameState?.totalXP ?? stats.totalXP ?? 1250} XP
                  </Typography>
                </Paper>
              </>
            ) : null}

            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton
                onClick={toggleTheme}
                aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                sx={{
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 2,
                }}
              >
                {mode === 'dark' ? <WbSunny /> : <DarkMode />}
              </IconButton>
            </Tooltip>

            {!user ? (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button component={RouterLink} to="/login" variant="text" sx={{ color: 'var(--text-primary)', textTransform: 'none', fontWeight: 700 }}>Sign In</Button>
                <Button component={RouterLink} to="/signup" variant="contained" sx={{ textTransform: 'none', fontWeight: 700 }}>Sign Up</Button>
              </Box>
            ) : (
              <>
                <Tooltip title="Notifications">
                  <StyledBadge badgeContent={unreadCount > 0 ? unreadCount : null} color="error">
                    <IconButton sx={{ color: 'var(--text-primary)' }} onClick={() => navigate('/dashboard')}>
                      {unreadCount > 0 ? <MailIcon /> : <Notifications />}
                    </IconButton>
                  </StyledBadge>
                </Tooltip>

                <Tooltip title="Profile menu">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar
                      alt={user?.displayName || user?.fullName || 'User'}
                      src={user?.photoURL}
                      sx={{
                        width: 36,
                        height: 36,
                        border: '2px solid',
                        borderColor: 'primary.main',
                        background: 'linear-gradient(135deg, #14BF96, #1865F2)',
                      }}
                    />
                  </IconButton>
                </Tooltip>
                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  PaperProps={{ sx: { mt: 1.2, minWidth: 180, borderRadius: 2 } }}
                >
                  <MenuItem onClick={() => { navigate('/profile'); handleCloseUserMenu(); }}>
                    Profile
                  </MenuItem>
                  <MenuItem onClick={() => { navigate('/settings'); handleCloseUserMenu(); }}>
                    Settings
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={() => { handleLogout(); handleCloseUserMenu(); }}>
                    <Typography sx={{ color: 'error.main' }}>Sign Out</Typography>
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>

      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { width: 280, border: 'none', boxShadow: '4px 0 20px rgba(0, 0, 0, 0.2)' } }}
      >
        {drawer}
      </Drawer>

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        themeMode={mode}
        toggleTheme={toggleTheme}
        user={user}
        onProfileSave={() => {}}
      />
    </AppBar>
  );
};

export default Navbar;
