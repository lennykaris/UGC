// SubmissionRow.jsx
import React from 'react';
import { ExternalLink, CheckCircle2, XCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function SubmissionRow({
  id,
  platform,
  video_url,
  views = 0,
  conversions = 0,
  status,
  earned_kes = 0,
  brief_title = '',
  creator_handle = '',
  submitted_at,
  onApprove = null,
  onReject = null,
  isAdmin = false,
  notes = ''
}) {
  const getPlatformLabel = (p) => {
    switch (p.toLowerCase()) {
      case 'tiktok': return 'TikTok';
      case 'instagram': return 'Instagram';
      case 'twitter':
      case 'x': return 'X (Twitter)';
      case 'youtube': return 'YouTube';
      default: return p;
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-KE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="border-b border-brand-border/40 py-4 px-1 flex flex-col md:flex-row md:items-center justify-between gap-4 last:border-b-0 hover:bg-brand-card/25 transition-colors">
      {/* Video Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-[6px] bg-brand-base border border-brand-border uppercase text-brand-accent">
            {getPlatformLabel(platform)}
          </span>
          <span className="text-zinc-500 text-xs">{formatDate(submitted_at)}</span>
        </div>
        
        <h4 className="font-bold text-[#F5F2ED] mt-1.5 truncate text-sm">
          {isAdmin ? `${creator_handle} — ${brief_title}` : brief_title}
        </h4>
        
        <a
          href={video_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-accent/80 hover:text-brand-accent text-xs mt-1 inline-flex items-center gap-1.5 hover:underline truncate max-w-xs md:max-w-md font-medium"
        >
          <span>Watch Video</span>
          <ExternalLink size={12} />
        </a>

        {notes && (
          <p className="text-xs text-zinc-400 mt-2 bg-brand-base/40 p-2 border border-brand-border/10 rounded-[6px] italic">
            <span className="font-semibold text-zinc-500 not-italic uppercase text-[9px] block">Feedback:</span>
            "{notes}"
          </p>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-8 items-center">
        <div>
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Views</span>
          <span className="font-bold text-sm text-[#F5F2ED]">{views.toLocaleString()}</span>
        </div>

        <div>
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Conversions</span>
          <span className="font-bold text-sm text-brand-accent">{conversions.toLocaleString()}</span>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block mb-0.5">Status</span>
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:pl-4 justify-end">
        {isAdmin && status === 'pending' && (
          <>
            <button
              onClick={() => onApprove(id)}
              className="bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-400 p-2 rounded-[6px] cursor-pointer transition-colors"
              title="Approve Submission"
            >
              <CheckCircle2 size={16} />
            </button>
            
            <button
              onClick={() => onReject(id)}
              className="bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-400 p-2 rounded-[6px] cursor-pointer transition-colors"
              title="Reject Submission"
            >
              <XCircle size={16} />
            </button>
          </>
        )}
        
        {!isAdmin && status === 'approved' && (
          <div className="text-right">
            <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Est. Earning</span>
            <span className="font-bold text-sm text-emerald-400">KES {earned_kes.toLocaleString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
