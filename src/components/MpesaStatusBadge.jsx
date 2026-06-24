// MpesaStatusBadge.jsx
import React from 'react';
import { Check, AlertCircle, RefreshCw } from 'lucide-react';

export default function MpesaStatusBadge({ status }) {
  const getBadgeConfig = (s) => {
    const val = s ? s.toLowerCase() : 'pending';
    switch (val) {
      case 'completed':
      case 'success':
        return {
          bg: 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20',
          icon: <Check size={12} className="text-emerald-400" />,
          label: 'Completed'
        };
      case 'processing':
        return {
          bg: 'bg-sky-950/40 text-sky-400 border-sky-500/20',
          icon: <RefreshCw size={12} className="text-sky-400 animate-spin" />,
          label: 'Processing'
        };
      case 'failed':
        return {
          bg: 'bg-rose-950/40 text-rose-400 border-rose-500/20',
          icon: <AlertCircle size={12} className="text-rose-400" />,
          label: 'Failed'
        };
      case 'pending':
      default:
        return {
          bg: 'bg-amber-950/40 text-amber-400 border-amber-500/20',
          icon: <RefreshCw size={12} className="text-amber-400" />,
          label: 'Pending'
        };
    }
  };

  const config = getBadgeConfig(status);

  return (
    <div className="flex items-center gap-1.5">
      {/* Small M-Pesa Tag */}
      <span className="bg-[#006600] text-white text-[8px] font-extrabold px-1 py-0.5 rounded-[3px] tracking-tighter">
        M-PESA
      </span>
      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold border px-2 py-0.5 rounded-[6px] ${config.bg}`}>
        {config.icon}
        <span>{config.label}</span>
      </span>
    </div>
  );
}
