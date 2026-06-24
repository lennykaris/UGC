// AdminSubmissions.jsx
import React, { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, CheckCircle, AlertTriangle } from 'lucide-react';
import SubmissionRow from '../../components/SubmissionRow';
import { dbService } from '../../services/db';

export default function AdminSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Rejection modal
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [activeSubId, setActiveSubId] = useState(null);
  const [rejectFeedback, setRejectFeedback] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchAllSubmissions = async () => {
    try {
      setLoading(true);
      const list = await dbService.submissions.getSubmissions();
      setSubmissions(list);
    } catch (err) {
      console.error("Failed to load submissions queue", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllSubmissions();
  }, []);

  const handleApprove = async (subId) => {
    setError('');
    setSuccess('');
    setUpdating(true);
    try {
      await dbService.submissions.updateSubmissionStatus(subId, 'approved');
      setSuccess('Video submission approved successfully. Payout funds released.');
      await fetchAllSubmissions();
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
    setError('');
    setSuccess('');
    setUpdating(true);
    setShowRejectModal(false);
    try {
      await dbService.submissions.updateSubmissionStatus(activeSubId, 'rejected', rejectFeedback);
      setSuccess('Submission declined and feedback sent to creator.');
      await fetchAllSubmissions();
    } catch (err) {
      setError('Failed to reject submission.');
    } finally {
      setUpdating(false);
    }
  };

  const filteredSubmissions = submissions.filter(sub => {
    const briefTitle = sub.briefs?.title ? sub.briefs.title.toLowerCase() : '';
    const creatorHandle = sub.creator_profiles?.handle ? sub.creator_profiles.handle.toLowerCase() : '';
    const matchesSearch = briefTitle.includes(search.toLowerCase()) || creatorHandle.includes(search.toLowerCase());

    const matchesPlatform = platformFilter === 'all' || sub.platform.toLowerCase() === platformFilter.toLowerCase();
    const matchesStatus = statusFilter === 'all' || sub.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesPlatform && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Submissions Review Queue</h1>
        <p className="text-zinc-500 text-xs">Verify video platforms requirements, audit hashtags, approve payouts, and log feedback reviews</p>
      </div>

      {/* Filters Toolbar */}
      <div className="brand-card p-4 space-y-4 md:space-y-0 md:flex items-center gap-4 justify-between bg-brand-card/30">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search by creator or brief..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="brand-input pl-10 text-xs py-2.5 min-h-[40px]"
          />
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 text-zinc-500 text-xs mr-2 font-semibold">
            <SlidersHorizontal size={14} />
            <span>Filters:</span>
          </div>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Platforms</option>
            <option value="tiktok">TikTok</option>
            <option value="instagram">Instagram</option>
            <option value="twitter">X (Twitter)</option>
            <option value="youtube">YouTube</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="paid">Paid</option>
          </select>
        </div>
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

      {/* Submissions List */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">Loading queue...</div>
      ) : filteredSubmissions.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No video submissions found matching the criteria.
        </div>
      ) : (
        <div className="brand-card p-0 overflow-hidden">
          <div className="p-4 px-6 bg-brand-base/40 text-[10px] text-zinc-500 uppercase font-bold tracking-wider hidden md:grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="col-span-2">Creator & Brief details</div>
            <div className="grid grid-cols-3 col-span-2">
              <div>Views</div>
              <div>Conversions</div>
              <div>Status / Actions</div>
            </div>
          </div>

          <div className="divide-y divide-brand-border/20 px-6">
            {filteredSubmissions.map(sub => (
              <SubmissionRow
                key={sub.id}
                id={sub.id}
                platform={sub.platform}
                video_url={sub.video_url}
                views={sub.views}
                conversions={sub.conversions}
                status={sub.status}
                brief_title={sub.briefs?.title}
                creator_handle={sub.creator_profiles?.handle || '@creator'}
                submitted_at={sub.submitted_at}
                notes={sub.notes}
                onApprove={handleApprove}
                onReject={handleOpenRejectModal}
                isAdmin={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Rejection Feedback Modal Overlay */}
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
