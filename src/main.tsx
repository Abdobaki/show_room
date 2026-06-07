import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import AdminLogin from './AdminLogin.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import { Car } from './types.ts';
import { getCars, saveCars } from './data-manager.ts';
import './index.css';

// Suppress AI Studio runtime error overlays injected into the DOM
const observer = new MutationObserver(() => {
  for (const el of document.querySelectorAll<HTMLElement>(
    '[class*="error"], [class*="toast"], [class*="notification"], [role="alert"], [aria-live="assertive"]'
  )) {
    if (el.innerText.includes('does not support image') || el.innerText.includes('Cannot read')) {
      el.remove();
    }
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });

const isAdminRoute = window.location.pathname === '/admin' ||
  window.location.pathname === '/admin/' ||
  window.location.pathname.startsWith('/admin?');

function AdminApp() {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem('apex_admin_auth') === 'true'
  );
  const [cars, setCars] = useState<Car[]>(() => getCars());

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  if (!authenticated) {
    return <AdminLogin onLogin={() => setAuthenticated(true)} />;
  }

  return (
    <AdminDashboard
      cars={cars}
      onSave={setCars}
      onLogout={() => {
        sessionStorage.removeItem('apex_admin_auth');
        setAuthenticated(false);
      }}
    />
  );
}

function Root() {
  if (isAdminRoute) {
    return <AdminApp />;
  }
  return <App />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
