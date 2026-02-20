import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Inicializamos buscando en localStorage
  const [usuarioLogueado, setUsuarioLogueado] = useState(() => {
    return localStorage.getItem('user_session') === 'true';
  });

  const login = (email, password) => {
    if (email === 'gente@gmail.com' && password === 'admin123') {
      setUsuarioLogueado(true);
      localStorage.setItem('user_session', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuarioLogueado(false);
    localStorage.removeItem('user_session');
  };

  return (
    <AuthContext.Provider value={{ usuarioLogueado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);