import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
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
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import axiosInstance from '../../utils/axiosInstance';

/**
 * Admin Reward Management Component
 * Allows admins to view user rewards and manually award bonuses
 */
const RewardManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rewardDialogOpen, setRewardDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [rewardAmount, setRewardAmount] = useState('');
  const [rewardType, setRewardType] = useState('manual');
  const [rewardDescription, setRewardDescription] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/api/admin/users');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error loading users:', error);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenRewardDialog = (user) => {
    setSelectedUser(user);
    setRewardAmount('');
    setRewardType('manual');
    setRewardDescription('');
    setRewardDialogOpen(true);
  };

  const handleSendReward = async () => {
    if (!selectedUser || !rewardAmount || parseFloat(rewardAmount) <= 0) {
      setError('Please enter a valid reward amount');
      return;
    }

    try {
      setSending(true);
      setError('');

      await axiosInstance.post('/api/rewards/manual', {
        userId: selectedUser._id,
        amount: parseFloat(rewardAmount),
        type: rewardType,
        description: rewardDescription || `Manual reward from admin`,
      });

      setRewardDialogOpen(false);
      loadUsers(); // Reload to show updated XP
      alert('Reward sent successfully!');
    } catch (error) {
      console.error('Error sending reward:', error);
      setError(error.response?.data?.message || 'Failed to send reward');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Calculate level from XP
  const calculateLevel = (totalXP) => {
    return Math.floor(Math.sqrt(totalXP / 100)) + 1;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Reward Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<SendIcon />}
          onClick={() => setRewardDialogOpen(true)}
        >
          Award Reward
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Statistics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AccountBalanceWalletIcon sx={{ fontSize: 40, color: '#FFD700' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total XP Awarded
                  </Typography>
                  <Typography variant="h5">
                    {users.reduce((sum, u) => sum + (u.totalXP || 0), 0).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TrendingUpIcon sx={{ fontSize: 40, color: '#1976d2' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Average Level
                  </Typography>
                  <Typography variant="h5">
                    {users.length > 0
                      ? (users.reduce((sum, u) => sum + calculateLevel(u.totalXP || 0), 0) / users.length).toFixed(1)
                      : 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <EmojiEventsIcon sx={{ fontSize: 40, color: '#9C27B0' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Users with Achievements
                  </Typography>
                  <Typography variant="h5">
                    {users.filter(u => (u.achievements?.length || 0) > 0).length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* User Rewards Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>User</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Total XP</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Level</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Streak</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Achievements</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id} hover>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {user.totalXP?.toLocaleString() || 0}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`Level ${calculateLevel(user.totalXP || 0)}`}
                      color="primary"
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {user.dailyStreak > 0 ? (
                      <Chip
                        label={`${user.dailyStreak} 🔥`}
                        color="secondary"
                        size="small"
                      />
                    ) : (
                      <Typography variant="body2" color="text.secondary">-</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {user.achievements?.length || 0}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<SendIcon />}
                      onClick={() => handleOpenRewardDialog(user)}
                    >
                      Award
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Reward Dialog */}
      <Dialog open={rewardDialogOpen} onClose={() => !sending && setRewardDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Award Reward</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Recipient
              </Typography>
              <Typography variant="h6">{selectedUser.username}</Typography>
              <Typography variant="body2" color="text.secondary">
                Current XP: {selectedUser.totalXP?.toLocaleString() || 0} | Level: {calculateLevel(selectedUser.totalXP || 0)}
              </Typography>
            </Box>
          )}

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Reward Type</InputLabel>
            <Select
              value={rewardType}
              label="Reward Type"
              onChange={(e) => setRewardType(e.target.value)}
            >
              <MenuItem value="manual">Manual Award</MenuItem>
              <MenuItem value="event_bonus">Event Bonus</MenuItem>
              <MenuItem value="achievement">Achievement Bonus</MenuItem>
              <MenuItem value="special">Special Reward</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Reward Amount (XP)"
            type="number"
            value={rewardAmount}
            onChange={(e) => setRewardAmount(e.target.value)}
            sx={{ mb: 2 }}
            required
          />

          <TextField
            fullWidth
            label="Description (Optional)"
            value={rewardDescription}
            onChange={(e) => setRewardDescription(e.target.value)}
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRewardDialogOpen(false)} disabled={sending}>
            Cancel
          </Button>
          <Button
            onClick={handleSendReward}
            variant="contained"
            startIcon={sending ? <CircularProgress size={20} /> : <SendIcon />}
            disabled={sending || !rewardAmount || parseFloat(rewardAmount) <= 0}
          >
            Send Reward
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RewardManagement;

