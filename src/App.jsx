// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import { Sparkles, RefreshCw, Layers } from 'lucide-react';

// Database Service
import { dbService } from './services/db';

// Public Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VerifyEmail from './pages/VerifyEmail';

// Creator Pages
import CreatorLayout from './pages/creator/CreatorLayout';
import CreatorHome from './pages/creator/CreatorHome';
import CreatorBriefs from './pages/creator/CreatorBriefs';
import CreatorBriefDetail from './pages/creator/CreatorBriefDetail';
import CreatorSubmissions from './pages/creator/CreatorSubmissions';
import CreatorNewSubmission from './pages/creator/CreatorNewSubmission';
import CreatorAnalytics from './pages/creator/CreatorAnalytics';
import CreatorEarnings from './pages/creator/CreatorEarnings';
import CreatorProfile from './pages/creator/CreatorProfile';
import CreatorNotifications from './pages/creator/CreatorNotifications';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboardHome from './pages/admin/AdminDashboardHome';
import AdminCreators from './pages/admin/AdminCreators';
import AdminCreatorDetail from './pages/admin/AdminCreatorDetail';
import AdminBriefs from './pages/admin/AdminBriefs';
import AdminBriefForm from './pages/admin/AdminBriefForm';
import AdminSubmissions from './pages/admin/AdminSubmissions';
import AdminPayouts from './pages/admin/AdminPayouts';
import AdminAnalytics from './pages/admin/AdminAnalytics';

// Brand Pages
import BrandDashboard from './pages/brand/BrandDashboard';

// ==========================================
// REFERRAL UTM REDIRECT COMPONENT
// ==========================================
function ReferralRedirect() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function trackClick() {
      if (code) {
        try {
          // Log Click
          await dbService.referrals.logClick(code);
          // Set local tracking key
          localStorage.setItem('bolvei_referral_code', code);
          // Redirect to Simulated Bolvei external signup screen
          navigate('/simulated-bolvei-signup');
        } catch (err) {
          console.error("Failed to log referral click", err);
          navigate('/');
        }
      }
    }
    trackClick();
  }, [code, navigate]);

  return (
    <div className="min-h-screen bg-brand-base flex items-center justify-center text-zinc-500 text-sm">
      Redirecting to Bolvei markets...
    </div>
  );
}

// ==========================================
// SIMULATED BOLVEI EXTERNAL SIGNUP SCREEN
// ==========================================
function SimulatedBolveiSignup() {
  const navigate = useNavigate();
  const [refCode, setRefCode] = useState('');
  const [complete, setComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const code = localStorage.getItem('bolvei_referral_code');
    if (code) setRefCode(code);
  }, []);

  const handleRegister = async () => {
    setLoading(true);
    // Simulate API delay
    setTimeout(async () => {
      if (refCode) {
        try {
          // Increment Signup count on this referral link
          await dbService.referrals.logSignup(refCode);
          // Clear code
          localStorage.removeItem('bolvei_referral_code');
        } catch (err) {
          console.error(err);
        }
      }
      setComplete(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-base text-brand-ink flex items-center justify-center p-6 selection:bg-brand-accent selection:text-brand-base">
      <div className="w-full max-w-md border border-brand-border bg-brand-card p-8 rounded-[6px] shadow-xl space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <span className="brand-display text-2xl font-bold tracking-widest text-[#F5F2ED] block">
            BOLVEI <span className="text-brand-accent">MARKETS</span>
          </span>
          <span className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase block mt-1">
            PEER-TO-PEER PREDICTION MARKETS
          </span>
        </div>

        {complete ? (
          <div className="py-6 text-center space-y-4">
            <span className="text-brand-accent text-4xl block">🎯</span>
            <h3 className="text-lg font-bold">Prediction Profile Initialized!</h3>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-xs mx-auto">
              Your Bolvei player account is active. You can now forecast fixtures and review peer odds.
            </p>
            {refCode && (
              <p className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/40 p-2 border border-emerald-500/20 rounded-[6px] max-w-xs mx-auto">
                Affiliate conversion credited! (Ref: {refCode})
              </p>
            )}
            
            <button
              onClick={() => navigate('/')}
              className="brand-btn-primary w-full max-w-[200px] mt-4 text-xs uppercase"
            >
              UGC Studio Landing
            </button>
          </div>
        ) : (
          <div className="space-y-5 text-xs">
            <div className="bg-brand-base/40 p-4 border border-brand-border/10 rounded-[6px] space-y-1.5 leading-relaxed text-zinc-400">
              <p className="font-bold text-brand-accent text-sm uppercase">Simulated Bolvei Signup</p>
              <p>This is a mockup representing the external Bolvei soccer prediction platform.</p>
              {refCode ? (
                <p className="mt-2 text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span>✓</span>
                  <span>Referral Code Detected: <span className="font-mono">{refCode}</span></span>
                </p>
              ) : (
                <p className="mt-2 text-zinc-500">No referral tracking cookies present.</p>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={handleRegister}
                disabled={loading}
                className="brand-btn-primary w-full font-bold uppercase tracking-wider text-xs min-h-[44px]"
              >
                {loading ? 'Initializing player profile...' : 'Complete Player Registration'}
              </button>
              
              <button
                onClick={() => navigate('/')}
                className="brand-btn-secondary w-full font-bold uppercase tracking-wider text-xs min-h-[44px]"
              >
                Back to UGC Studio
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// APP CONTAINER & ROUTER
// ==========================================
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const user = await dbService.auth.getCurrentUser();
      setCurrentUser(user);
    } catch (err) {
      console.error(err);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogoutSuccess = () => {
    setCurrentUser(null);
  };

  const handleProfileUpdate = () => {
    fetchUser();
  };

  // Demo Switcher triggers (Mock mode only)
  const handleQuickSwitch = async (role) => {
    await dbService.auth.switchRole(role);
  };

  const handleResetMockDB = () => {
    localStorage.removeItem('ugc_studio_mock_db');
    window.location.reload();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-brand-base flex items-center justify-center text-zinc-500 text-sm">
        Initializing studio session...
      </div>
    );
  }

  return (
    <Router>
      <div className="relative pb-16 md:pb-0">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login onLoginSuccess={setCurrentUser} />} />
          <Route path="/signup" element={<Signup onSignupSuccess={setCurrentUser} />} />
          <Route path="/verify-email" element={<VerifyEmail user={currentUser} />} />
          
          {/* Referral logs redirects */}
          <Route path="/ref/:code" element={<ReferralRedirect />} />
          <Route path="/simulated-bolvei-signup" element={<SimulatedBolveiSignup />} />

          {/* Protected Creator Routes */}
          <Route
            path="/creator"
            element={
              currentUser && currentUser.role === 'creator' ? (
                <CreatorLayout currentUser={currentUser} onLogout={handleLogoutSuccess} />
              ) : (
                <Navigate to="/login" />
              )
            }
          >
            <Route index element={<CreatorHome currentUser={currentUser} />} />
            <Route path="briefs" element={<CreatorBriefs />} />
            <Route path="briefs/:id" element={<CreatorBriefDetail currentUser={currentUser} />} />
            <Route path="submissions" element={<CreatorSubmissions currentUser={currentUser} />} />
            <Route path="submissions/new" element={<CreatorNewSubmission currentUser={currentUser} />} />
            <Route path="analytics" element={<CreatorAnalytics currentUser={currentUser} />} />
            <Route path="earnings" element={<CreatorEarnings currentUser={currentUser} />} />
            <Route path="profile" element={<CreatorProfile currentUser={currentUser} onProfileUpdated={handleProfileUpdate} />} />
            <Route path="notifications" element={<CreatorNotifications currentUser={currentUser} />} />
          </Route>

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              currentUser && currentUser.role === 'admin' ? (
                <AdminLayout currentUser={currentUser} onLogout={handleLogoutSuccess} />
              ) : (
                <Navigate to="/login" />
              )
            }
          >
            <Route index element={<AdminDashboardHome />} />
            <Route path="creators" element={<AdminCreators />} />
            <Route path="creators/:id" element={<AdminCreatorDetail />} />
            <Route path="briefs" element={<AdminBriefs />} />
            <Route path="briefs/new" element={<AdminBriefForm />} />
            <Route path="briefs/:id/edit" element={<AdminBriefForm />} />
            <Route path="submissions" element={<AdminSubmissions />} />
            <Route path="payouts" element={<AdminPayouts />} />
            <Route path="analytics" element={<AdminAnalytics />} />
          </Route>

          {/* Protected Brand Routes (Phase 3 scaffolding) */}
          <Route
            path="/brand"
            element={
              currentUser && currentUser.role === 'brand' ? (
                <BrandDashboard currentUser={currentUser} onLogout={handleLogoutSuccess} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        {/* Stateful Sandbox float switcher (Mock Mode Only) */}
        {dbService.isMock && (
          <div className="fixed bottom-0 left-0 right-0 bg-[#070B13] border-t border-brand-border/40 p-3 z-50 flex items-center justify-between gap-4 overflow-x-auto text-[10px] md:text-xs">
            <div className="flex items-center gap-1.5 text-zinc-400 shrink-0 font-semibold">
              <Layers size={14} className="text-brand-accent animate-pulse" />
              <span>SANDBOX DEMO MODE:</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 font-medium">Switch to:</span>
              <button
                onClick={() => handleQuickSwitch('creator')}
                className={`px-2.5 py-1.5 rounded-[4px] border font-bold uppercase transition-colors cursor-pointer ${
                  currentUser?.role === 'creator'
                    ? 'border-brand-accent text-brand-base bg-brand-accent'
                    : 'border-zinc-800 text-zinc-400 bg-brand-base hover:border-brand-accent/50'
                }`}
              >
                Creator Panel
              </button>
              
              <button
                onClick={() => handleQuickSwitch('admin')}
                className={`px-2.5 py-1.5 rounded-[4px] border font-bold uppercase transition-colors cursor-pointer ${
                  currentUser?.role === 'admin'
                    ? 'border-brand-accent text-brand-base bg-brand-accent'
                    : 'border-zinc-800 text-zinc-400 bg-brand-base hover:border-brand-accent/50'
                }`}
              >
                Admin Panel
              </button>
              
              <button
                onClick={() => handleQuickSwitch('brand')}
                className={`px-2.5 py-1.5 rounded-[4px] border font-bold uppercase transition-colors cursor-pointer ${
                  currentUser?.role === 'brand'
                    ? 'border-brand-accent text-brand-base bg-brand-accent'
                    : 'border-zinc-800 text-zinc-400 bg-brand-base hover:border-brand-accent/50'
                }`}
              >
                Brand Scaffolding
              </button>
            </div>

            <button
              onClick={handleResetMockDB}
              className="flex items-center gap-1 bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-400 px-3 py-1.5 rounded-[4px] uppercase font-bold tracking-wider cursor-pointer shrink-0"
            >
              <RefreshCw size={12} />
              <span>Reset Database</span>
            </button>
          </div>
        )}
      </div>
    </Router>
  );
}
