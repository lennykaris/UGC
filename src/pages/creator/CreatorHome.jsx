// CreatorHome.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, AlertCircle, ArrowRight } from 'lucide-react';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import ReferralLinkBox from '../../components/ReferralLinkBox';
import { dbService } from '../../services/db';

export default function CreatorHome({ currentUser }) {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ views: 0, earnings: 0, activeBriefs: 0, conversions: 0 });
  const [activeBrief, setActiveBrief] = useState(null);
  const [referralLink, setReferralLink] = useState(null);
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [balance, setBalance] = useState(0);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadDashboardData() {
      if (!currentUser) return;
      try {
        setLoading(true);
        // 1. Fetch Submissions
        const subs = await dbService.submissions.getSubmissions(currentUser.id);
        setRecentSubmissions(subs.slice(0, 5));

        // 2. Fetch Applications
        const apps = await dbService.applications.getApplications(currentUser.id);
        const approvedApps = apps.filter(a => a.status === 'approved');
        
        // Active briefs are those approved but not yet submitted
        const submittedBriefIds = new Set(subs.map(s => s.brief_id));
        const activeBriefApps = approvedApps.filter(a => a.briefs && !submittedBriefIds.has(a.brief_id));
        setStats(prev => ({ ...prev, activeBriefs: activeBriefApps.length }));

        if (activeBriefApps.length > 0) {
          const currentBrief = activeBriefApps[0].briefs;
          setActiveBrief(currentBrief);
          
          // Load referral link for active brief
          const ref = await dbService.referrals.getReferralLink(currentUser.id, currentBrief.id);
          setReferralLink(ref);
        } else {
          setActiveBrief(null);
          setReferralLink(null);
        }

        // 3. Calculate views, conversions, earnings
        let totalViews = 0;
        let totalConversions = 0;
        let totalEarned = 0;
        let pendingEarned = 0;

        subs.forEach(s => {
          if (s.status === 'approved' || s.status === 'paid') {
            totalViews += s.views || 0;
            totalConversions += s.conversions || 0;
            const rate = currentUser.details?.rate_per_video || s.briefs?.budget_per_video || 1500;
            totalEarned += rate;
            
            if (s.status === 'approved') {
              pendingEarned += rate;
            }
          }
        });

        // 4. Fetch Payouts to calculate available withdrawable balance
        const payouts = await dbService.payouts.getPayouts(currentUser.id);
        const totalPaidOut = payouts
          .filter(p => p.status === 'completed')
          .reduce((sum, p) => sum + p.amount, 0);

        // Balance = total earned - total paid out
        const availableBalance = Math.max(0, totalEarned - totalPaidOut);
        setBalance(availableBalance);

        setStats({
          views: totalViews,
          earnings: totalEarned,
          activeBriefs: activeBriefApps.length,
          conversions: totalConversions
        });

        // 5. Fetch Notifications
        const alerts = await dbService.notifications.getNotifications(currentUser.id);
        setNotifications(alerts.slice(0, 3));
      } catch (err) {
        console.error("Error loading dashboard details", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-500">
        Loading workspace overview...
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Top Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Views (Approved)"
          value={stats.views.toLocaleString()}
          unit="views"
          trend={{ isPositive: true, value: '12%', label: 'this month' }}
        />
        <StatCard
          label="Total KES Earned"
          value={`KES ${stats.earnings.toLocaleString()}`}
          trend={{ isPositive: true, value: 'KES 2.5k', label: 'bonus conversion' }}
        />
        <StatCard
          label="Active Briefs"
          value={stats.activeBriefs}
          unit="briefs"
        />
        <StatCard
          label="Total Conversions"
          value={stats.conversions}
          unit="signups"
          trend={{ isPositive: true, value: '5%', label: 'conversion rate' }}
        />
      </div>

      {/* Main Grid: Active Brief & Payout Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Brief Card */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="brand-display text-2xl font-bold text-[#F5F2ED]">Current Task</h3>
          
          {activeBrief ? (
            <div className="brand-card space-y-6 border-brand-accent/30">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <span className="text-[10px] font-bold text-brand-accent bg-brand-accent/5 border border-brand-accent/25 px-2.5 py-0.5 rounded-[6px] uppercase">
                    {activeBrief.content_format.replace('_', ' ')}
                  </span>
                  <h4 className="text-xl font-bold text-[#F5F2ED] mt-2">{activeBrief.title}</h4>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Payout</span>
                  <span className="text-[#F5F2ED] font-bold text-lg">KES {activeBrief.budget_per_video.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                {activeBrief.description}
              </p>

              {/* Referral Link copy box */}
              {referralLink && <ReferralLinkBox code={referralLink.code} />}

              {/* Actions */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-brand-border/30">
                <div className="text-xs text-zinc-500">
                  Deadline: <span className="text-amber-400 font-semibold">{new Date(activeBrief.deadline).toLocaleDateString('en-KE')}</span>
                </div>
                
                <Link
                  to="/creator/submissions/new"
                  className="brand-btn-primary py-2 px-6 text-xs font-bold uppercase tracking-wider"
                >
                  Submit Video
                </Link>
              </div>
            </div>
          ) : (
            <div className="brand-card text-center py-12 flex flex-col items-center justify-center border-dashed border-zinc-800">
              <Briefcase size={28} className="text-zinc-600 mb-3" />
              <p className="text-sm font-bold text-zinc-400">No active briefs assigned</p>
              <p className="text-xs text-zinc-500 mt-1 max-w-xs mx-auto">
                Browse available briefs in the campaign directory and apply to start earning.
              </p>
              <Link
                to="/creator/briefs"
                className="brand-btn-secondary mt-6 py-2 px-6 text-xs font-bold uppercase flex items-center gap-2"
              >
                <span>Browse Briefs</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Right column: Payout summary and notifications */}
        <div className="space-y-6">
          <h3 className="brand-display text-2xl font-bold text-[#F5F2ED]">Earning Payout</h3>

          {/* Balance card */}
          <div className="brand-card flex flex-col justify-between p-6">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Available Wallet Balance</span>
              <span className="text-3xl font-extrabold text-brand-accent block mt-1">KES {balance.toLocaleString()}</span>
              <span className="text-[9px] text-zinc-500 mt-1.5 block">Approved funds ready for withdraw</span>
            </div>

            <div className="mt-8">
              {balance >= 500 ? (
                <Link
                  to="/creator/earnings"
                  className="brand-btn-primary w-full py-2.5 text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center"
                >
                  Withdraw via M-Pesa
                </Link>
              ) : (
                <div className="space-y-2">
                  <button
                    disabled
                    className="brand-btn-primary w-full py-2.5 text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                  >
                    Withdraw via M-Pesa
                  </button>
                  <p className="text-[9px] text-amber-500 text-center flex items-center justify-center gap-1">
                    <AlertCircle size={10} />
                    <span>Minimum withdrawal limit is KES 500</span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Notification Feed */}
          <div className="brand-card p-5 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-400 pb-2 border-b border-brand-border/30">
              Recent Activity
            </h4>
            
            <div className="space-y-3.5">
              {notifications.length === 0 ? (
                <p className="text-xs text-zinc-600 text-center py-4">No recent activity</p>
              ) : (
                notifications.map(n => (
                  <div key={n.id} className="text-left text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className={`font-bold ${n.read ? 'text-zinc-500' : 'text-brand-accent'}`}>
                        {n.title}
                      </span>
                      <span className="text-[9px] text-zinc-500">
                        {new Date(n.created_at).toLocaleDateString('en-KE')}
                      </span>
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-relaxed line-clamp-2">
                      {n.body}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Submissions Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="brand-display text-2xl font-bold text-[#F5F2ED]">Recent Submissions</h3>
          <Link to="/creator/submissions" className="text-xs text-brand-accent hover:underline font-semibold uppercase tracking-wider">
            View All
          </Link>
        </div>

        <div className="brand-card p-0 overflow-hidden divide-y divide-brand-border/30">
          {recentSubmissions.length === 0 ? (
            <div className="p-12 text-center text-zinc-500 text-sm">
              No submissions recorded yet. Submit your first video to start earning!
            </div>
          ) : (
            recentSubmissions.map(sub => (
              <div key={sub.id} className="px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-[6px] bg-brand-base border border-brand-border uppercase text-brand-accent">
                        {sub.platform}
                      </span>
                      <span className="text-zinc-500 text-[10px]">
                        {new Date(sub.submitted_at).toLocaleDateString('en-KE')}
                      </span>
                    </div>
                    <h5 className="font-bold text-sm text-[#F5F2ED] mt-1.5">{sub.briefs?.title}</h5>
                  </div>

                  <div className="flex items-center gap-8 text-xs">
                    <div>
                      <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Views</span>
                      <span className="font-bold text-[#F5F2ED]">{sub.views.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Conversions</span>
                      <span className="font-bold text-[#F5F2ED]">{sub.conversions}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-zinc-500 uppercase font-semibold block mb-0.5">Status</span>
                      <StatusBadge status={sub.status} />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
