import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Productos from './pages/Productos';
import { getCurrentUser, isAuthenticated, logout } from './services/authService';

const App = () => {
  const [user, setUser] = useState(() => getCurrentUser());
  const [page, setPage] = useState('dashboard');

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
    setPage('dashboard');
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setPage('dashboard');
  };

  if (!isAuthenticated() || !user) {
    return <Login onLogin={handleLogin} />;
  }

  const pages = {
    dashboard: <Dashboard user={user} activePage={page} onNavigate={setPage} onLogout={handleLogout} />,
    productos: <Productos user={user} activePage={page} onNavigate={setPage} onLogout={handleLogout} />,
  };

  return pages[page] || pages.dashboard;
};

export default App;
