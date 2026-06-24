// CreatorLayout.jsx
import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { Home, FileText, UploadCloud, BarChart2, DollarSign, User, LogOut, Menu, X } from 'lucide-react';
import NotificationBell from '../../components/NotificationBell';
import { dbService } from '../../services/db';

export default function CreatorLayout({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadNotifications() {
      if (currentUser) {
        try {
          const list = await dbService.notifications.getNotifications(currentUser.id);
          setNotifications(list);
        } catch (err) {
          console.error("Failed to load notifications", err);
        }
      }
    }
    loadNotifications();
    
    // Refresh notifications every 8 seconds in mock mode for real-time emulation
    let interval;
    if (dbService.isMock) {
      interval = setInterval(loadNotifications, 8000);
    }
    return () => clearInterval(interval);
  }, [currentUser]);

  const handleMarkNotificationRead = async (id) => {
    try {
      await dbService.notifications.markRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const navItems = [
    { label: 'Home Overview', path: '/creator', icon: <Home size={18} /> },
    { label: 'Browse Briefs', path: '/creator/briefs', icon: <FileText size={18} /> },
    { label: 'My Submissions', path: '/creator/submissions', icon: <UploadCloud size={18} /> },
    { label: 'Analytics', path: '/creator/analytics', icon: <BarChart2 size={18} /> },
    { label: 'Earnings', path: '/creator/earnings', icon: <DollarSign size={18} /> },
    { label: 'My Profile', path: '/creator/profile', icon: <User size={18} /> },
  ];

  const handleLogout = async () => {
    await dbService.auth.signOut();
    onLogout();
    navigate('/login');
  };

  const currentPath = location.pathname;

  return (
    <div className="min-h-screen bg-brand-base flex flex-col md:flex-row text-[#F5F2ED]">
      {/* Mobile Top Navbar */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 border-b border-brand-border bg-brand-card z-40 sticky top-0">
        <span className="brand-display text-xl font-bold text-brand-accent tracking-wider">UGC STUDIOS</span>
        
        <div className="flex items-center gap-4">
          <NotificationBell notifications={notifications} onMarkRead={handleMarkNotificationRead} />
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-brand-accent cursor-pointer min-h-[44px]"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Sidebar (Desktop) */}
      <aside className={`fixed inset-y-0 left-0 bg-brand-card border-r border-brand-border/40 w-64 transform ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 transition-transform duration-200 ease-in-out z-50 md:sticky md:flex flex-col justify-between h-screen`}>
        
        <div className="flex flex-col">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-2 p-6 border-b border-brand-border/40">
            <span className="brand-display text-2xl font-bold text-brand-accent tracking-wider">UGC STUDIOS</span>
          </div>

          {/* User Info card in Sidebar */}
          {currentUser && (
            <div className="p-4 border-b border-brand-border/30 bg-brand-base/25 flex items-center gap-3">
              <div className="w-9 h-9 rounded-[6px] bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center font-bold text-brand-accent">
                {currentUser.full_name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm truncate text-[#F5F2ED]">{currentUser.full_name}</p>
                <p className="text-[10px] text-brand-accent font-semibold tracking-wider uppercase">CREATOR</p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.path || (item.path !== '/creator' && currentPath.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-[6px] transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-accent/10 border-l-[3px] border-brand-accent text-brand-accent rounded-r-[6px] rounded-l-none'
                      : 'text-zinc-400 border-l-[3px] border-transparent hover:text-[#F5F2ED] hover:bg-brand-base/20'
                  }`}
                  style={{ minHeight: '48px' }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-brand-border/40">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 rounded-[6px] transition-colors cursor-pointer"
            style={{ minHeight: '48px' }}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Layout */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-12 py-4 border-b border-brand-border/40 bg-brand-card/25 backdrop-blur-md sticky top-0 z-40">
          <h2 className="brand-display text-lg font-bold text-zinc-500 uppercase tracking-widest">
            {navItems.find(i => i.path === currentPath || (i.path !== '/creator' && currentPath.startsWith(i.path)))?.label || 'Creator Workspace'}
          </h2>
          
          <div className="flex items-center gap-6">
            {currentUser?.details?.handle && (
              <span className="text-xs font-semibold bg-brand-base border border-brand-border text-brand-accent px-3 py-1 rounded-[6px]">
                {currentUser.details.handle}
              </span>
            )}
            
            <NotificationBell notifications={notifications} onMarkRead={handleMarkNotificationRead} />
          </div>
        </header>

        {/* Primary Workspace Scroll */}
        <main className="flex-1 p-6 sm:p-12 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}
    </div>
  );
}
