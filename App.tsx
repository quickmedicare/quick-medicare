import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { EnquiryPopup } from './components/EnquiryPopup';
import { Home } from './pages/Home';
import { Doctors } from './pages/Doctors';
import { Hospitals } from './pages/Hospitals';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { HospitalDashboard } from './pages/HospitalDashboard';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { User } from './types';

const App: React.FC = () => {
  const [path, setPath] = useState(window.location.hash.slice(1) || '/');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in from previous session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    const handleHashChange = () => {
      const currentHash = window.location.hash.slice(1) || '/';
      setPath(currentHash);
    };

    // Ensure hash exists on load
    if (!window.location.hash) {
      window.location.hash = '#/';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (user.role === 'hospital') {
      window.location.hash = '/hospital-dashboard';
    } else {
      window.location.hash = '/doctor-dashboard';
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    window.location.hash = '/';
  };

  const renderContent = () => {
    switch (path) {
      case '/': return <Home />;
      case '/doctors': return <Doctors />;
      case '/hospitals': return <Hospitals />;
      case '/about': return <About />;
      case '/blog': return <Blog />;
      case '/contact': return <Contact />;
      case '/login': return <Login onLogin={handleLogin} />;
      case '/register': return <Register onLogin={handleLogin} />;
      case '/hospital-dashboard': return <HospitalDashboard />;
      case '/doctor-dashboard': return <DoctorDashboard />;
      default: return <Home />;
    }
  };

  return (
    <Layout currentPath={path} currentUser={currentUser} onLogout={handleLogout}>
      {renderContent()}
      <EnquiryPopup />
    </Layout>
  );
};

export default App;
