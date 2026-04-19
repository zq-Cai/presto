import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AuthContextProvider from './context/AuthContext';
import ErrorContextProvider from './context/ErrorContext';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthContextProvider>
      <ErrorContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorContextProvider>
    </AuthContextProvider>
  </StrictMode>,
);
