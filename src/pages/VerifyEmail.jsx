// VerifyEmail.jsx
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import { dbService } from '../services/db';

export default function VerifyEmail({ user }) {
  const navigate = useNavigate();

  const handleSimulateVerify = () => {
    // If mock mode, just log them in and navigate
    if (dbService.isMock) {
      if (user?.role === 'admin') {
        navigate('/admin');
      } else if (user?.role === 'brand') {
        navigate('/brand');
      } else {
        navigate('/creator');
      }
      window.location.reload();
    } else {
      // In production, tell them to check email
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-brand-base flex items-center justify-center px-6 py-12 selection:bg-brand-accent selection:text-brand-base">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo */}
        <Link to="/" className="brand-display text-3xl font-extrabold text-brand-accent tracking-wider block">
          UGC STUDIOS
        </Link>

        <div className="brand-card p-8 flex flex-col items-center space-y-6">
          <div className="p-4 bg-brand-accent/5 rounded-full border border-brand-accent/20 text-brand-accent">
            <Mail size={40} />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#F5F2ED] uppercase tracking-wide">
              Verify your email
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We've sent a verification link to your email address. Please click the link to confirm your account and access your dashboard.
            </p>
          </div>

          {/* Quick simulation helper for developers */}
          {dbService.isMock && (
            <div className="pt-4 w-full">
              <button
                onClick={handleSimulateVerify}
                className="brand-btn-primary w-full gap-2 text-xs font-bold uppercase tracking-wider min-h-[44px] cursor-pointer"
              >
                <span>Simulate Verification & Login</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-brand-border/20 w-full text-xs text-zinc-500">
            Didn't receive the email? <a href="#" className="text-brand-accent hover:underline">Resend email</a>
          </div>
        </div>
      </div>
    </div>
  );
}
