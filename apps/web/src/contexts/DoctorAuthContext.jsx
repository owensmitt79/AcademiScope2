import React, { createContext, useContext, useState } from 'react';

const DoctorAuthContext = createContext();

export const useDoctorAuth = () => {
  const context = useContext(DoctorAuthContext);
  if (!context) {
    throw new Error('useDoctorAuth must be used within a DoctorAuthProvider');
  }
  return context;
};

export const DoctorAuthProvider = ({ children }) => {
  const [currentDoctor, setCurrentDoctor] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email, password) => {
    // Mock login - just set a local doctor object
    const mockDoctor = {
      id: 'mock-doctor-id',
      email,
      name: email.split('@')[0],
      specialization: 'General Practice',
      verified: true
    };
    setCurrentDoctor(mockDoctor);
    setIsAuthenticated(true);
    return { record: mockDoctor };
  };

  const logout = () => {
    setCurrentDoctor(null);
    setIsAuthenticated(false);
  };

  const signup = async (formData) => {
    // Mock signup - just return a mock doctor object
    const mockDoctor = {
      id: 'mock-doctor-id',
      email: formData.email,
      name: formData.name || formData.email.split('@')[0],
      specialization: formData.specialization || 'General Practice',
      verified: false
    };
    return mockDoctor;
  };

  const value = {
    currentDoctor,
    isAuthenticated,
    isLoading,
    login,
    logout,
    signup
  };

  return (
    <DoctorAuthContext.Provider value={value}>
      {children}
    </DoctorAuthContext.Provider>
  );
};