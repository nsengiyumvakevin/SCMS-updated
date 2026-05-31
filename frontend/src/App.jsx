import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import SupplierPage from './pages/SupplierPage';
import ShipmentPage from './pages/ShipmentPage';
import ShipmentsPage from './pages/ShipmentsPage';
import ReportsPage from './pages/ReportsPage';

function App() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('scms_token') || '');
  const [username, setUsername] = useState(localStorage.getItem('scms_user') || '');

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogin = (newToken, user) => {
    setToken(newToken);
    setUsername(user);
    localStorage.setItem('scms_token', newToken);
    localStorage.setItem('scms_user', user);
    navigate('/supplier');
  };

  const handleLogout = () => {
    setToken('');
    setUsername('');
    localStorage.removeItem('scms_token');
    localStorage.removeItem('scms_user');
    navigate('/login');
  };

  if (!token) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar username={username} onLogout={handleLogout} />
      <main className="mx-auto max-w-6xl p-4">
        <Routes>
          <Route path="/supplier" element={<SupplierPage token={token} />} />
          <Route path="/shipment" element={<ShipmentPage token={token} />} />
          <Route path="/shipments" element={<ShipmentsPage token={token} />} />
          <Route path="/reports" element={<ReportsPage token={token} />} />
          <Route path="*" element={<SupplierPage token={token} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
