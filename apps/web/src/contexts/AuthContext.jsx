import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    // Mock login - just set a local user object
    const mockUser = {
      id: 'mock-user-id',
      email,
      name: email.split('@')[0],
      role: 'user'
    };
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const register = async (email, password, name) => {
    // Mock registration - just set a local user object
    const mockUser = {
      id: 'mock-user-id',
      email,
      name: name || email.split('@')[0],
      role: 'user'
    };
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    role: user?.role || 'user',
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};