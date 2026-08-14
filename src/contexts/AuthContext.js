import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const MOCK_USER = {
  id: 'user-1',
  fullName: 'Nexora Learner',
  email: 'student@nexora.com',
  rank: 'Novice',
  level: 4,
  totalXP: 620,
  coins: 390,
  inventory: {
    dungeonKeys: 2,
    streakFreeze: 1,
    healingPotion: 1,
  },
  photoURL: '',
  gradeLevel: 'Grade 11',
  stream: 'Natural Science',
  selectedSubjects: ['Mathematics', 'Physics', 'Biology'],
  dateOfBirth: '2007-05-15',
  avatar: 'Code Wizard',
  primaryGoal: 'National Exam Prep',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('nexora-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async ({ email, password, remember = true }) => {
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const sessionUser = {
      ...MOCK_USER,
      email,
      displayName: MOCK_USER.fullName,
      role: 'student',
      profileComplete: true,
    };

    setUser(sessionUser);
    if (remember) {
      localStorage.setItem('nexora-user', JSON.stringify(sessionUser));
    }
    return sessionUser;
  };

  const signup = async ({ fullName, email, password, ...profileData }) => {
    if (!fullName || !email || !password) {
      throw new Error('All fields are required.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const sessionUser = {
      id: 'new-user',
      fullName,
      displayName: fullName,
      email,
      rank: 'Apprentice',
      level: 1,
      totalXP: 0,
      coins: 100,
      inventory: {
        dungeonKeys: 1,
        streakFreeze: 0,
        healingPotion: 1,
      },
      photoURL: '',
      role: 'student',
      gradeLevel: profileData.gradeLevel || 'Grade 9',
      stream: profileData.stream || 'Natural Science',
      selectedSubjects: profileData.selectedSubjects || ['Mathematics'],
      dateOfBirth: profileData.dateOfBirth || '',
      avatar: profileData.avatar || 'Code Wizard',
      primaryGoal: profileData.primaryGoal || 'National Exam Prep',
      preferredSubjects: profileData.selectedSubjects || ['Mathematics'],
      profileComplete: true,
    };

    setUser(sessionUser);
    localStorage.setItem('nexora-user', JSON.stringify(sessionUser));
    return sessionUser;
  };

  const logout = async () => {
    localStorage.removeItem('nexora-user');
    setUser(null);
  };

  const updateUser = async (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('nexora-user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const value = {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isNewUser: !!user && user.profileComplete === false,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;