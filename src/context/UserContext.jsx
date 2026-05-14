import { createContext, useState, useEffect } from 'react';

const VALID_ROLES = ['admin', 'student', 'guest'];
const LS_KEY = 'app_user';

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (userData) => {
    setError(null);

    if (!userData.name?.trim()) {
      setError('El nombre es obligatorio');
      return;
    }
    if (!userData.email?.trim()) {
      setError('El email es obligatorio');
      return;
    }
    if (!VALID_ROLES.includes(userData.role)) {
      setError('Rol inválido');
      return;
    }

    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1200));

    // simulate random auth failure ~10%
    if (Math.random() < 0.1) {
      setIsLoading(false);
      setError('Fallo simulado de autenticación. Intenta de nuevo.');
      return;
    }

    setUser(userData);
    localStorage.setItem(LS_KEY, JSON.stringify(userData));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem(LS_KEY);
  };

  const isAuthenticated = !!user;

  return (
    <UserContext.Provider value={{ user, login, logout, isLoading, error, isAuthenticated }}>
      {children}
    </UserContext.Provider>
  );
}
