import React, { useEffect, useState } from 'react';
import { Avatar, List, ListItem, ListItemAvatar, ListItemText, Paper, Typography } from '@mui/material';
import leaderboardService from '../../services/leaderboardService';

const Leaderboard = ({ limit = 10 }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    let mounted = true;
    leaderboardService.fetchTop(limit).then(data => {
      if (mounted) setUsers(data || []);
    }).catch(err => console.error('Leaderboard fetch error', err));
    return () => { mounted = false; };
  }, [limit]);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Leaderboard</Typography>
      <List>
        {users.map((u, idx) => (
          <ListItem key={u._id || u.username} divider>
            <ListItemAvatar>
              <Avatar alt={u.username} src={u.avatar || undefined}>{u.username?.[0]}</Avatar>
            </ListItemAvatar>
            <ListItemText primary={`${idx + 1}. ${u.username}`} secondary={`XP: ${u.totalXP || 0} • Level ${u.level || 1}`} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default Leaderboard;
