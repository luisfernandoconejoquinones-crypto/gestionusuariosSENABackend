import { useState } from 'react';
import { AuthContext } from './useAuth';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('tokenAcceso') || null);
  const [usuario, setUsuario] = useState(() => {
    const savedUser = localStorage.getItem('usuario');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const iniciarSesion = (tokenAcceso, datosUsuario) => {
    localStorage.setItem('tokenAcceso', tokenAcceso);
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
    setToken(tokenAcceso);
    setUsuario(datosUsuario);
  };

  const cerrarSesion = () => {
    localStorage.removeItem('tokenAcceso');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        usuario,
        isAuthenticated: Boolean(token && usuario),
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};