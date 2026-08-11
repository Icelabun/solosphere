import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingState } from '../ui';

const ProtectedRoute = ({ children }) => {
  const { user, loading, isNewUser } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      const protectedPath = location.pathname;
      const ignoredPaths = ['/login', '/signup', '/auth', '/character-creation'];
      if (!ignoredPaths.includes(protectedPath)) {
        localStorage.setItem('nexora-last-path', protectedPath);
      }
    }
  }, [user, location.pathname]);

  if (loading) return <LoadingState message="Checking your session..." minHeight="100vh" />;
  if (!user) return <Navigate to="/login" replace />;
  if (isNewUser) return <Navigate to="/character-creation" replace />;
  return children;
};

export default ProtectedRoute;
