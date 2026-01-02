import { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../utils/axiosInstance';

/**
 * Custom hook to manage user messages and notifications
 */
export const useMessages = () => {
  const [messages, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadMessages = useCallback(async () => {
    try {
      const response = await axiosInstance.get('/api/messages');
      const messagesData = response.data.messages || [];
      const unread = response.data.unreadCount || 0;
      
      setMessages(messagesData);
      setUnreadCount(unread);
    } catch (error) {
      console.error('Error loading messages:', error);
      setMessages([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (messageId) => {
    try {
      await axiosInstance.put(`/api/messages/${messageId}/read`);
      setMessages(prev => prev.map(m => 
        m._id === messageId ? { ...m, isRead: true, readAt: new Date() } : m
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking message as read:', error);
      throw error;
    }
  }, []);

  useEffect(() => {
    loadMessages();
    // Refresh messages every 30 seconds
    const interval = setInterval(loadMessages, 30000);
    return () => clearInterval(interval);
  }, [loadMessages]);

  return {
    messages,
    unreadCount,
    loading,
    loadMessages,
    markAsRead,
    refresh: loadMessages,
  };
};

export default useMessages;

