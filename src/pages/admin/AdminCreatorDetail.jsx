// AdminCreatorDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ShieldAlert, Award, AlertTriangle, Eye, UserCheck, DollarSign, Smartphone } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import SubmissionRow from '../../components/SubmissionRow';
import MpesaStatusBadge from '../../components/MpesaStatusBadge';
import { dbService } from '../../services/db';

export default function AdminCreatorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [creator, setCreator] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Rejection modal state
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [activeSubId, setActiveSubId] = useState(null);
  const [rejectFeedback, setRejectFeedback] = useState('');

  const loadCreatorDetails = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await dbService.creators.getCreatorById(id);
      if (!data) {
        setError('Creator profile not found.');
        return;
      }
      setCreator(data);

      const subsList = await dbService.submissions.getSubmissions(id);
      setSubmissions(subsList);

      const payoutsList = await dbService.payouts.getPayouts(id);
      setPayouts(payoutsList);
    } catch (err) {
      console.error("Failed to load creator detail data", err);
      setError('Error loading creator profile details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCreatorDetails();
  }, [id]);

  const handleToggleVerify = async () => {
    if (!creator) return;
    setUpdating(true);
    try {
      const nextVerified = !creator.verified;
      await dbService.creators.toggleVerification(creator.id, nextVerified);
      setCreator(prev => ({ ...prev, verified: nextVerified }));
      setSuccess(`Creator verification status updated to ${nextVerified ? 'Verified' : 'Unverified'}.`);
    } catch (err) {
      setError('Failed to update verification status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleStatusChange = async (e) => {
    const nextStatus = e.target.value;
    if (!creator) return;
    setUpdating(true);
    try {
      await dbService.creators.updateStatus(creator.id, nextStatus);
      setCreator(prev => ({ ...prev, status: nextStatus }));
      setSuccess(`Account status updated to ${nextStatus.toUpperCase()}.`);
    } catch (err) {
      setError('Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleApproveSubmission = async (subId) => {
    setUpdating(true);
    try {
      await dbService.submissions.updateSubmissionStatus(subId, 'approved');
      setSuccess('Submission approved successfully. Earnings added to balance.');
      await loadCreatorDetails();
    } catch (err) {
      setError('Failed to approve submission.');
    } finally {
      setUpdating(false);
    }
  };

  const handleOpenRejectModal = (subId) => {
    setActiveSubId(subId);
    setRejectFeedback('');
    setShowRejectModal(true);
  };

  const handleConfirmReject = async () => {
    if (!activeSubId || !rejectFeedback.trim()) return;
    setUpdating(true);
    setShowRejectModal(false);
    try {
      await dbService.submissions.updateSubmissionStatus(activeSubId, 'rejected', rejectFeedback);
      setSuccess('Submission rejected with feedback successfully.');
      await loadCreatorDetails();
    } catch (err) {
      setError('Failed to reject submission.');
    } finally {
      setUpdating(false);
    }
  };

  // Calculations
  const approvedPaidSubs = submissions.filter(s => s.status === 'approved' || s.status === 'paid');
  const totalViews = approvedPaidSubs.reduce((sum, s) => sum + s.views, 0);
  const totalConversions = approvedPaidSubs.reduce((sum, s) => sum + s.conversions, 0);
  const totalEarned = approvedPaidSubs.reduce((sum, s) => {
    const rate = creator?.rate_per_video || s.briefs?.budget_per_video || 1500;
    return sum + rate;
  }, 0);

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  if (loading) {
    return <div className="text-center py-16 text-zinc-500 text-sm">Loading creator specifications...</div>;
  }

  if (error && !creator) {
    return (
      <div className="brand-card text-center py-12 max-w-lg mx-auto space-y-4">
        <AlertTriangle size={24} className="text-rose-500 mx-auto" />
        <p className="text-[#F5F2ED] font-bold">{error}</p>
        <button onClick={() => navigate('/admin/creators')} className="brand-btn-secondary py-2 px-6 text-xs uppercase font-bold">
          Back to list
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/admin/creators')}
          className="text-zinc-500 hover:text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to creator listing</span>
        </button>
      </div>

      {/* Grid: Profile and Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Creator Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="brand-card space-y-6">
            
            {/* Avatar & Handle */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-[6px] border border-brand-accent/30 bg-brand-base flex items-center justify-center font-bold text-3xl text-brand-accent mx-auto">
                {creator.profiles?.full_name.charAt(0)}
              </div>
              
              <h2 className="text-xl font-bold text-[#F5F2ED] mt-4">{creator.profiles?.full_name}</h2>
              <span className="text-brand-accent text-xs font-semibold">{creator.handle}</span>
              
              <div className="flex items-center justify-center gap-2 mt-3">
                {creator.verified && (
                  <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-2 py-0.5 rounded-[4px]">
                    VERIFIED
                  </span>
                )}
                <StatusBadge status={creator.status} />
              </div>
            </div>

            <p className="text-xs text-zinc-400 text-center leading-relaxed italic bg-brand-base/40 p-3 rounded-[6px] border border-brand-border/10">
              "{creator.bio || 'No biography written.'}"
            </p>

            {/* Quick Details */}
            <div className="space-y-3.5 text-xs pt-4 border-t border-brand-border/30">
              <div className="flex justify-between">
                <span className="text-zinc-500">Location County</span>
                <span className="font-semibold text-[#F5F2ED]">{creator.location}, Kenya</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">M-Pesa Phone</span>
                <span className="font-semibold text-[#F5F2ED] font-mono">+{creator.profiles?.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Rate per video</span>
                <span className="font-bold text-brand-accent">KES {creator.rate_per_video.toLocaleString()}</span>
              </div>
            </div>

            {/* Admin Verification Controls */}
            <div className="pt-6 border-t border-brand-border/30 space-y-4">
              <h4 className="brand-display text-xs font-bold text-zinc-400 tracking-wider">Account Operations</h4>
              
              {/* Verification Button */}
              <button
                onClick={handleToggleVerify}
                disabled={updating}
                className="brand-btn-secondary w-full py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Award size={14} />
                <span>{creator.verified ? 'Revoke Verification' : 'Verify Creator Profile'}</span>
              </button>

              {/* Status drop selector */}
              <div>
                <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">
                  Account Status Mode
                </label>
                <select
                  value={creator.status}
                  onChange={handleStatusChange}
                  disabled={updating}
                  className="brand-input text-xs"
                >
                  <option value="pending">Pending review</option>
                  <option value="active">Active (Granted)</option>
                  <option value="suspended">Suspended (Blocked)</option>
                </select>
              </div>
            </div>
            
          </div>
        </div>

        {/* Right Stats and Submissions Lists */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="brand-card p-4 text-center">
              <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Total Views</span>
              <span className="text-lg font-bold text-[#F5F2ED] mt-1 block">{formatNumber(totalViews)}</span>
            </div>
            <div className="brand-card p-4 text-center">
              <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Conversions</span>
              <span className="text-lg font-bold text-brand-accent mt-1 block">{totalConversions}</span>
            </div>
            <div className="brand-card p-4 text-center">
              <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Revenues Paid</span>
              <span className="text-lg font-bold text-emerald-400 mt-1 block">KES {totalEarned.toLocaleString()}</span>
            </div>
          </div>

          {/* Alerts alerts */}
          {success && (
            <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-[6px] text-xs flex gap-2">
              <CheckCircle size={16} className="shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Submissions queue */}
          <div className="space-y-4">
            <h3 className="brand-display text-xl font-bold text-[#F5F2ED]">Creator Video Submissions</h3>
            
            <div className="brand-card p-0 overflow-hidden divide-y divide-brand-border/30">
              {submissions.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-xs">No video submissions recorded for this creator.</div>
              ) : (
                <div className="px-6 divide-y divide-brand-border/20">
                  {submissions.map(sub => (
                    <SubmissionRow
                      key={sub.id}
                      id={sub.id}
                      platform={sub.platform}
                      video_url={sub.video_url}
                      views={sub.views}
                      conversions={sub.conversions}
                      status={sub.status}
                      brief_title={sub.briefs?.title}
                      submitted_at={sub.submitted_at}
                      notes={sub.notes}
                      onApprove={handleApproveSubmission}
                      onReject={handleOpenRejectModal}
                      isAdmin={true}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Payouts queue */}
          <div className="space-y-4">
            <h3 className="brand-display text-xl font-bold text-[#F5F2ED]">Creator M-Pesa Payouts</h3>
            
            <div className="brand-card p-0 overflow-hidden">
              {payouts.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-xs">No payouts processed yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                        <th className="p-4 px-6">Requested Date</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Mobile Wallet</th>
                        <th className="p-4">Transaction ID</th>
                        <th className="p-4 text-right pr-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border/20">
                      {payouts.map(p => (
                        <tr key={p.id} className="hover:bg-brand-card/25 transition-colors">
                          <td className="p-4 px-6 text-zinc-400">{new Date(p.requested_at).toLocaleDateString('en-KE')}</td>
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
          </div>
          
        </div>
      </div>

      {/* Rejection Feedback Modal overlay */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="brand-card w-full max-w-md space-y-4">
            <div>
              <h3 className="font-bold text-lg text-[#F5F2ED] uppercase tracking-wide">Decline Video Submission</h3>
              <p className="text-zinc-500 text-xs">Write a comment explaining what requirements were not met so the creator can fix it.</p>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                Decline Reason / Feedback
              </label>
              <textarea
                required
                placeholder="e.g. Video is missing the required hashtag #BolveiWin, or video resolution is distorted..."
                value={rejectFeedback}
                onChange={(e) => setRejectFeedback(e.target.value)}
                className="brand-input min-h-[100px] py-3 text-xs resize-none"
              />
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <button
                onClick={() => setShowRejectModal(false)}
                className="brand-btn-secondary px-4 py-2 min-h-[38px] text-xs font-bold uppercase cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                onClick={handleConfirmReject}
                disabled={!rejectFeedback.trim()}
                className="brand-btn-primary px-5 py-2 min-h-[38px] text-xs font-bold uppercase cursor-pointer bg-rose-500 text-white"
              >
                Decline submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
