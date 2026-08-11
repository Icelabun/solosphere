import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControlLabel,
  Checkbox,
  Chip,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Snackbar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import LogoutIcon from '@mui/icons-material/Logout';
import PeopleIcon from '@mui/icons-material/People';
import HistoryIcon from '@mui/icons-material/History';
import MessageIcon from '@mui/icons-material/Message';
import SendIcon from '@mui/icons-material/Send';
import RefreshIcon from '@mui/icons-material/Refresh';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CircleIcon from '@mui/icons-material/Circle';
import QuizIcon from '@mui/icons-material/Quiz';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import QuizMonitoring from './QuizMonitoring';
import RewardManagement from './RewardManagement';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: theme.spacing(1.5),
  border: '1px solid #e0e0e0'
}));

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Message dialog state
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messageSubject, setMessageSubject] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [isAnnouncement, setIsAnnouncement] = useState(false);
  const [sending, setSending] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    // Check if admin is logged in
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/admin');
      return;
    }

    // Set admin token for API calls
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${adminToken}`;
    
    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load dashboard stats
      const statsRes = await axiosInstance.get('/api/admin/dashboard');
      setStats(statsRes.data.stats);

      // Load users
      const usersRes = await axiosInstance.get('/api/admin/users');
      setUsers(usersRes.data.users);

      // Load online users
      const onlineRes = await axiosInstance.get('/api/admin/online-users');
      setOnlineUsers(onlineRes.data.onlineUsers);

      // Load activities
      const activitiesRes = await axiosInstance.get('/api/admin/activities');
      setActivities(activitiesRes.data.activities);

    } catch (error) {
      console.error('Error loading dashboard:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('admin');
        navigate('/admin');
      }
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    navigate('/admin');
  };

  const handleSendMessage = async () => {
    try {
      setSending(true);
      
      await axiosInstance.post('/api/admin/messages', {
        to: isAnnouncement ? null : (Array.isArray(selectedUser) ? selectedUser : [selectedUser]),
        subject: messageSubject,
        content: messageContent,
        isAnnouncement
      });

      setMessageDialogOpen(false);
      setMessageSubject('');
      setMessageContent('');
      setSelectedUser(null);
      setIsAnnouncement(false);
      
      // Reload data
      loadDashboardData();
      
      setSnackbar({
        open: true,
        message: isAnnouncement ? 'Announcement sent to all users!' : 'Message sent successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Error sending message:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to send message',
        severity: 'error',
      });
    } finally {
      setSending(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
  };

  if (loading && !stats) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <Paper sx={{ bgcolor: '#1976d2', color: 'white', p: 2, mb: 3, boxShadow: 2 }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <AdminPanelSettingsIcon sx={{ fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Admin Dashboard
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                startIcon={<RefreshIcon />}
                onClick={loadDashboardData}
                disabled={loading}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
              >
                Logout
              </Button>
            </Box>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="xl" sx={{ pb: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PeopleIcon sx={{ fontSize: 40, color: '#1976d2' }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {stats?.totalUsers || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Users
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={4}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <CircleIcon sx={{ fontSize: 40, color: '#4caf50' }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {onlineUsers.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Online Users
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={4}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <HistoryIcon sx={{ fontSize: 40, color: '#ff9800' }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {stats?.recentActivities || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Recent Activities (24h)
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs 
            value={currentTab} 
            onChange={handleTabChange}
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab icon={<PeopleIcon />} label="Users" />
            <Tab icon={<HistoryIcon />} label="Activities" />
            <Tab icon={<MessageIcon />} label="Messages" />
            <Tab icon={<QuizIcon />} label="Quiz Monitor" />
            <Tab icon={<AccountBalanceWalletIcon />} label="Rewards" />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        {currentTab === 0 && (
          <StyledCard>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  All Registered Users
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<SendIcon />}
                  onClick={() => {
                    setSelectedUser(null);
                    setIsAnnouncement(false);
                    setMessageDialogOpen(true);
                  }}
                  sx={{ bgcolor: '#1976d2' }}
                >
                  Send Message
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Date Joined</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user._id} hover>
                        <TableCell>{user.username}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Chip 
                            label={user.userType} 
                            color={user.userType === 'teacher' ? 'primary' : 'default'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {user.isOnline ? (
                            <Chip 
                              icon={<CircleIcon sx={{ color: '#4caf50', fontSize: 12 }} />}
                              label="Online" 
                              color="success"
                              size="small"
                            />
                          ) : (
                            <Chip label="Offline" color="default" size="small" />
                          )}
                        </TableCell>
                        <TableCell>{formatDate(user.createdAt)}</TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<SendIcon />}
                            onClick={() => {
                              setSelectedUser(user._id);
                              setIsAnnouncement(false);
                              setMessageDialogOpen(true);
                            }}
                          >
                            Message
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </StyledCard>
        )}

        {currentTab === 1 && (
          <StyledCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                User Activities
              </Typography>
              <TableContainer sx={{ maxHeight: 600 }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell sx={{ fontWeight: 'bold' }}>User</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Activity Type</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Timestamp</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {activities.map((activity) => (
                      <TableRow key={activity._id} hover>
                        <TableCell>
                          {activity.userId?.username || 'Unknown'} 
                          <br />
                          <Typography variant="caption" color="text.secondary">
                            {activity.userId?.email || ''}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={activity.activityType} 
                            size="small"
                            color={
                              activity.activityType === 'login' ? 'success' :
                              activity.activityType === 'registration' ? 'primary' :
                              'default'
                            }
                          />
                        </TableCell>
                        <TableCell>{activity.description}</TableCell>
                        <TableCell>{formatDate(activity.timestamp)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </StyledCard>
        )}

        {currentTab === 2 && (
          <StyledCard>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Send Message
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<SendIcon />}
                  onClick={() => {
                    setSelectedUser(null);
                    setIsAnnouncement(false);
                    setMessageDialogOpen(true);
                  }}
                  sx={{ bgcolor: '#1976d2' }}
                >
                  New Message
                </Button>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Use the "New Message" button to send messages to users or create announcements.
              </Typography>
            </CardContent>
          </StyledCard>
        )}

        {currentTab === 3 && (
          <QuizMonitoring />
        )}

        {currentTab === 4 && (
          <RewardManagement />
        )}

        {/* Message Dialog */}
        <Dialog 
          open={messageDialogOpen} 
          onClose={() => !sending && setMessageDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Send Message</DialogTitle>
          <DialogContent>
            <FormControlLabel
              control={
                <Checkbox
                  checked={isAnnouncement}
                  onChange={(e) => setIsAnnouncement(e.target.checked)}
                />
              }
              label="Send as announcement to all users"
              sx={{ mb: 2 }}
            />

            {!isAnnouncement && (
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Select User(s)</InputLabel>
                <Select
                  multiple
                  value={Array.isArray(selectedUser) ? selectedUser : (selectedUser ? [selectedUser] : [])}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  renderValue={(selected) => {
                    const selectedUsers = users.filter(u => selected.includes(u._id));
                    return selectedUsers.map(u => u.username).join(', ');
                  }}
                >
                  {users.map((user) => (
                    <MenuItem key={user._id} value={user._id}>
                      {user.username} ({user.email})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            <TextField
              fullWidth
              label="Subject"
              value={messageSubject}
              onChange={(e) => setMessageSubject(e.target.value)}
              required
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Message Content"
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              required
              multiline
              rows={4}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setMessageDialogOpen(false)} disabled={sending}>
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              variant="contained"
              startIcon={sending ? <CircularProgress size={20} /> : <SendIcon />}
              disabled={sending || !messageSubject || !messageContent || (!isAnnouncement && (!selectedUser || (Array.isArray(selectedUser) && selectedUser.length === 0)))}
            >
              {isAnnouncement ? 'Send Announcement' : 'Send Message'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default AdminDashboard;

