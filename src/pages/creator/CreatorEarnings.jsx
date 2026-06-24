// CreatorEarnings.jsx
import React, { useEffect, useState } from 'react';
import { DollarSign, ShieldAlert, ArrowRightLeft, CreditCard } from 'lucide-react';
import StatCard from '../../components/StatCard';
import PayoutRequestForm from '../../components/PayoutRequestForm';
import MpesaStatusBadge from '../../components/MpesaStatusBadge';
import StatusBadge from '../../components/StatusBadge';
import { dbService } from '../../services/db';

export default function CreatorEarnings({ currentUser }) {
  const [submissions, setSubmissions] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Ledger
  const [ledger, setLedger] = useState({
    lifetime: 0,
    pending: 0, // In submission review state
    paid: 0,
    withdrawable: 0
  });

  const loadFinancialData = async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      // Fetch data
      const subs = await dbService.submissions.getSubmissions(currentUser.id);
      const paidLogs = await dbService.payouts.getPayouts(currentUser.id);
      
      setSubmissions(subs);
      setPayouts(paidLogs);

      // Perform calculations
      let lifetimeEarned = 0;
      let reviewPendingEarned = 0;
      
      subs.forEach(s => {
        const rate = currentUser.details?.rate_per_video || s.briefs?.budget_per_video || 1500;
        if (s.status === 'approved' || s.status === 'paid') {
          lifetimeEarned += rate;
        } else if (s.status === 'pending') {
          reviewPendingEarned += rate;
        }
      });

      // Sum of requested payouts (completed, pending, processing)
      const requestedSum = paidLogs
        .filter(p => p.status === 'completed' || p.status === 'pending' || p.status === 'processing')
        .reduce((sum, p) => sum + p.amount, 0);

      const completedPaidSum = paidLogs
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0);

      setLedger({
        lifetime: lifetimeEarned,
        pending: reviewPendingEarned, // Submissions awaiting admin review
        paid: completedPaidSum,
        withdrawable: Math.max(0, lifetimeEarned - requestedSum)
      });
    } catch (err) {
      console.error("Failed to load earnings log data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFinancialData();
  }, [currentUser]);

  const handleSubmitPayout = async (amount, phone) => {
    if (!currentUser) return;
    // Create payout record
    await dbService.payouts.requestPayout(currentUser.id, amount, phone);
    // Reload ledger and payout list
    await loadFinancialData();
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-KE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Approved submissions list (rows where status is approved or paid)
  const approvedSubmissions = submissions.filter(s => s.status === 'approved' || s.status === 'paid');

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Earnings & Payouts</h1>
        <p className="text-zinc-500 text-xs">Manage your financial balance sheets, view payout logs, and request direct M-Pesa transfers</p>
      </div>

      {/* Stats Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          label="Lifetime Revenue"
          value={`KES ${ledger.lifetime.toLocaleString()}`}
          trend={{ isPositive: true, value: 'Approved content' }}
        />
        <StatCard
          label="Awaiting Video Review"
          value={`KES ${ledger.pending.toLocaleString()}`}
          trend={{ isPositive: false, value: 'Pending review', label: 'no value yet' }}
        />
        <StatCard
          label="Total Paid Out"
          value={`KES ${ledger.paid.toLocaleString()}`}
          trend={{ isPositive: true, value: 'Settled to M-Pesa' }}
        />
      </div>

      {/* Main Form + History Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Payout Withdrawal Box */}
        <div className="lg:col-span-1">
          <PayoutRequestForm
            balance={ledger.withdrawable}
            creatorPhone={currentUser.phone || ''}
            onSubmitPayout={handleSubmitPayout}
          />
        </div>

        {/* Financial ledger lists */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="brand-display text-xl font-bold text-[#F5F2ED] flex items-center gap-2">
            <ArrowRightLeft size={18} className="text-brand-accent" />
            <span>M-Pesa Payout Transactions</span>
          </h3>

          <div className="brand-card p-0 overflow-hidden">
            {loading ? (
              <div className="text-center py-8 text-zinc-500 text-xs">Loading payouts ledger...</div>
            ) : payouts.length === 0 ? (
              <div className="text-center py-12 text-zinc-500 text-xs">
                No payouts requested yet. Earn KES 500 or more to initiate your first Safaricom checkout.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                      <th className="p-4 px-6">Requested Date</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Mobile Number</th>
                      <th className="p-4">Receipt Ref</th>
                      <th className="p-4 text-right pr-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/20">
                    {payouts.map(p => (
                      <tr key={p.id} className="hover:bg-brand-card/25 transition-colors">
                        <td className="p-4 px-6 text-zinc-400">{formatDate(p.requested_at)}</td>
                        <td className="p-4 font-bold text-[#F5F2ED]">KES {p.amount.toLocaleString()}</td>
                        <td className="p-4 text-zinc-400 font-mono">+{p.mpesa_phone}</td>
                        <td className="p-4 font-semibold text-zinc-400 font-mono uppercase">
                          {p.mpesa_transaction_id || <span className="text-zinc-600">Pending</span>}
                        </td>
                        <td className="p-4 text-right pr-6">
                          <MpesaStatusBadge status={p.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Approved Submissions List */}
          <h3 className="brand-display text-xl font-bold text-[#F5F2ED] flex items-center gap-2 pt-4">
            <CreditCard size={18} className="text-brand-accent" />
            <span>Approved Revenue Ledger</span>
          </h3>

          <div className="brand-card p-0 overflow-hidden">
            {loading ? (
              <div className="text-center py-8 text-zinc-500 text-xs">Loading ledger...</div>
            ) : approvedSubmissions.length === 0 ? (
              <div className="text-center py-12 text-zinc-500 text-xs">No approved submissions found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                      <th className="p-4 px-6">Campaign / Brief</th>
                      <th className="p-4">Submission Date</th>
                      <th className="p-4">Views</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right pr-6">Payout Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/20">
                    {approvedSubmissions.map(sub => {
                      const rate = currentUser.details?.rate_per_video || sub.briefs?.budget_per_video || 1500;
                      return (
                        <tr key={sub.id} className="hover:bg-brand-card/25 transition-colors">
                          <td className="p-4 px-6">
                            <span className="font-bold text-[#F5F2ED] block">{sub.briefs?.title}</span>
                            <span className="text-[10px] text-zinc-500 uppercase font-semibold">{sub.platform}</span>
                          </td>
                          <td className="p-4 text-zinc-400">{formatDate(sub.submitted_at)}</td>
                          <td className="p-4 text-zinc-400 font-semibold">{sub.views.toLocaleString()}</td>
                          <td className="p-4">
                            <StatusBadge status={sub.status} />
                          </td>
                          <td className="p-4 text-right pr-6 font-bold text-emerald-400">
                            KES {rate.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
