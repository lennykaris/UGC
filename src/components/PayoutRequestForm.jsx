// PayoutRequestForm.jsx
import React, { useState, useEffect } from 'react';
import { Smartphone, CheckCircle, AlertTriangle } from 'lucide-react';

export default function PayoutRequestForm({ balance = 0, creatorPhone = '', onSubmitPayout }) {
  const [phone, setPhone] = useState(creatorPhone);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPhone(creatorPhone);
  }, [creatorPhone]);

  const validatePhone = (num) => {
    // Regex: Kenyan numbers matching (0|254|+254)7[0-9]{8} or 1[0-9]{8}
    const regex = /^(0|254|\+254)(7|1)[0-9]{8}$/;
    return regex.test(num.trim().replace(/\s+/g, ''));
  };

  const handleRequest = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (balance < 500) {
      setError('Minimum payout request is KES 500.');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Please enter a valid Kenyan Safaricom phone number (e.g. 07XXXXXXXX or +2547XXXXXXXX).');
      return;
    }

    setLoading(true);
    try {
      await onSubmitPayout(balance, phone);
      setSuccess(`Payout request for KES ${balance.toLocaleString()} has been submitted. Check notifications for M-Pesa confirmation.`);
    } catch (err) {
      setError(err.message || 'Failed to submit payout request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="brand-card">
      <div className="flex items-center justify-between pb-4 border-b border-brand-border/40">
        <div>
          <h3 className="font-bold text-lg text-[#F5F2ED]">Request M-Pesa Payout</h3>
          <p className="text-zinc-500 text-xs">Direct transfer to your mobile wallet</p>
        </div>
        
        {/* M-Pesa Branding badge */}
        <div className="bg-[#006600] text-white px-2.5 py-1 rounded-[6px] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-sm">
          <span>M-PESA</span>
        </div>
      </div>

      <form onSubmit={handleRequest} className="mt-6 space-y-4">
        {/* Balance Card */}
        <div className="bg-brand-base/40 p-4 border border-brand-border/20 rounded-[6px] flex justify-between items-center">
          <div>
            <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Withdrawable Balance</span>
            <span className="text-2xl font-bold text-brand-accent">KES {balance.toLocaleString()}</span>
          </div>
          
          {balance < 500 && (
            <span className="text-[10px] font-bold text-amber-500 bg-amber-950/40 border border-amber-500/20 px-2 py-1 rounded-[6px]">
              KES 500 Min.
            </span>
          )}
        </div>

        {/* Phone Input */}
        <div>
          <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
            M-Pesa Phone Number
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="07XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="brand-input pl-10"
              disabled={balance < 500 || loading}
            />
            <Smartphone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          </div>
        </div>

        {/* Feedback alerts */}
        {error && (
          <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
            <CheckCircle size={16} className="shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="brand-btn-primary w-full gap-2 uppercase tracking-wide text-sm font-bold min-h-[48px] cursor-pointer"
          disabled={balance < 500 || loading || success}
        >
          {loading ? 'Submitting...' : `Withdraw KES ${balance.toLocaleString()} via M-Pesa`}
        </button>
      </form>
    </div>
  );
}
