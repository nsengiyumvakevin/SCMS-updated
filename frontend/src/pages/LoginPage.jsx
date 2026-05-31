import { useState } from 'react';
import axios from 'axios';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:4000/api/auth/login', { username, password });
      onLogin(response.data.token, response.data.username);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-300/40">
        <h1 className="mb-6 text-3xl font-semibold text-slate-900">SCMS Login</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Username</label>
            <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-slate-500 focus:outline-none" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input type="password" className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-slate-500 focus:outline-none" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <button type="submit" className="w-full rounded-xl bg-slate-800 py-3 text-white transition hover:bg-slate-900">Login</button>
        </form>
        <p className="mt-4 text-sm text-slate-500">Use admin / password123 or add a new login in backend.</p>
      </div>
    </div>
  );
};

export default LoginPage;
