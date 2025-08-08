import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [username, setUserName] = useState(localStorage.getItem('username') || null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

  const login = (newToken, username) => {
    setToken(newToken);
    setUserName(username);
    setIsLoggedIn(true);
    localStorage.setItem('token', newToken);
    localStorage.setItem('username', username);
  };

  const logout = () => {
    setToken(null);
    setUserName(null);
    setIsLoggedIn(false);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  useEffect(() => {
    // Update axios token for tasksAxiosLogin
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
  }, [token, username]);

  return (
    <AuthContext.Provider value={{ token, isLoggedIn, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};