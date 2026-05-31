import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AIModelAnalytics from './pages/AIModelAnalytics';
import ConfigurationPanel from './pages/ConfigurationPanel';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

// Import your 9 brand new screens
import UserProfile from './pages/UserProfile';
import ModelTraining from './pages/ModelTraining';
import Datasets from './pages/Datasets';
import APIKeys from './pages/APIKeys';
import SystemLogs from './pages/SystemLogs';
import Billing from './pages/Billing';
import TeamManagement from './pages/TeamManagement';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';

// Advanced Layout Interceptor 
const MainLayout = ({ children }) => {
  const location = useLocation();
  const authPaths = ['/login', '/register'];
  const isAuthPage = authPaths.includes(location.pathname);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a' }}>
      {/* Dynamic Conditional Rendering */}
      {!isAuthPage && <Sidebar />}
      
      {/* Dynamic Padding allocation depending on state */}
      <div style={{ flex: 1, padding: isAuthPage ? '0' : '2rem', overflowX: 'hidden' }}>
        {children}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <MainLayout>
          <Routes>
            {/* Core Route Architecture */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/ai-models" element={<AIModelAnalytics />} />
            <Route path="/configuration" element={<ConfigurationPanel />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* 9 New High-Performance View Enclaves */}
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/training" element={<ModelTraining />} />
            <Route path="/datasets" element={<Datasets />} />
            <Route path="/api-keys" element={<APIKeys />} />
            <Route path="/logs" element={<SystemLogs />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/team" element={<TeamManagement />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
};

export default App;