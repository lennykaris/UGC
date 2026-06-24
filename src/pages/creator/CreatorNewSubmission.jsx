// CreatorNewSubmission.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Link2, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react';
import { dbService } from '../../services/db';

export default function CreatorNewSubmission({ currentUser }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [approvedBriefs, setApprovedBriefs] = useState([]);
  const [selectedBriefId, setSelectedBriefId] = useState('');
  const [platform, setPlatform] = useState('tiktok');
  const [videoUrl, setVideoUrl] = useState('');
  const [notes, setNotes] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadApprovedBriefs() {
      if (!currentUser) return;
      try {
        setLoading(true);
        // Fetch approved applications
        const apps = await dbService.applications.getApplications(currentUser.id);
        const approved = apps.filter(a => a.status === 'approved').map(a => a.briefs).filter(Boolean);

        // Filter out briefs that already have a submission
        const subs = await dbService.submissions.getSubmissions(currentUser.id);
        const submittedBriefIds = new Set(subs.map(s => s.brief_id));
        const filtered = approved.filter(b => !submittedBriefIds.has(b.id));

        setApprovedBriefs(filtered);

        // Pre-select from query param or default to first
        const paramBriefId = searchParams.get('brief_id');
        if (paramBriefId && filtered.some(b => b.id === paramBriefId)) {
          setSelectedBriefId(paramBriefId);
        } else if (filtered.length > 0) {
          setSelectedBriefId(filtered[0].id);
        }
      } catch (err) {
        console.error("Failed to load approved briefs", err);
      } finally {
        setLoading(false);
      }
    }
    loadApprovedBriefs();
  }, [currentUser, searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!selectedBriefId) {
      setError('Please select a campaign brief.');
      return;
    }

    // Basic URL validation
    if (!videoUrl.startsWith('http://') && !videoUrl.startsWith('https://')) {
      setError('Please enter a valid video URL starting with http:// or https://');
      return;
    }

    setSubmitting(true);
    try {
      await dbService.submissions.submitVideo(selectedBriefId, currentUser.id, platform, videoUrl, notes);
      setSuccess(true);
      setTimeout(() => {
        navigate('/creator/submissions');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to submit video URL.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/creator/submissions')}
          className="text-zinc-500 hover:text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to submissions</span>
        </button>
      </div>

      <div className="max-w-xl mx-auto space-y-6">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Submit Video</h1>
          <p className="text-zinc-500 text-xs">Post your finished UGC link here. Admins will verify requirements before approving earnings.</p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-zinc-500 text-sm">Loading approved briefs...</div>
        ) : approvedBriefs.length === 0 && !success ? (
          <div className="brand-card text-center py-12 space-y-4">
            <AlertTriangle size={24} className="text-amber-500 mx-auto" />
            <p className="text-[#F5F2ED] text-sm font-bold">No Approved Campaigns Available</p>
            <p className="text-zinc-400 text-xs max-w-sm mx-auto">
              You must apply to campaigns and receive admin approval before submitting content links.
            </p>
            <Link
              to="/creator/briefs"
              className="brand-btn-secondary mt-4 py-2 px-6 text-xs uppercase font-bold inline-block"
            >
              Browse Open Briefs
            </Link>
          </div>
        ) : (
          <div className="brand-card">
            {success ? (
              <div className="py-8 text-center space-y-4">
                <div className="p-3 bg-emerald-500/15 rounded-full text-emerald-400 border border-emerald-500/20 w-12 h-12 flex items-center justify-center mx-auto">
                  <CheckCircle size={24} />
                </div>
                <h3 className="font-bold text-[#F5F2ED] text-lg">Submission Successful!</h3>
                <p className="text-zinc-400 text-xs max-w-xs mx-auto">
                  Your video link has been locked in. Redirecting you to your submissions logs...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Brief selection */}
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Select Campaign Brief
                  </label>
                  <select
                    value={selectedBriefId}
                    onChange={(e) => setSelectedBriefId(e.target.value)}
                    className="brand-input text-xs"
                    disabled={submitting}
                  >
                    {approvedBriefs.map(b => (
                      <option key={b.id} value={b.id}>{b.title} (KES {b.budget_per_video.toLocaleString()})</option>
                    ))}
                  </select>
                </div>

                {/* Platform selection */}
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Publishing Platform
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['tiktok', 'instagram', 'twitter', 'youtube'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPlatform(p)}
                        className={`py-2 text-xs font-bold uppercase border rounded-[6px] transition-colors cursor-pointer ${
                          platform === p
                            ? 'border-brand-accent text-brand-accent bg-brand-accent/5'
                            : 'border-brand-border/40 text-zinc-400 bg-brand-base'
                        }`}
                        disabled={submitting}
                      >
                        {p === 'twitter' ? 'X / Twitter' : p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Video URL */}
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Video URL / Link
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. https://tiktok.com/@handle/video/..."
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="brand-input pl-10 text-xs font-mono"
                      disabled={submitting}
                    />
                    <Link2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Creator Notes to Admin (Optional)
                  </label>
                  <div className="relative">
                    <textarea
                      placeholder="Add match references or feedback details for verification..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="brand-input pl-10 py-3 text-xs min-h-[100px] resize-none"
                      disabled={submitting}
                    />
                    <MessageSquare size={16} className="absolute left-3.5 top-4 text-zinc-500" />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="brand-btn-primary w-full uppercase tracking-wide text-xs font-bold min-h-[48px] cursor-pointer"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting Video...' : 'Submit Video Link'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
