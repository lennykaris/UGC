// Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AlertCircle, Lock, Mail } from 'lucide-react';
import { dbService } from '../services/db';

export default function Login({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const profile = await dbService.auth.signIn(email, password);
      onLoginSuccess(profile);
      
      // Redirect based on role
      if (profile.role === 'admin') {
        navigate('/admin');
      } else if (profile.role === 'brand') {
        navigate('/brand');
      } else {
        navigate('/creator');
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  // Quick sign in for testing
  const handleQuickLogin = async (quickEmail) => {
    setError('');
    setLoading(true);
    try {
      const profile = await dbService.auth.signIn(quickEmail, 'password123');
      onLoginSuccess(profile);
      if (profile.role === 'admin') {
        navigate('/admin');
      } else if (profile.role === 'brand') {
        navigate('/brand');
      } else {
        navigate('/creator');
      }
    } catch (err) {
      setError(err.message || 'Failed to login with helper.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-base flex items-center justify-center px-6 py-12 selection:bg-brand-accent selection:text-brand-base">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="brand-display text-3xl font-extrabold text-brand-accent tracking-wider block">
            UGC STUDIOS
          </Link>
          <h2 className="mt-6 text-2xl font-extrabold text-[#F5F2ED] tracking-tight">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Or{' '}
            <Link to="/signup" className="font-semibold text-brand-accent hover:underline">
              create a new creator profile
            </Link>
          </p>
        </div>

        {/* Card Wrapper */}
        <div className="brand-card">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Input */}
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="brand-input pl-10"
                  placeholder="name@example.com"
                  disabled={loading}
                />
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-xs text-brand-accent/80 hover:text-brand-accent font-medium hover:underline">
                  Forgot?
                </a>
              </div>
              
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="brand-input pl-10"
                  placeholder="••••••••"
                  disabled={loading}
                />
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="brand-btn-primary w-full uppercase tracking-wide text-sm font-bold min-h-[48px] cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Quick Mock Login Helpers */}
          {dbService.isMock && (
            <div className="mt-8 pt-6 border-t border-brand-border/40 text-center space-y-3">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block">
                Sandbox Demo Quick Accounts
              </span>
              
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleQuickLogin('glen@bolvei.com')}
                  className="bg-brand-base border border-brand-border/40 text-xs text-zinc-400 hover:text-brand-accent hover:border-brand-accent/50 py-2 rounded-[6px] transition-colors cursor-pointer"
                >
                  Glen (Creator)
                </button>
                <button
                  onClick={() => handleQuickLogin('mercy@bolvei.com')}
                  className="bg-brand-base border border-brand-border/40 text-xs text-zinc-400 hover:text-brand-accent hover:border-brand-accent/50 py-2 rounded-[6px] transition-colors cursor-pointer"
                >
                  Mercy (Creator)
                </button>
                <button
                  onClick={() => handleQuickLogin('admin@bolvei.com')}
                  className="bg-brand-base border border-brand-border/40 text-xs text-zinc-400 hover:text-brand-accent hover:border-brand-accent/50 py-2 rounded-[6px] transition-colors cursor-pointer"
                >
                  Bolvei Admin
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
