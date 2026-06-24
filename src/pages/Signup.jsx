// Signup.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { AlertCircle, User, Mail, Lock, Phone } from 'lucide-react';
import { dbService } from '../services/db';

export default function Signup({ onSignupSuccess }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState('creator');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'creator' || roleParam === 'brand') {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    
    // Quick validation for phone format
    const phoneClean = phone.trim().replace(/\s+/g, '');
    const regex = /^(0|254|\+254)(7|1)[0-9]{8}$/;
    if (!regex.test(phoneClean)) {
      setError('Please enter a valid Kenyan Safaricom phone number (e.g. 07XXXXXXXX or +2547XXXXXXXX).');
      return;
    }

    setLoading(true);

    try {
      const user = await dbService.auth.signUp(email, password, role, fullName, phoneClean);
      if (onSignupSuccess) onSignupSuccess(user);
      navigate('/verify-email');
    } catch (err) {
      setError(err.message || 'Failed to create account.');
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
            Create your account
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-accent hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Card Wrapper */}
        <div className="brand-card">
          <form onSubmit={handleSignup} className="space-y-5">
            {error && (
              <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Role Selection Tabs */}
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                I want to join as:
              </label>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('creator')}
                  className={`py-3 text-xs font-bold uppercase border rounded-[6px] transition-colors cursor-pointer ${
                    role === 'creator'
                      ? 'border-brand-accent text-brand-accent bg-brand-accent/5'
                      : 'border-brand-border/40 text-zinc-400 bg-brand-base hover:text-brand-accent/70'
                  }`}
                  disabled={loading}
                >
                  Kenyan Creator
                </button>
                <button
                  type="button"
                  onClick={() => setRole('brand')}
                  className={`py-3 text-xs font-bold uppercase border rounded-[6px] transition-colors cursor-pointer ${
                    role === 'brand'
                      ? 'border-brand-accent text-brand-accent bg-brand-accent/5'
                      : 'border-brand-border/40 text-zinc-400 bg-brand-base hover:text-brand-accent/70'
                  }`}
                  disabled={loading}
                >
                  External Brand
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                {role === 'creator' ? 'Full Name' : 'Company / Brand Name'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="brand-input pl-10"
                  placeholder={role === 'creator' ? 'e.g. Glen Ochieng' : 'e.g. Bolvei Corp'}
                  disabled={loading}
                />
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            {/* Phone (M-Pesa validation) */}
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                M-Pesa Phone Number (for payouts)
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="brand-input pl-10 font-mono"
                  placeholder="e.g. 0712345678"
                  disabled={loading}
                />
                <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
              <span className="text-[9px] text-zinc-500 mt-1 block">
                Required for direct payment. Format: 07XXXXXXXX or +254XXXXXXXXX
              </span>
            </div>

            {/* Email Address */}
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

            {/* Password */}
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="brand-input pl-10"
                  placeholder="Minimum 6 characters"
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
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
