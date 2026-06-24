// CreatorCard.jsx
import React from 'react';
import { ShieldCheck, Users, Eye } from 'lucide-react';

export default function CreatorCard({
  avatar,
  handle,
  niche = [],
  follower_count_total = 0,
  views_generated = 0,
  verified = false,
  rate_per_video = 0,
  onContact = null
}) {
  // Format followers/views (e.g. 25000 -> 25k)
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  const placeholderAvatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${handle.replace('@', '')}`;

  return (
    <div className="brand-card flex flex-col justify-between h-full relative overflow-hidden group">
      {verified && (
        <div className="absolute top-3 right-3 text-brand-accent bg-brand-base/80 p-1 rounded-[6px] border border-brand-accent/20 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
          <ShieldCheck size={14} className="text-brand-accent" />
          <span>Verified</span>
        </div>
      )}

      <div>
        {/* Avatar & Username */}
        <div className="flex items-center gap-3">
          <img
            src={avatar || placeholderAvatar}
            alt={handle}
            className="w-12 h-12 rounded-[6px] border border-brand-border bg-brand-base/50 object-cover"
          />
          <div>
            <h4 className="font-bold text-[#F5F2ED] tracking-wide text-base">{handle}</h4>
            <span className="text-zinc-500 text-xs font-semibold">Creator</span>
          </div>
        </div>

        {/* Niche Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {niche.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-brand-accent bg-brand-accent/5 px-2 py-0.5 rounded-[6px] border border-brand-accent/10 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-brand-border/40">
          <div className="flex items-center gap-2">
            <Users size={14} className="text-zinc-400" />
            <div>
              <p className="text-[10px] uppercase text-zinc-500 font-semibold">Audience</p>
              <p className="text-sm font-bold text-[#F5F2ED]">{formatNumber(follower_count_total)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Eye size={14} className="text-zinc-400" />
            <div>
              <p className="text-[10px] uppercase text-zinc-500 font-semibold">Total Views</p>
              <p className="text-sm font-bold text-[#F5F2ED]">{formatNumber(views_generated)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-brand-border/40 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase text-zinc-500 font-semibold block">Rate per video</span>
          <span className="text-brand-accent font-bold text-base">KES {rate_per_video.toLocaleString()}</span>
        </div>

        {onContact && (
          <button
            onClick={onContact}
            className="brand-btn-secondary py-1.5 px-3 min-h-[38px] text-xs font-bold uppercase cursor-pointer"
          >
            Contact
          </button>
        )}
      </div>
    </div>
  );
}
