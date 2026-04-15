import { useContext, createContext } from 'react';

export interface ErrorContextValue {
  message: string | null;
  showError: (msg: string) => void;
  clearError: () => void;
}

export const ErrorContext = createContext<ErrorContextValue>({
  message: null,
  showError: () => undefined,
  clearError: () => undefined,
});

const useError = (): ErrorContextValue => useContext(ErrorContext);

export default useError;
