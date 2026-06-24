// CreatorNotifications.jsx
import React, { useEffect, useState } from 'react';
import { Bell, CheckSquare, MessageSquare, ShieldAlert } from 'lucide-react';
import { dbService } from '../../services/db';

export default function CreatorNotifications({ currentUser }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const list = await dbService.notifications.getNotifications(currentUser.id);
      setNotifications(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [currentUser]);

  const handleMarkRead = async (id) => {
    try {
      await dbService.notifications.markRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const unread = notifications.filter(n => !n.read);
      await Promise.all(unread.map(n => dbService.notifications.markRead(n.id)));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const formatDateTime = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-KE', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const getAlertColors = (type) => {
    switch (type) {
      case 'brief_new': return 'border-brand-accent/20 bg-brand-accent/5 text-brand-accent';
      case 'submission_approved': return 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400';
      case 'payout_sent': return 'border-sky-500/20 bg-sky-500/5 text-sky-400';
      case 'application_update':
      default: return 'border-amber-500/20 bg-amber-500/5 text-amber-400';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Notification Center</h1>
          <p className="text-zinc-500 text-xs">Stay updated on campaign briefs, review comments, and mobile payout statuses</p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="brand-btn-secondary py-1.5 px-4 min-h-[38px] text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <CheckSquare size={14} />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">Loading activity logs...</div>
      ) : notifications.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No notifications found. Active notifications will trigger based on submissions and payout updates.
        </div>
      ) : (
        <div className="space-y-4 max-w-3xl mx-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                if (!n.read) handleMarkRead(n.id);
              }}
              className={`border rounded-[6px] p-5 flex gap-4 transition-all cursor-pointer ${
                n.read
                  ? 'border-brand-border/20 bg-brand-card/20 opacity-60 hover:opacity-80'
                  : 'border-brand-border bg-brand-card hover:bg-brand-border/5'
              }`}
            >
              {/* Status bullet */}
              <div className="flex flex-col items-center">
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 ${n.read ? 'bg-zinc-700' : 'bg-brand-accent animate-pulse'}`} />
              </div>

              {/* Text content */}
              <div className="flex-1 space-y-1.5">
                <div className="flex justify-between items-center gap-4 flex-wrap">
                  <h4 className={`text-sm font-bold ${n.read ? 'text-zinc-400' : 'text-[#F5F2ED]'}`}>{n.title}</h4>
                  <span className="text-[10px] text-zinc-500 font-semibold">{formatDateTime(n.created_at)}</span>
                </div>
                
                <p className="text-xs text-zinc-400 leading-relaxed">{n.body}</p>
                
                {/* Visual Pill Indicator */}
                <div className="pt-1.5">
                  <span className={`inline-block text-[9px] uppercase font-bold px-2 py-0.5 border rounded-[4px] ${getAlertColors(n.type)}`}>
                    {n.type.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
