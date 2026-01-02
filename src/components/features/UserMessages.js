import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  IconButton,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MailIcon from '@mui/icons-material/Mail';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import AnnouncementIcon from '@mui/icons-material/Announcement';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useMessages } from '../../hooks/useMessages';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2)
}));

const UserMessages = () => {
  const { messages, unreadCount, loading, markAsRead, refresh } = useMessages();
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleMessageClick = async (message) => {
    setSelectedMessage(message);
    setDialogOpen(true);

    // Mark as read if unread
    if (!message.isRead) {
      try {
        await markAsRead(message._id);
      } catch (error) {
        console.error('Error marking message as read:', error);
      }
    }
  };

  if (loading) {
    return (
      <StyledPaper>
        <Typography>Loading messages...</Typography>
      </StyledPaper>
    );
  }

  return (
    <Box>
      <StyledPaper sx={{ bgcolor: '#1976d2', color: 'white', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <MailIcon />
            <Typography variant="h6">
              Messages
              {unreadCount > 0 && (
                <Badge badgeContent={unreadCount} color="error" sx={{ ml: 2 }}>
                  <MailIcon />
                </Badge>
              )}
            </Typography>
          </Box>
          <IconButton 
            onClick={refresh} 
            sx={{ color: 'white' }}
            size="small"
          >
            <RefreshIcon />
          </IconButton>
        </Box>
      </StyledPaper>

      {unreadCount > 0 && (
        <Alert severity="info" sx={{ mb: 2 }}>
          You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''} from administrators
        </Alert>
      )}

      {messages.length === 0 ? (
        <StyledPaper>
          <Typography color="text.secondary" align="center" py={4}>
            No messages yet
          </Typography>
        </StyledPaper>
      ) : (
        <List>
          {messages.map((message) => (
            <StyledPaper key={message._id} sx={{ mb: 1, cursor: 'pointer' }} onClick={() => handleMessageClick(message)}>
              <ListItem>
                <ListItemIcon>
                  {message.isAnnouncement ? (
                    <AnnouncementIcon color="warning" />
                  ) : message.isRead ? (
                    <MarkEmailReadIcon />
                  ) : (
                    <MailIcon color="primary" />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: message.isRead ? 'normal' : 'bold' }}>
                        {message.subject}
                      </Typography>
                      {!message.isRead && (
                        <Chip label="New" color="primary" size="small" />
                      )}
                      {message.isAnnouncement && (
                        <Chip label="Announcement" color="warning" size="small" />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        From: {message.from?.name || 'Administrator'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(message.createdAt).toLocaleString()}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
            </StyledPaper>
          ))}
        </List>
      )}

      {/* Message Detail Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedMessage && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {selectedMessage.isAnnouncement && <AnnouncementIcon color="warning" />}
                {selectedMessage.subject}
              </Box>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  From: {selectedMessage.from?.name || 'Administrator'} ({selectedMessage.from?.email || 'admin@studysphere.com'})
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Date: {new Date(selectedMessage.createdAt).toLocaleString()}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {selectedMessage.content}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDialogOpen(false)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default UserMessages;

