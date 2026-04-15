import React, { useState } from 'react';
import { ErrorContext } from '../hooks/useError';

interface Props {
  children: React.ReactNode;
}

const ErrorContextProvider = ({ children }: Props): React.ReactElement => {
  const [message, setMessage] = useState<string | null>(null);

  const showError = (msg: string): void => setMessage(msg);
  const clearError = (): void => setMessage(null);

  return (
    <ErrorContext.Provider value={{ message, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  );
};

export default ErrorContextProvider;
