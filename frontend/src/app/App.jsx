import React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AuthProvider } from '../services/authContext';
import { TopNavBar } from '../components/navigation/TopNavBar';
import { AppRoutes } from './routes';
import '../styles/tokens.css';
import '../styles/global.css';

const Layout = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {!isAdminRoute && <TopNavBar />}
      <div style={{ flex: 1 }}>
        <AppRoutes />
      </div>
      {!isAdminRoute && (
        <footer
          style={{
            borderTop: '1px solid var(--color-soft-stone)',
            padding: 'var(--space-20) 0',
            textAlign: 'center',
            fontSize: '12px',
            color: 'var(--color-muted-grey)',
            backgroundColor: 'var(--color-white)'
          }}
        >
          <div className="container">
            Aasra آسرا — Charity-Based Blood Donation Platform · Donations are always voluntary and free.
          </div>
        </footer>
      )}
    </div>
  );
};

export const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AuthProvider>
  );
};
export default App;
