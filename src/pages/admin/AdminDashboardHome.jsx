// AdminDashboardHome.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, CheckSquare, Coins, FileText, ArrowRight } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { dbService } from '../../services/db';

export default function AdminDashboardHome() {
  const [loading, setLoading] = useState(true);
  
  // Dashboard counters
  const [stats, setStats] = useState({
    totalCreators: 0,
    briefsRunning: 0,
    submissionsThisWeek: 0,
    kesPaidThisMonth: 0
  });

  const [pendings, setPendings] = useState({
    submissions: 0,
    payouts: 0,
    verifications: 0
  });

  useEffect(() => {
    async function loadAdminDashboardData() {
      try {
        setLoading(true);

        // Fetch All Creators
        const creators = await dbService.creators.getCreatorsList();
        const activeCreators = creators.filter(c => c.status === 'active');

        // Fetch All Briefs
        const briefs = await dbService.briefs.getBriefs();
        const openBriefs = briefs.filter(b => b.status === 'open');

        // Fetch All Submissions
        const submissions = await dbService.submissions.getSubmissions();
        const pendingSubs = submissions.filter(s => s.status === 'pending');
        
        // Submissions this week (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const subsThisWeek = submissions.filter(s => new Date(s.submitted_at) >= sevenDaysAgo);

        // Fetch All Payouts
        const payouts = await dbService.payouts.getPayouts();
        const pendingPayouts = payouts.filter(p => p.status === 'pending');

        // Payouts completed this month (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const completedPayoutsThisMonth = payouts
          .filter(p => p.status === 'completed' && new Date(p.completed_at || p.requested_at) >= thirtyDaysAgo)
          .reduce((sum, p) => sum + p.amount, 0);

        // Creator verification pending status
        const pendingVerifications = creators.filter(c => c.status === 'pending' || !c.verified);

        setStats({
          totalCreators: activeCreators.length,
          briefsRunning: openBriefs.length,
          submissionsThisWeek: subsThisWeek.length,
          kesPaidThisMonth: completedPayoutsThisMonth
        });

        setPendings({
          submissions: pendingSubs.length,
          payouts: pendingPayouts.length,
          verifications: pendingVerifications.length
        });

      } catch (err) {
        console.error("Failed to load admin dashboard summary", err);
      } finally {
        setLoading(false);
      }
    }

    loadAdminDashboardData();
  }, []);

  if (loading) {
    return <div className="text-center py-16 text-zinc-500 text-sm">Loading admin dashboard summary...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Top Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Active Creators"
          value={stats.totalCreators}
          unit="profiles"
        />
        <StatCard
          label="Briefs Running"
          value={stats.briefsRunning}
          unit="open briefs"
        />
        <StatCard
          label="Submissions This Week"
          value={stats.submissionsThisWeek}
          unit="videos"
          trend={{ isPositive: true, value: '8%', label: 'vs last week' }}
        />
        <StatCard
          label="Paid Out (30 Days)"
          value={`KES ${stats.kesPaidThisMonth.toLocaleString()}`}
          trend={{ isPositive: true, value: 'M-Pesa settled' }}
        />
      </div>

      {/* Main Grid: Pending Items & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pending Tasks Panel */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="brand-display text-2xl font-bold text-[#F5F2ED]">Verification & Approvals Queues</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Submissions Pending Card */}
            <div className="brand-card flex flex-col justify-between p-6">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Submissions Review</span>
                <span className="text-4xl font-extrabold text-[#F5F2ED] mt-2 block">{pendings.submissions}</span>
                <span className="text-[10px] text-zinc-500 mt-1 block">Videos awaiting verification</span>
              </div>
              <Link
                to="/admin/submissions"
                className="brand-btn-secondary w-full text-xs font-bold uppercase tracking-wider py-2 text-center mt-6 flex items-center justify-center gap-1.5"
              >
                <span>Review Queue</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            {/* Payouts Pending Card */}
            <div className="brand-card flex flex-col justify-between p-6">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Payout Requests</span>
                <span className="text-4xl font-extrabold text-[#F5F2ED] mt-2 block">{pendings.payouts}</span>
                <span className="text-[10px] text-zinc-500 mt-1 block">Awaiting M-Pesa dispatch</span>
              </div>
              <Link
                to="/admin/payouts"
                className="brand-btn-secondary w-full text-xs font-bold uppercase tracking-wider py-2 text-center mt-6 flex items-center justify-center gap-1.5"
              >
                <span>Process Payouts</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            {/* Creators Verification Card */}
            <div className="brand-card flex flex-col justify-between p-6">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Unverified Creators</span>
                <span className="text-4xl font-extrabold text-brand-accent mt-2 block">{pendings.verifications}</span>
                <span className="text-[10px] text-zinc-500 mt-1 block">Profiles needing verification</span>
              </div>
              <Link
                to="/admin/creators"
                className="brand-btn-secondary w-full text-xs font-bold uppercase tracking-wider py-2 text-center mt-6 flex items-center justify-center gap-1.5"
              >
                <span>Inspect profiles</span>
                <ArrowRight size={12} />
              </Link>
            </div>
            
          </div>
        </div>

        {/* Right Column: Quick actions */}
        <div className="space-y-6">
          <h3 className="brand-display text-2xl font-bold text-[#F5F2ED]">Quick Actions</h3>
          
          <div className="brand-card space-y-4">
            
            {/* Create Campaign Brief button */}
            <Link
              to="/admin/briefs/new"
              className="brand-btn-primary w-full py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <PlusCircle size={16} />
              <span>Create Campaign Brief</span>
            </Link>

            {/* Submissions Review Link */}
            <Link
              to="/admin/submissions"
              className="brand-btn-secondary w-full py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <CheckSquare size={16} />
              <span>Review submissions</span>
            </Link>

            {/* Payout queue link */}
            <Link
              to="/admin/payouts"
              className="brand-btn-secondary w-full py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Coins size={16} />
              <span>Dispatch M-Pesa Payouts</span>
            </Link>

            {/* Brief Directory link */}
            <Link
              to="/admin/briefs"
              className="brand-btn-secondary w-full py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>Briefs Directory</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
