import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { api } from './api.js';
import Layout from './Layout.jsx';
import { Loading } from './ui.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Admin from './pages/Admin.jsx';
import Profile from './pages/Profile.jsx';

export default function App() {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [build, setBuild] = useState('');

  useEffect(() => {
    api('/api/auth/me').then((d) => setUser(d.user)).catch(() => setUser(null));
    api('/api/health').then((d) => setBuild(d.build)).catch(() => {});
  }, []);

  if (user === undefined) return <Loading label="Loading your workspace" />;

  const signedOut = (quick) => (user ? <Navigate to="/dashboard" replace /> : <Login key={String(quick)} quick={quick} build={build} onLogin={setUser} />);

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
      <Route path="/login" element={signedOut(false)} />
      <Route path="/quick-login" element={signedOut(true)} />
      <Route element={user ? <Layout user={user} build={build} onLogout={() => setUser(null)} /> : <Navigate to="/login" replace />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/profile/:id" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
