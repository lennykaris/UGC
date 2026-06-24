// NotificationBell.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Bell } from 'lucide-react';

export default function NotificationBell({ notifications = [], onMarkRead }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatTimeAgo = (dateStr) => {
    const diff = new Date() - new Date(dateStr);
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);

    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    if (hrs < 24) return `${hrs}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-[6px] border border-brand-border bg-brand-card hover:bg-brand-border/10 text-zinc-400 hover:text-[#F5F2ED] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 bg-brand-accent text-brand-base font-bold text-[9px] min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 brand-card bg-brand-card border border-brand-border p-0 z-50 overflow-hidden shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-brand-border/40 bg-brand-base/40">
            <h5 className="font-bold text-xs uppercase tracking-wider text-zinc-400">Notifications</h5>
            {unreadCount > 0 && (
              <span className="text-[10px] font-bold text-brand-accent">{unreadCount} Unread</span>
            )}
          </div>

          <div className="max-h-[300px] overflow-y-auto divide-y divide-brand-border/30">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-zinc-500 text-xs font-medium">
                No notifications yet.
              </div>
            ) : (
              notifications.slice(0, 5).map((n) => (
                <div
                  key={n.id}
                  onClick={() => {
                    if (!n.read) onMarkRead(n.id);
                  }}
                  className={`p-3.5 flex gap-3 text-left transition-colors cursor-pointer ${
                    n.read ? 'hover:bg-brand-base/10 opacity-70' : 'bg-brand-accent/5 hover:bg-brand-accent/10'
                  }`}
                >
                  {/* Status Indicator Dot */}
                  <div className="flex flex-col items-center">
                    <span className={`w-2 h-2 rounded-full mt-1.5 ${n.read ? 'bg-zinc-700' : 'bg-brand-accent'}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-xs truncate font-bold ${n.read ? 'text-zinc-400' : 'text-[#F5F2ED]'}`}>
                        {n.title}
                      </p>
                      <span className="text-[9px] text-zinc-500 font-medium shrink-0">
                        {formatTimeAgo(n.created_at)}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                      {n.body}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <a
            href="/creator/notifications"
            className="block text-center py-2.5 text-[10px] font-bold text-brand-accent hover:underline uppercase bg-brand-base/40 border-t border-brand-border/40"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(false);
              // Navigate to notifications page or custom handler
              window.location.pathname = '/creator/notifications';
            }}
          >
            See all notifications
          </a>
        </div>
      )}
    </div>
  );
}
