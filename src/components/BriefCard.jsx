// BriefCard.jsx
import React from 'react';
import { Calendar, Users, ArrowUpRight } from 'lucide-react';

export default function BriefCard({
  id,
  title,
  platform = [],
  content_format,
  budget_per_video,
  deadline,
  spots_remaining = 5,
  onView
}) {
  const getFormatLabel = (fmt) => {
    return fmt.replace('_', ' ').toUpperCase();
  };

  const getPlatformClass = (plat) => {
    switch (plat.toLowerCase()) {
      case 'tiktok': return 'bg-black text-white border-zinc-800';
      case 'instagram': return 'bg-pink-950/30 text-pink-400 border-pink-500/20';
      case 'twitter':
      case 'x': return 'bg-zinc-900 text-zinc-300 border-zinc-700';
      case 'youtube': return 'bg-red-950/30 text-red-400 border-red-500/20';
      default: return 'bg-zinc-950 text-zinc-400 border-zinc-800';
    }
  };

  // Calculate days left
  const getDaysLeft = (dateStr) => {
    const diff = new Date(dateStr) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Expired';
    if (days === 0) return 'Ends today';
    if (days === 1) return '1 day left';
    return `${days} days left`;
  };

  return (
    <div className="brand-card flex flex-col justify-between h-full group hover:border-brand-accent/40 transition-colors">
      <div>
        {/* Platforms & Spot Count */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex gap-1">
            {platform.map(p => (
              <span
                key={p}
                className={`text-[10px] font-bold px-2 py-0.5 border rounded-[6px] uppercase tracking-wider ${getPlatformClass(p)}`}
              >
                {p}
              </span>
            ))}
          </div>

          <span className="text-[11px] text-zinc-500 flex items-center gap-1 font-semibold">
            <Users size={12} />
            {spots_remaining} spots left
          </span>
        </div>

        {/* Title & Format */}
        <h3 className="text-lg font-bold mt-4 line-clamp-2 text-[#F5F2ED] group-hover:text-brand-accent transition-colors">
          {title}
        </h3>
        
        <div className="mt-2.5">
          <span className="text-[10px] font-bold text-brand-accent bg-brand-accent/5 border border-brand-accent/15 px-2.5 py-0.5 rounded-[6px]">
            {getFormatLabel(content_format)}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-brand-border/40 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase text-zinc-500 font-semibold block">Payout per video</span>
          <span className="text-[#F5F2ED] font-bold text-lg">KES {budget_per_video.toLocaleString()}</span>
        </div>

        <div className="text-right flex flex-col items-end">
          <span className="text-[10px] uppercase text-zinc-500 font-semibold flex items-center gap-1">
            <Calendar size={10} /> Deadline
          </span>
          <span className="text-amber-400/90 text-sm font-semibold mt-0.5">{getDaysLeft(deadline)}</span>
        </div>
      </div>

      <button
        onClick={() => onView(id)}
        className="brand-btn-primary w-full mt-5 gap-1 text-sm uppercase tracking-wide cursor-pointer"
      >
        <span>View Brief</span>
        <ArrowUpRight size={16} />
      </button>
    </div>
  );
}
