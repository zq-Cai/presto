import { useContext, createContext } from 'react';

export interface AuthContextValue {
  token: string | null;
  setToken: (t: string) => void;
  clearToken: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
  token: null,
  setToken: () => undefined,
  clearToken: () => undefined,
});

const useAuth = (): AuthContextValue => useContext(AuthContext);

export default useAuth;
