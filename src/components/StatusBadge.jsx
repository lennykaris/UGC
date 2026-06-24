// StatusBadge.jsx
import React from 'react';

export default function StatusBadge({ status }) {
  const getStatusConfig = (val) => {
    const s = val ? val.toLowerCase() : 'pending';
    switch (s) {
      case 'approved':
      case 'active':
      case 'open':
        return {
          bg: 'bg-emerald-950/50',
          text: 'text-emerald-400 border-emerald-500/30',
          label: s === 'open' ? 'Open' : s === 'active' ? 'Active' : 'Approved'
        };
      case 'rejected':
      case 'suspended':
      case 'failed':
        return {
          bg: 'bg-rose-950/50',
          text: 'text-rose-400 border-rose-500/30',
          label: s === 'rejected' ? 'Rejected' : s === 'suspended' ? 'Suspended' : 'Failed'
        };
      case 'paid':
      case 'completed':
        return {
          bg: 'bg-sky-950/50',
          text: 'text-sky-400 border-sky-500/30',
          label: s === 'paid' ? 'Paid' : 'Completed'
        };
      case 'processing':
        return {
          bg: 'bg-indigo-950/50',
          text: 'text-indigo-400 border-indigo-500/30',
          label: 'Processing'
        };
      case 'closed':
        return {
          bg: 'bg-zinc-950/50',
          text: 'text-zinc-400 border-zinc-500/30',
          label: 'Closed'
        };
      case 'pending':
      default:
        return {
          bg: 'bg-amber-950/50',
          text: 'text-amber-400 border-amber-500/30',
          label: 'Pending'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`brand-badge border ${config.bg} ${config.text} px-2 py-0.5 font-medium`}>
      {config.label}
    </span>
  );
}
