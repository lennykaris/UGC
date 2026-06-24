// StatCard.jsx
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({ label, value, unit = '', trend = null }) {
  return (
    <div className="brand-card flex flex-col justify-between h-full min-h-[120px]">
      <div>
        <p className="text-zinc-400 text-xs font-bold tracking-wider uppercase">{label}</p>
        <div className="flex items-baseline mt-2">
          <span className="text-brand-accent text-3xl font-extrabold tracking-tight">
            {value}
          </span>
          {unit && (
            <span className="text-zinc-400 text-sm ml-1 font-semibold">
              {unit}
            </span>
          )}
        </div>
      </div>
      
      {trend && (
        <div className="mt-3 flex items-center text-xs">
          <span className={`inline-flex items-center gap-0.5 ${trend.isPositive ? 'text-emerald-400' : 'text-rose-400 font-semibold'}`}>
            {trend.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            <span>{trend.value}</span>
          </span>
          <span className="text-zinc-500 ml-1.5">{trend.label || 'vs last month'}</span>
        </div>
      )}
    </div>
  );
}
