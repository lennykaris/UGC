// AdminPayouts.jsx
import React, { useEffect, useState } from 'react';
import { Smartphone, CheckCircle, AlertTriangle, ShieldCheck, Wallet, ArrowUpRight } from 'lucide-react';
import MpesaStatusBadge from '../../components/MpesaStatusBadge';
import { dbService } from '../../services/db';

export default function AdminPayouts() {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [activeTab, setActiveTab] = useState('pending');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Confirmation Modal State
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState(null);

  const fetchPayoutsList = async () => {
    try {
      setLoading(true);
      const list = await dbService.payouts.getPayouts();
      
      // Fetch submissions to get brief titles for each payout row
      const subs = await dbService.submissions.getSubmissions();

      const mapped = list.map(p => {
        const matchingSub = subs.find(s => s.id === p.submission_id);
        return {
          ...p,
          briefTitle: matchingSub?.briefs?.title || 'Approved video earnings'
        };
      });

      setPayouts(mapped);
    } catch (err) {
      console.error("Failed to load payouts queue", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayoutsList();
    
    // Auto refresh every 4 seconds in mock mode to check status updates (e.g. processing -> completed)
    let interval;
    if (dbService.isMock) {
      interval = setInterval(async () => {
        const list = await dbService.payouts.getPayouts();
        const subs = await dbService.submissions.getSubmissions();
        const mapped = list.map(p => {
          const matchingSub = subs.find(s => s.id === p.submission_id);
          return {
            ...p,
            briefTitle: matchingSub?.briefs?.title || 'Approved video earnings'
          };
        });
        setPayouts(mapped);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, []);

  const handleOpenConfirmModal = (p) => {
    setSelectedPayout(p);
    setShowConfirmModal(true);
  };

  const handleConfirmPayout = async () => {
    if (!selectedPayout) return;
    setSuccess('');
    setError('');
    setUpdating(true);
    setShowConfirmModal(false);

    try {
      await dbService.payouts.processPayout(selectedPayout.id);
      setSuccess(`M-Pesa payment initiated for KES ${selectedPayout.amount.toLocaleString()} to +${selectedPayout.mpesa_phone}.`);
      
      // Refresh local list
      await fetchPayoutsList();
    } catch (err) {
      setError(err.message || 'Failed to dispatch M-Pesa transaction.');
    } finally {
      setUpdating(false);
    }
  };

  const pendingPayouts = payouts.filter(p => p.status === 'pending' || p.status === 'processing');
  const historyPayouts = payouts.filter(p => p.status === 'completed' || p.status === 'failed');

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-KE', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Payouts Disbursement Board</h1>
          <p className="text-zinc-500 text-xs">Review pending withdrawal requests and initiate mobile checkouts</p>
        </div>

        {/* Safaricom B2C branding */}
        <div className="bg-[#006600] text-white px-3 py-1.5 rounded-[6px] text-xs font-bold tracking-wide uppercase flex items-center gap-1.5 shadow-md">
          <Smartphone size={16} />
          <span>Safaricom Daraja B2C Active</span>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="border-b border-brand-border/40 flex gap-4">
        <button
          onClick={() => setActiveTab('pending')}
          className={`pb-3 text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 ${
            activeTab === 'pending' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-zinc-500 hover:text-zinc-400'
          }`}
          style={{ minHeight: '44px' }}
        >
          Pending Queue ({pendingPayouts.length})
        </button>
        
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 ${
            activeTab === 'history' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-zinc-500 hover:text-zinc-400'
          }`}
          style={{ minHeight: '44px' }}
        >
          Transaction History ({historyPayouts.length})
        </button>
      </div>

      {/* Alert feeds */}
      {error && (
        <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2">
          <AlertTriangle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-[6px] text-xs flex gap-2">
          <CheckCircle size={16} className="shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Payout content rendering */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">Loading payout registers...</div>
      ) : activeTab === 'pending' ? (
        
        /* Pending Queue Table */
        filteredPayoutsTable(pendingPayouts, true, handleOpenConfirmModal, formatDate)
        
      ) : (
        
        /* History Payouts Table */
        filteredPayoutsTable(historyPayouts, false, null, formatDate)
        
      )}

      {/* Confirmation Payout Dispatch Modal overlay */}
      {showConfirmModal && selectedPayout && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="brand-card w-full max-w-md space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-brand-border/40">
              <div className="p-2 bg-[#006600] text-white rounded-[6px]">
                <Smartphone size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#F5F2ED] uppercase tracking-wide">Confirm Mobile Payout</h3>
                <span className="text-[10px] text-zinc-500 font-semibold block">Safaricom B2C Transaction API Call</span>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-brand-base/40 p-4 border border-brand-border/10 rounded-[6px] space-y-2 font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase text-[9px] font-bold">Creator Name:</span>
                  <span className="font-bold text-[#F5F2ED]">{selectedPayout.profiles?.full_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase text-[9px] font-bold">M-Pesa Phone:</span>
                  <span className="font-bold text-brand-accent">+{selectedPayout.mpesa_phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase text-[9px] font-bold">Payout Amount:</span>
                  <span className="font-extrabold text-emerald-400">KES {selectedPayout.amount.toLocaleString()}</span>
                </div>
              </div>
              
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Confirming this action dispatches a Safaricom B2C payment request. The funds will be deducted from your organization shortcode wallet immediately.
              </p>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="brand-btn-secondary px-4 py-2 min-h-[38px] text-xs font-bold uppercase cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                onClick={handleConfirmPayout}
                disabled={updating}
                className="brand-btn-primary px-5 py-2 min-h-[38px] text-xs font-bold uppercase cursor-pointer bg-[#006600] text-white flex items-center gap-1.5"
              >
                <ShieldCheck size={14} />
                <span>Confirm & Dispatch</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub helper to render layout lists
function filteredPayoutsTable(list, isPendingQueue, onProcess, formatDate) {
  if (list.length === 0) {
    return (
      <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
        {isPendingQueue ? 'No pending payout requests.' : 'No processed transactions found in ledger.'}
      </div>
    );
  }

  return (
    <div className="brand-card p-0 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
              <th className="p-4 px-6">Creator / Wallet</th>
              <th className="p-4">Requested Date</th>
              <th className="p-4">Submission Details</th>
              <th className="p-4">Payout Amount</th>
              {isPendingQueue ? null : <th className="p-4">Receipt Ref</th>}
              <th className="p-4 text-right pr-6">{isPendingQueue ? 'Action' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/20">
            {list.map(p => (
              <tr key={p.id} className="hover:bg-brand-card/25 transition-colors">
                <td className="p-4 px-6">
                  <span className="font-bold text-[#F5F2ED] text-sm block">{p.profiles?.full_name}</span>
                  <span className="text-zinc-500 text-[10px] block font-mono">+{p.mpesa_phone}</span>
                </td>
                <td className="p-4 text-zinc-400 font-semibold">{formatDate(p.requested_at)}</td>
                <td className="p-4 text-zinc-400 max-w-xs truncate">{p.briefTitle}</td>
                <td className="p-4 font-bold text-[#F5F2ED]">KES {p.amount.toLocaleString()}</td>
                {isPendingQueue ? null : (
                  <td className="p-4 font-semibold text-zinc-400 font-mono uppercase">
                    {p.mpesa_transaction_id || <span className="text-rose-500">Failed</span>}
                  </td>
                )}
                
                <td className="p-4 text-right pr-6">
                  {isPendingQueue ? (
                    p.status === 'processing' ? (
                      <div className="flex justify-end">
                        <MpesaStatusBadge status="processing" />
                      </div>
                    ) : (
                      <button
                        onClick={() => onProcess(p)}
                        className="brand-btn-primary py-1.5 px-3 min-h-[34px] text-[10px] font-bold uppercase tracking-wider cursor-pointer bg-[#006600] text-white"
                      >
                        Process Payout
                      </button>
                    )
                  ) : (
                    <div className="flex justify-end">
                      <MpesaStatusBadge status={p.status} />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
