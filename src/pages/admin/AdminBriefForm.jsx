// AdminBriefForm.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';
import { dbService } from '../../services/db';

export default function AdminBriefForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [platforms, setPlatforms] = useState({ tiktok: true, instagram: false, twitter: false, youtube: false });
  const [contentFormat, setContentFormat] = useState('prediction_reveal');
  const [hookTemplate, setHookTemplate] = useState('');
  const [hashtags, setHashtags] = useState('BolveiPredicts, KenyanFootball');
  const [handles, setHandles] = useState('@bolvei');
  const [budgetPerVideo, setBudgetPerVideo] = useState(2000);
  const [maxCreators, setMaxCreators] = useState(5);
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('open');

  useEffect(() => {
    async function loadBrief() {
      if (!id) {
        // Set default deadline to 5 days in the future
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 5);
        setDeadline(futureDate.toISOString().split('T')[0]);
        return;
      }
      try {
        setLoading(true);
        const b = await dbService.briefs.getBriefById(id);
        if (!b) {
          setError('Brief not found.');
          return;
        }

        setTitle(b.title);
        setDescription(b.description || '');
        
        // Map platforms array to checkboxes
        const platMap = { tiktok: false, instagram: false, twitter: false, youtube: false };
        b.platform?.forEach(p => {
          if (p === 'tiktok') platMap.tiktok = true;
          if (p === 'instagram') platMap.instagram = true;
          if (p === 'twitter' || p === 'x') platMap.twitter = true;
          if (p === 'youtube') platMap.youtube = true;
        });
        setPlatforms(platMap);
        
        setContentFormat(b.content_format);
        setHookTemplate(b.hook_template || '');
        setHashtags(b.required_hashtags?.join(', ') || '');
        setHandles(b.required_handles?.join(', ') || '');
        setBudgetPerVideo(b.budget_per_video || 1500);
        setDeadline(new Date(b.deadline).toISOString().split('T')[0]);
        setStatus(b.status || 'open');
      } catch (err) {
        console.error("Failed to load brief editing values", err);
        setError('Error loading campaign data.');
      } finally {
        setLoading(false);
      }
    }
    loadBrief();
  }, [id]);

  const handlePlatformChange = (p) => {
    setPlatforms(prev => ({ ...prev, [p]: !prev[p] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate platforms selection
    const selectedPlatforms = Object.keys(platforms).filter(key => platforms[key]);
    if (selectedPlatforms.length === 0) {
      setError('Please select at least one publishing platform.');
      return;
    }

    // Validate deadline is at least 24 hours in the future
    const selectedDeadline = new Date(deadline);
    const minDeadline = new Date();
    minDeadline.setHours(minDeadline.getHours() + 24);
    if (selectedDeadline < minDeadline && !isEdit) {
      setError('Deadline must be at least 24 hours in the future.');
      return;
    }

    // Parse hashtags & handles
    const parsedHashtags = hashtags.split(',').map(s => s.trim().replace('#', '')).filter(Boolean);
    const parsedHandles = handles.split(',').map(s => s.trim()).filter(Boolean);

    setSubmitting(true);

    const briefData = {
      title,
      description,
      platform: selectedPlatforms,
      content_format: contentFormat,
      hook_template: hookTemplate,
      required_hashtags: parsedHashtags,
      required_handles: parsedHandles,
      budget_per_video: parseInt(budgetPerVideo) || 1000,
      deadline: new Date(deadline).toISOString(),
      status
    };

    try {
      if (isEdit) {
        await dbService.briefs.updateBrief(id, briefData);
        setSuccess(true);
        setTimeout(() => navigate('/admin/briefs'), 1500);
      } else {
        // Seed default admin creator
        briefData.created_by = "a1111111-1111-1111-1111-111111111111"; // admin
        await dbService.briefs.createBrief(briefData);
        setSuccess(true);
        setTimeout(() => navigate('/admin/briefs'), 1500);
      }
    } catch (err) {
      setError(err.message || 'Failed to save brief.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-16 text-zinc-500 text-sm">Loading campaign creator data...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Back link */}
      <div>
        <button
          onClick={() => navigate('/admin/briefs')}
          className="text-zinc-500 hover:text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to briefs directory</span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">
            {isEdit ? 'Modify Campaign Brief' : 'Create Campaign Brief'}
          </h1>
          <p className="text-zinc-500 text-xs">Define UGC guidelines, budgets, platforms, and validation tags</p>
        </div>

        <div className="brand-card">
          {success ? (
            <div className="py-8 text-center space-y-4">
              <div className="p-3 bg-emerald-500/15 rounded-full text-emerald-400 border border-emerald-500/20 w-12 h-12 flex items-center justify-center mx-auto">
                <CheckCircle size={24} />
              </div>
              <h3 className="font-bold text-[#F5F2ED] text-lg">Brief Saved Successfully!</h3>
              <p className="text-zinc-400 text-xs max-w-xs mx-auto">
                Redirecting back to the briefs directory...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2 items-start">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Title */}
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Brief Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arsenal vs Chelsea Score Predictor"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="brand-input text-xs"
                  disabled={submitting}
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Content description / Instructions
                </label>
                <textarea
                  required
                  placeholder="Write clear instructions detailing what the creator should showcase, discuss, or record..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="brand-input min-h-[120px] py-3 text-xs resize-none"
                  disabled={submitting}
                />
              </div>

              {/* Platforms Grid */}
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Publishing Platforms
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.keys(platforms).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handlePlatformChange(p)}
                      className={`py-2 px-3 text-xs font-bold uppercase border rounded-[6px] transition-colors cursor-pointer text-center ${
                        platforms[p]
                          ? 'border-brand-accent text-brand-accent bg-brand-accent/5'
                          : 'border-brand-border/40 text-zinc-400 bg-brand-base'
                      }`}
                      disabled={submitting}
                    >
                      {p === 'twitter' ? 'X (Twitter)' : p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content format & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Content format category
                  </label>
                  <select
                    value={contentFormat}
                    onChange={(e) => setContentFormat(e.target.value)}
                    className="brand-input text-xs"
                    disabled={submitting}
                  >
                    <option value="win_card">Win Card</option>
                    <option value="prediction_reveal">Prediction Reveal</option>
                    <option value="odds_insight">Odds Insight</option>
                    <option value="explainer">Explainer</option>
                    <option value="custom">Custom Brief</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Budget payout per video (KES)
                  </label>
                  <input
                    type="number"
                    required
                    value={budgetPerVideo}
                    onChange={(e) => setBudgetPerVideo(parseInt(e.target.value) || 0)}
                    className="brand-input text-xs font-bold font-mono text-emerald-400"
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Hook Templates */}
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Suggested Hook opening line
                </label>
                <input
                  type="text"
                  placeholder="e.g. I called it 🎯 Arsenal to win and they did..."
                  value={hookTemplate}
                  onChange={(e) => setHookTemplate(e.target.value)}
                  className="brand-input text-xs"
                  disabled={submitting}
                />
              </div>

              {/* Required Hashtags & Handles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Required Hashtags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    placeholder="BolveiWin, Matchday"
                    value={hashtags}
                    onChange={(e) => setHashtags(e.target.value)}
                    className="brand-input text-xs font-mono"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Required Handles (Comma Separated)
                  </label>
                  <input
                    type="text"
                    placeholder="@bolvei"
                    value={handles}
                    onChange={(e) => setHandles(e.target.value)}
                    className="brand-input text-xs font-mono"
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Deadline picker and Status select */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Campaign Deadline Date
                  </label>
                  <input
                    type="date"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="brand-input text-xs font-mono"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                    Brief Active Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="brand-input text-xs"
                    disabled={submitting}
                  >
                    <option value="open">Open (Active)</option>
                    <option value="closed">Closed (Locked)</option>
                    <option value="completed">Completed (Archived)</option>
                  </select>
                </div>
              </div>

              {/* Save trigger */}
              <button
                type="submit"
                disabled={submitting}
                className="brand-btn-primary w-full gap-2 uppercase tracking-wide text-xs font-bold min-h-[48px] cursor-pointer"
              >
                <Save size={16} />
                <span>{submitting ? 'Saving Campaign Brief...' : 'Save Campaign Brief'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
