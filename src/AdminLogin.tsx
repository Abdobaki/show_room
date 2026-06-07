/// <reference types="vite/client" />
import React, { useState } from 'react';
import { Shield, Eye, EyeOff } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

const ADMIN_USER = import.meta.env.VITE_ADMIN_USER || 'admin';
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'apex2024';

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Both fields are required.');
      return;
    }

    if (username !== ADMIN_USER || password !== ADMIN_PASS) {
      setError('Invalid credentials. Access denied.');
      return;
    }

    sessionStorage.setItem('apex_admin_auth', 'true');
    onLogin();
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-950/40 border border-red-900/50 mb-5">
            <Shield className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white uppercase">
            APEX <span className="text-red-600">LUXE</span>
          </h1>
          <p className="text-[10px] text-zinc-500 font-mono tracking-widest mt-2 uppercase">
            Administration Console
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 block">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoFocus
              className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white px-4 py-3 rounded-none focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white px-4 py-3 rounded-none focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-600 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-[11px] text-red-500 font-medium text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-3.5 transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <p className="text-[9px] text-zinc-700 text-center mt-8 font-mono">
          Authorized personnel only. All access is logged.
        </p>
      </div>
    </div>
  );
}
