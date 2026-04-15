import React, { useState } from 'react';
import { AuthContext } from '../hooks/useAuth';

interface Props {
  children: React.ReactNode;
}

const AuthContextProvider = ({ children }: Props): React.ReactElement => {
  const [token, setTokenState] = useState<string | null>(
    () => localStorage.getItem('presto_token'),
  );

  const setToken = (t: string): void => {
    localStorage.setItem('presto_token', t);
    setTokenState(t);
  };

  const clearToken = (): void => {
    localStorage.removeItem('presto_token');
    setTokenState(null);
  };

  return (
    <AuthContext.Provider value={{ token, setToken, clearToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
