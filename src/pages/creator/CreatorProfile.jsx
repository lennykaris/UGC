// CreatorProfile.jsx
import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Save, BadgeCheck } from 'lucide-react';
import { dbService } from '../../services/db';

const NICHES = ['football', 'lifestyle', 'comedy', 'finance', 'fashion', 'tech', 'food', 'travel', 'gaming'];
const COUNTIES = [
  'Nairobi', 'Kiambu', 'Mombasa', 'Nakuru', 'Uasin Gishu', 'Kisumu', 'Kajiado', 'Machakos', 'Meru', 'Nyeri'
];

export default function CreatorProfile({ currentUser, onProfileUpdated }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [handle, setHandle] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('Nairobi');
  const [selectedNiches, setSelectedNiches] = useState([]);
  const [ratePerVideo, setRatePerVideo] = useState(0);

  // Social URLs
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [twitterUrl, setTwitterUrl] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');

  // Followers
  const [followersTiktok, setFollowersTiktok] = useState(0);
  const [followersInstagram, setFollowersInstagram] = useState(0);
  const [followersTwitter, setFollowersTwitter] = useState(0);
  const [followersYoutube, setFollowersYoutube] = useState(0);

  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.full_name || '');
      setPhone(currentUser.phone || '');
      
      const details = currentUser.details || {};
      setHandle(details.handle || '');
      setBio(details.bio || '');
      setLocation(details.location || 'Nairobi');
      setSelectedNiches(details.niche || []);
      setRatePerVideo(details.rate_per_video || 1000);

      setTiktokUrl(details.tiktok_url || '');
      setInstagramUrl(details.instagram_url || '');
      setTwitterUrl(details.twitter_url || '');
      setYoutubeUrl(details.youtube_url || '');

      setFollowersTiktok(details.follower_count_tiktok || 0);
      setFollowersInstagram(details.follower_count_instagram || 0);
      setFollowersTwitter(details.follower_count_twitter || 0);
      setFollowersYoutube(details.follower_count_youtube || 0);
    }
  }, [currentUser]);

  const handleToggleNiche = (n) => {
    setSelectedNiches(prev =>
      prev.includes(n) ? prev.filter(item => item !== n) : [...prev, n]
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const profileUpdates = {
        full_name: fullName,
        phone
      };

      const creatorUpdates = {
        handle,
        bio,
        location,
        niche: selectedNiches,
        rate_per_video: parseInt(ratePerVideo) || 0,
        tiktok_url: tiktokUrl,
        instagram_url: instagramUrl,
        twitter_url: twitterUrl,
        youtube_url: youtubeUrl,
        follower_count_tiktok: parseInt(followersTiktok) || 0,
        follower_count_instagram: parseInt(followersInstagram) || 0,
        follower_count_twitter: parseInt(followersTwitter) || 0,
        follower_count_youtube: parseInt(followersYoutube) || 0
      };

      await dbService.auth.updateProfile(profileUpdates, creatorUpdates);
      
      setSuccess('Profile updated successfully!');
      
      // Trigger App.js user reload
      if (onProfileUpdated) {
        onProfileUpdated();
      }
    } catch (err) {
      setError(err.message || 'Failed to update profile settings.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestVerification = async () => {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await dbService.creators.updateStatus(currentUser.id, 'pending');
      setSuccess('Verification request submitted successfully. Admins will verify your social accounts.');
      if (onProfileUpdated) onProfileUpdated();
    } catch (err) {
      setError(err.message || 'Failed to submit verification request.');
    } finally {
      setLoading(false);
    }
  };

  const details = currentUser?.details || {};
  const isVerified = details.verified;
  const verificationStatus = details.status; // pending | active | suspended

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Creator Profile</h1>
          <p className="text-zinc-500 text-xs">Configure your social connection handles, rates, and M-Pesa payout endpoints</p>
        </div>
        
        {/* Verification Tag */}
        {isVerified ? (
          <div className="bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 px-4 py-2 rounded-[6px] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
            <BadgeCheck size={18} className="text-emerald-400" />
            <span>Verified Account</span>
          </div>
        ) : verificationStatus === 'pending' ? (
          <div className="bg-amber-950/60 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-[6px] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
            <AlertCircle size={18} className="text-amber-400" />
            <span>Verification Pending Review</span>
          </div>
        ) : (
          <button
            onClick={handleRequestVerification}
            disabled={loading}
            className="brand-btn-secondary px-5 py-2 text-xs uppercase font-bold tracking-wider cursor-pointer"
          >
            Submit for Verification
          </button>
        )}
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns - Base & Social Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="brand-card space-y-5">
            <h3 className="brand-display text-lg font-bold text-brand-accent pb-2 border-b border-brand-border/30">
              Personal Credentials
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="brand-input"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Social Handle / Username
                </label>
                <input
                  type="text"
                  required
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  className="brand-input text-brand-accent font-semibold"
                  placeholder="@glenochieng"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                County Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="brand-input"
                disabled={loading}
              >
                {COUNTIES.map(c => <option key={c} value={c}>{c}, Kenya</option>)}
              </select>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                Creator Bio (Max 200 Characters)
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value.substring(0, 200))}
                className="brand-input py-3 min-h-[80px]"
                placeholder="Write a brief description about your content..."
                disabled={loading}
              />
              <span className="text-[10px] text-zinc-500 text-right block mt-1">
                {bio.length}/200 characters
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="brand-card space-y-5">
            <h3 className="brand-display text-lg font-bold text-brand-accent pb-2 border-b border-brand-border/30">
              Connected Social Accounts
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  TikTok URL
                </label>
                <input
                  type="text"
                  value={tiktokUrl}
                  onChange={(e) => setTiktokUrl(e.target.value)}
                  className="brand-input text-xs font-mono"
                  placeholder="https://tiktok.com/@..."
                  disabled={loading}
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  Instagram URL
                </label>
                <input
                  type="text"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  className="brand-input text-xs font-mono"
                  placeholder="https://instagram.com/..."
                  disabled={loading}
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  X (Twitter) URL
                </label>
                <input
                  type="text"
                  value={twitterUrl}
                  onChange={(e) => setTwitterUrl(e.target.value)}
                  className="brand-input text-xs font-mono"
                  placeholder="https://x.com/..."
                  disabled={loading}
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">
                  YouTube URL
                </label>
                <input
                  type="text"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  className="brand-input text-xs font-mono"
                  placeholder="https://youtube.com/c/..."
                  disabled={loading}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Niches, Followers, Rates, and Save */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Niche Selector */}
          <div className="brand-card p-5 space-y-3">
            <h3 className="brand-display text-sm font-bold text-zinc-400 uppercase tracking-wider pb-2 border-b border-brand-border/30">
              Content Niches
            </h3>
            <div className="flex flex-wrap gap-2 pt-1.5">
              {NICHES.map((n) => {
                const isSelected = selectedNiches.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleToggleNiche(n)}
                    className={`text-xs px-3 py-1.5 rounded-[6px] border transition-colors cursor-pointer uppercase font-semibold ${
                      isSelected
                        ? 'border-brand-accent text-brand-base bg-brand-accent'
                        : 'border-brand-border/40 text-zinc-400 hover:border-brand-accent/50'
                    }`}
                    disabled={loading}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Follower counts */}
          <div className="brand-card p-5 space-y-4">
            <h3 className="brand-display text-sm font-bold text-zinc-400 uppercase tracking-wider pb-2 border-b border-brand-border/30">
              Manual Follower Counts
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">TikTok</span>
                <input
                  type="number"
                  value={followersTiktok}
                  onChange={(e) => setFollowersTiktok(parseInt(e.target.value) || 0)}
                  className="brand-input py-1 px-2.5 max-w-[120px] min-h-[36px] text-right font-mono"
                  disabled={loading}
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">Instagram</span>
                <input
                  type="number"
                  value={followersInstagram}
                  onChange={(e) => setFollowersInstagram(parseInt(e.target.value) || 0)}
                  className="brand-input py-1 px-2.5 max-w-[120px] min-h-[36px] text-right font-mono"
                  disabled={loading}
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">X (Twitter)</span>
                <input
                  type="number"
                  value={followersTwitter}
                  onChange={(e) => setFollowersTwitter(parseInt(e.target.value) || 0)}
                  className="brand-input py-1 px-2.5 max-w-[120px] min-h-[36px] text-right font-mono"
                  disabled={loading}
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">YouTube</span>
                <input
                  type="number"
                  value={followersYoutube}
                  onChange={(e) => setFollowersYoutube(parseInt(e.target.value) || 0)}
                  className="brand-input py-1 px-2.5 max-w-[120px] min-h-[36px] text-right font-mono"
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Pricing Rate & Mobile payout */}
          <div className="brand-card p-5 space-y-4">
            <h3 className="brand-display text-sm font-bold text-zinc-400 uppercase tracking-wider pb-2 border-b border-brand-border/30">
              Rates & Withdrawals
            </h3>

            <div>
              <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">
                Rate per Video (KES)
              </label>
              <input
                type="number"
                value={ratePerVideo}
                onChange={(e) => setRatePerVideo(parseInt(e.target.value) || 0)}
                className="brand-input text-emerald-400 font-bold font-mono text-base"
                placeholder="Rate in KES"
                disabled={loading}
              />
              <span className="text-[9px] text-zinc-500 mt-1 block">
                Brand pricing rate used for campaigns (Phase 3)
              </span>
            </div>

            <div>
              <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">
                M-Pesa phone number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="brand-input font-mono text-xs"
                placeholder="07XXXXXXXX"
                disabled={loading}
              />
            </div>
          </div>

          {/* Action Save alerts */}
          <div className="space-y-3">
            {error && (
              <div className="bg-rose-950/40 border border-rose-500/30 text-rose-400 p-3 rounded-[6px] text-xs flex gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-[6px] text-xs flex gap-2">
                <CheckCircle size={16} className="shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="brand-btn-primary w-full gap-2 uppercase tracking-wide text-xs font-bold min-h-[48px] cursor-pointer"
            >
              <Save size={16} />
              <span>{loading ? 'Saving Settings...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
