import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

// Global socket instance to persist across component remounts
let globalSocketInstance = null;
let isInitialized = false;

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    // Use global instance if it exists and is connected
    if (globalSocketInstance && globalSocketInstance.connected) {
      setSocket(globalSocketInstance);
      setConnected(true);
      return;
    }

    // Prevent double initialization
    if (isInitialized || mountedRef.current) {
      return;
    }
    
    isInitialized = true;
    mountedRef.current = true;

    // Initialize socket connection
    const socketUrl = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5001';
    
    const newSocket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 3,
      reconnectionDelayMax: 5000,
      timeout: 20000,
      autoConnect: true,
      forceNew: false // Reuse existing connection if available
    });

    // Store globally to persist across remounts
    globalSocketInstance = newSocket;

    const handleConnect = () => {
      console.log('✅ Socket.IO connected:', newSocket.id);
      setConnected(true);
    };

    const handleDisconnect = (reason) => {
      console.log('❌ Socket.IO disconnected:', reason);
      setConnected(false);
      
      // Don't attempt reconnection on manual disconnect
      if (reason === 'io client disconnect') {
        globalSocketInstance = null;
      }
    };

    const handleError = (error) => {
      console.error('Socket.IO error:', error);
    };

    // Register event listeners
    newSocket.on('connect', handleConnect);
    newSocket.on('disconnect', handleDisconnect);
    newSocket.on('error', handleError);

    setSocket(newSocket);

    // Minimal cleanup - don't disconnect on remount
    return () => {
      // Keep socket alive even if component remounts
      mountedRef.current = false;
    };
  }, []); // Empty deps - only run once

  const joinGroup = (groupId) => {
    const currentSocket = globalSocketInstance || socket;
    if (currentSocket && connected) {
      currentSocket.emit('joinGroup', groupId);
    }
  };

  const leaveGroup = (groupId) => {
    const currentSocket = globalSocketInstance || socket;
    if (currentSocket && connected) {
      currentSocket.emit('leaveGroup', groupId);
    }
  };

  const sendChatMessage = (groupId, userId, username, message) => {
    const currentSocket = globalSocketInstance || socket;
    if (currentSocket && connected) {
      currentSocket.emit('chatMessage', { groupId, userId, username, message });
    }
  };

  const sendSessionUpdate = (groupId, userId, sessionData) => {
    const currentSocket = globalSocketInstance || socket;
    if (currentSocket && connected) {
      currentSocket.emit('sessionUpdate', { groupId, userId, sessionData });
    }
  };

  const value = {
    socket,
    connected,
    joinGroup,
    leaveGroup,
    sendChatMessage,
    sendSessionUpdate
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export default SocketContext;

