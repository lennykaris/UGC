// CreatorBriefDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Coins, Users, Hash, AtSign, Play, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import ReferralLinkBox from '../../components/ReferralLinkBox';
import StatusBadge from '../../components/StatusBadge';
import { dbService } from '../../services/db';

export default function CreatorBriefDetail({ currentUser }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [brief, setBrief] = useState(null);
  const [application, setApplication] = useState(null);
  const [referralLink, setReferralLink] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      if (!currentUser || !id) return;
      try {
        setLoading(true);
        // Load Brief
        const b = await dbService.briefs.getBriefById(id);
        if (!b) {
          setError('Brief not found.');
          return;
        }
        setBrief(b);

        // Load Application
        const apps = await dbService.applications.getApplications(currentUser.id);
        const app = apps.find(a => a.brief_id === id);
        setApplication(app);

        // Load Referral Link
        const ref = await dbService.referrals.getReferralLink(currentUser.id, id);
        setReferralLink(ref);

        // Load Submission
        const subs = await dbService.submissions.getSubmissions(currentUser.id);
        const sub = subs.find(s => s.brief_id === id);
        setSubmission(sub);
      } catch (err) {
        console.error("Failed to load brief detail data", err);
        setError('Error loading campaign brief details.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [currentUser, id]);

  const handleApply = async () => {
    if (!currentUser || !brief) return;
    setApplying(true);
    setError('');
    try {
      const app = await dbService.applications.applyToBrief(brief.id, currentUser.id);
      setApplication(app);
    } catch (err) {
      setError(err.message || 'Failed to submit application.');
    } finally {
      setApplying(false);
    }
  };

  const getFormatTitle = (format) => {
    if (!format) return '';
    return format.replace('_', ' ').toUpperCase();
  };

  if (loading) {
    return <div className="text-center py-16 text-zinc-500 text-sm">Loading brief details...</div>;
  }

  if (error && !brief) {
    return (
      <div className="brand-card text-center py-12 max-w-lg mx-auto space-y-4">
        <AlertTriangle size={24} className="text-rose-500 mx-auto" />
        <p className="text-[#F5F2ED] font-bold">{error}</p>
        <button onClick={() => navigate('/creator/briefs')} className="brand-btn-secondary py-2 px-6 text-xs uppercase font-bold">
          Back to briefs
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Back Link */}
      <div>
        <button
          onClick={() => navigate('/creator/briefs')}
          className="text-zinc-500 hover:text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to briefs</span>
        </button>
      </div>

      {/* Main Brief Info Header */}
      <div className="brand-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex gap-1.5 flex-wrap items-center">
            {brief.platform.map(p => (
              <span key={p} className="text-[10px] font-bold px-2 py-0.5 border border-brand-border bg-brand-base rounded-[6px] uppercase tracking-wider text-brand-accent">
                {p}
              </span>
            ))}
            <span className="text-[10px] font-bold bg-brand-accent/5 border border-brand-accent/25 px-2.5 py-0.5 rounded-[6px] text-brand-accent uppercase tracking-wider">
              {getFormatTitle(brief.content_format)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F2ED] mt-3">{brief.title}</h1>
        </div>

        {/* Budget Strip */}
        <div className="bg-brand-base/40 p-4 border border-brand-border/20 rounded-[6px] flex items-center gap-6 min-w-[200px] justify-between md:justify-end">
          <div>
            <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Payout Rate</span>
            <span className="text-xl font-bold text-brand-accent">KES {brief.budget_per_video.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-500 uppercase font-semibold block">Days Remaining</span>
            <span className="text-amber-400 text-sm font-semibold block mt-1">
              {Math.max(0, Math.ceil((new Date(brief.deadline) - new Date()) / (1000 * 60 * 60 * 24)))} days
            </span>
          </div>
        </div>
      </div>

      {/* Body content splitting instructions and application status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Detailed Guidelines */}
        <div className="lg:col-span-2 space-y-6">
          <div className="brand-card space-y-6">
            <div>
              <h3 className="brand-display text-lg font-bold text-brand-accent">Campaign Description</h3>
              <p className="text-zinc-300 text-xs mt-2.5 leading-relaxed">{brief.description}</p>
            </div>

            {/* Hook Templates */}
            {brief.hook_template && (
              <div className="pt-4 border-t border-brand-border/20">
                <h3 className="brand-display text-lg font-bold text-brand-accent">Suggested Hook Template</h3>
                <div className="bg-brand-base/50 p-4 border border-brand-border/10 rounded-[6px] mt-2.5 text-xs text-[#F5F2ED] italic font-medium">
                  "{brief.hook_template}"
                </div>
              </div>
            )}

            {/* Hashtags and Handles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-border/20">
              <div>
                <h4 className="brand-display text-sm font-bold text-zinc-400 flex items-center gap-1.5">
                  <Hash size={14} className="text-brand-accent" />
                  <span>Required Hashtags</span>
                </h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {brief.required_hashtags?.map(h => (
                    <span key={h} className="text-xs font-semibold font-mono text-brand-accent bg-brand-accent/5 px-2 py-0.5 border border-brand-accent/10 rounded-[6px]">
                      #{h}
                    </span>
                  )) || <span className="text-xs text-zinc-500">None required</span>}
                </div>
              </div>

              <div>
                <h4 className="brand-display text-sm font-bold text-zinc-400 flex items-center gap-1.5">
                  <AtSign size={14} className="text-brand-accent" />
                  <span>Mention Handles</span>
                </h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {brief.required_handles?.map(h => (
                    <span key={h} className="text-xs font-semibold font-mono text-brand-accent bg-brand-accent/5 px-2 py-0.5 border border-brand-accent/10 rounded-[6px]">
                      {h}
                    </span>
                  )) || <span className="text-xs text-zinc-500">None required</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Unique Referral UTM Link box - Displayed only if application is approved! */}
          {application?.status === 'approved' && referralLink && (
            <div className="space-y-3">
              <h3 className="brand-display text-xl font-bold text-[#F5F2ED]">Your Affiliate Referral</h3>
              <ReferralLinkBox code={referralLink.code} />
            </div>
          )}
        </div>

        {/* Campaign application status sidebar */}
        <div className="space-y-6">
          <h3 className="brand-display text-xl font-bold text-[#F5F2ED]">Application Center</h3>
          
          <div className="brand-card space-y-6">
            
            {/* 1. No application yet */}
            {!application && (
              <div className="space-y-4 text-center sm:text-left">
                <p className="text-xs text-zinc-400 leading-relaxed">
                  You must apply to this campaign. The Bolvei admin team will review your profile verification status and rate details before approving.
                </p>
                
                {error && (
                  <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-2.5 rounded-[6px] text-xs flex gap-1.5">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="brand-btn-primary w-full gap-2 uppercase text-xs tracking-wider font-bold min-h-[44px] cursor-pointer"
                >
                  {applying ? 'Applying...' : 'Apply to Brief'}
                </button>
              </div>
            )}

            {/* 2. Application Pending */}
            {application && application.status === 'pending' && (
              <div className="space-y-4 text-center py-4">
                <div className="p-3 bg-amber-500/10 rounded-full w-12 h-12 flex items-center justify-center text-amber-400 mx-auto border border-amber-500/20">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-[#F5F2ED] text-sm uppercase tracking-wide">Application Pending</h4>
                  <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                    Admin is reviewing your profile metrics. We will notify you once approved so you can begin creation.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Application Rejected */}
            {application && application.status === 'rejected' && (
              <div className="space-y-4 text-center py-4">
                <div className="p-3 bg-rose-500/10 rounded-full w-12 h-12 flex items-center justify-center text-rose-400 mx-auto border border-rose-500/20">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-rose-400 text-sm uppercase tracking-wide">Application Declined</h4>
                  <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                    Unfortunately, this brief is closed to your niche or has run out of creator spots. Try applying to other open briefs.
                  </p>
                </div>
              </div>
            )}

            {/* 4. Application Approved */}
            {application && application.status === 'approved' && (
              <div className="space-y-5">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-emerald-500/10 rounded-full text-emerald-400 border border-emerald-500/20">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#F5F2ED] text-sm uppercase tracking-wide">Approved to Create</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold block">Lock-in Confirmed</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  Your registration for this campaign is approved! Generate the video matching the guides on the left, load it on your social channel, and submit the link below.
                </p>

                {/* Submissions flow */}
                {!submission ? (
                  <Link
                    to={`/creator/submissions/new?brief_id=${brief.id}`}
                    className="brand-btn-primary w-full py-2.5 text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5"
                  >
                    <Play size={12} fill="currentColor" />
                    <span>Submit Video Link</span>
                  </Link>
                ) : (
                  <div className="pt-4 border-t border-brand-border/30 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-medium">Video Submitted</span>
                      <StatusBadge status={submission.status} />
                    </div>
                    
                    <a
                      href={submission.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brand-btn-secondary w-full py-2 text-xs font-bold uppercase tracking-wider text-center block"
                    >
                      View Submitted Reel
                    </a>

                    {/* Show stats if approved/paid */}
                    {(submission.status === 'approved' || submission.status === 'paid') && (
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-brand-border/20 text-center">
                        <div className="bg-brand-base/40 p-2.5 border border-brand-border/10 rounded-[6px]">
                          <span className="text-[9px] uppercase text-zinc-500 font-bold block">Views</span>
                          <span className="text-sm font-extrabold text-[#F5F2ED]">{submission.views.toLocaleString()}</span>
                        </div>
                        <div className="bg-brand-base/40 p-2.5 border border-brand-border/10 rounded-[6px]">
                          <span className="text-[9px] uppercase text-zinc-500 font-bold block">Conversions</span>
                          <span className="text-sm font-extrabold text-brand-accent">{submission.conversions}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
