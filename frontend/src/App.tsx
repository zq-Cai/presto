import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import EditorPage from './pages/EditorPage';
import PreviewPage from './pages/PreviewPage';
import ErrorPopup from './components/ErrorPopup';

interface ProtectedRouteProps {
  element: React.ReactElement;
}

const ProtectedRoute = ({ element }: ProtectedRouteProps): React.ReactElement => {
  const { token } = useAuth();
  return token ? element : <Navigate to="/login" replace />;
};

const App = (): React.ReactElement => (
  <>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={<ProtectedRoute element={<DashboardPage />} />}
      />
      <Route
        path="/presentation/:id/:slide"
        element={<ProtectedRoute element={<EditorPage />} />}
      />
      <Route path="/preview/:id/:slide" element={<PreviewPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <ErrorPopup />
  </>
);

export default App;
