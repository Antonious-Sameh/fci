import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '@/data/mockUsers.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  const restoreSession = () => {
    try {
      const savedSession = localStorage.getItem('aura_click_session');
      if (savedSession) {
        const parsedUser = JSON.parse(savedSession);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Failed to restore session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRegisteredUsers = () => {
    const users = localStorage.getItem('registered_users');
    return users ? JSON.parse(users) : [];
  };

  const login = (email, password) => {
    const registeredUsers = getRegisteredUsers();
    const allUsers = [...mockUsers, ...registeredUsers];
    
    const foundUser = allUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = {
        email: foundUser.email,
        role: foundUser.role,
        name: foundUser.name,
        loginTime: new Date().toISOString()
      };

      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('aura_click_session', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = (email, password, name, role) => {
    const registeredUsers = getRegisteredUsers();
    const allUsers = [...mockUsers, ...registeredUsers];
    
    if (allUsers.some(u => u.email === email)) {
      return { success: false, error: 'Email already exists' };
    }

    const newUser = { email, password, name, role };
    registeredUsers.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
    
    return login(email, password);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('aura_click_session');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoading, 
      login, 
      register,
      logout, 
      restoreSession,
      isAdmin: user?.role === 'admin' 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);