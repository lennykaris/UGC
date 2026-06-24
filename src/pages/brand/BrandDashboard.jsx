// BrandDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Users, PlusCircle, MessageSquare, BadgeCheck, LogOut, Menu, X, CheckCircle } from 'lucide-react';
import CreatorCard from '../../components/CreatorCard';
import { dbService } from '../../services/db';

const NICHES = ['football', 'lifestyle', 'comedy', 'tech', 'gaming', 'fashion'];

export default function BrandDashboard({ currentUser, onLogout }) {
  const navigate = useNavigate();
  
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Navigation Tabs: 'creators' or 'campaigns'
  const [activeTab, setActiveTab] = useState('creators');

  // Filters
  const [search, setSearch] = useState('');
  const [nicheFilter, setNicheFilter] = useState('all');
  const [followerFilter, setFollowerFilter] = useState('all');

  // Modal controls
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [briefTitle, setBriefTitle] = useState('');
  const [briefDesc, setBriefDesc] = useState('');
  const [briefSuccess, setBriefSuccess] = useState(false);

  // Brand Mock Campaigns state
  const [brandCampaigns, setBrandCampaigns] = useState([
    { id: 'bc-1', title: 'Summer Football Prediction Reveal', platforms: ['tiktok'], budget: 25000, creatorsCount: 3, status: 'active' },
    { id: 'bc-2', title: 'Winner Receipt Win Card Campaign', platforms: ['tiktok', 'instagram'], budget: 45000, creatorsCount: 6, status: 'active' }
  ]);

  useEffect(() => {
    async function loadCreators() {
      try {
        setLoading(true);
        const list = await dbService.creators.getCreatorsList();
        // Only verified or active creators in brand search
        setCreators(list.filter(c => c.status === 'active'));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadCreators();
  }, []);

  const handleOpenContact = (creator) => {
    setSelectedCreator(creator);
    setBriefTitle('');
    setBriefDesc('');
    setBriefSuccess(false);
    setShowContactModal(true);
  };

  const handleSendBrief = (e) => {
    e.preventDefault();
    if (!briefTitle.trim() || !briefDesc.trim()) return;

    // Simulate sending brief
    setBriefSuccess(true);
    
    // Add to campaigns
    const newCampaign = {
      id: 'bc-' + Math.random().toString(36).substring(2, 5),
      title: briefTitle,
      platforms: ['tiktok'],
      budget: selectedCreator.rate_per_video,
      creatorsCount: 1,
      status: 'active'
    };

    setTimeout(() => {
      setBrandCampaigns(prev => [newCampaign, ...prev]);
      setShowContactModal(false);
      setBriefSuccess(false);
      setActiveTab('campaigns');
    }, 1500);
  };

  const handleLogout = async () => {
    await dbService.auth.signOut();
    onLogout();
    navigate('/login');
  };

  // Filter creators
  const filteredCreators = creators.filter(c => {
    const handleClean = c.handle ? c.handle.toLowerCase() : '';
    const nameClean = c.profiles?.full_name ? c.profiles.full_name.toLowerCase() : '';
    const matchesSearch = handleClean.includes(search.toLowerCase()) || nameClean.includes(search.toLowerCase());

    const matchesNiche = nicheFilter === 'all' || c.niche.includes(nicheFilter);

    const followers = c.follower_count_tiktok + c.follower_count_instagram + c.follower_count_twitter;
    let matchesFollowers = true;
    if (followerFilter === 'small') matchesFollowers = followers < 10000;
    else if (followerFilter === 'mid') matchesFollowers = followers >= 10000 && followers < 40000;
    else if (followerFilter === 'large') matchesFollowers = followers >= 40000;

    return matchesSearch && matchesNiche && matchesFollowers;
  });

  return (
    <div className="min-h-screen bg-brand-base flex flex-col md:flex-row text-[#F5F2ED]">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 border-b border-brand-border bg-brand-card z-40 sticky top-0">
        <span className="brand-display text-xl font-bold text-brand-accent tracking-wider">BRAND PLATFORM</span>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-zinc-400 hover:text-brand-accent cursor-pointer min-h-[44px]"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Layout */}
      <aside className={`fixed inset-y-0 left-0 bg-brand-card border-r border-brand-border/40 w-64 transform ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 transition-transform duration-200 ease-in-out z-50 md:sticky md:flex flex-col justify-between h-screen`}>
        
        <div className="flex flex-col">
          {/* Logo */}
          <div className="hidden md:flex items-center p-6 border-b border-brand-border/40">
            <span className="brand-display text-2xl font-bold text-brand-accent tracking-wider">BRAND CENTER</span>
          </div>

          {/* Profile Details */}
          {currentUser && (
            <div className="p-4 border-b border-brand-border/30 bg-brand-base/25 flex items-center gap-3">
              <div className="w-9 h-9 rounded-[6px] bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center font-bold text-brand-accent">
                B
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm truncate text-[#F5F2ED]">{currentUser.full_name}</p>
                <p className="text-[9px] text-zinc-500 font-semibold tracking-wider uppercase">BRAND CLIENT</p>
              </div>
            </div>
          )}

          {/* Navigation links */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => { setActiveTab('creators'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold rounded-[6px] transition-colors cursor-pointer ${
                activeTab === 'creators'
                  ? 'bg-brand-accent text-brand-base'
                  : 'text-zinc-400 hover:text-[#F5F2ED] hover:bg-brand-base/20'
              }`}
              style={{ minHeight: '48px' }}
            >
              <Users size={18} />
              <span>Find Creators</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('campaigns'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold rounded-[6px] transition-colors cursor-pointer ${
                activeTab === 'campaigns'
                  ? 'bg-brand-accent text-brand-base'
                  : 'text-zinc-400 hover:text-[#F5F2ED] hover:bg-brand-base/20'
              }`}
              style={{ minHeight: '48px' }}
            >
              <PlusCircle size={18} />
              <span>My Campaigns</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-brand-border/40">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 rounded-[6px] transition-colors cursor-pointer"
            style={{ minHeight: '48px' }}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="hidden md:flex items-center justify-between px-12 py-4 border-b border-brand-border/40 bg-brand-card/25 backdrop-blur-md sticky top-0 z-40">
          <h2 className="brand-display text-lg font-bold text-zinc-500 uppercase tracking-widest">
            {activeTab === 'creators' ? 'Creator Marketplace' : 'Campaign Management'}
          </h2>
          <span className="text-[10px] font-bold bg-brand-accent/10 border border-brand-accent/30 text-brand-accent px-3 py-1 rounded-[6px]">
            Phase 3 Sandbox Scaffolding
          </span>
        </header>

        <main className="flex-1 p-6 sm:p-12 max-w-7xl w-full mx-auto animate-in fade-in duration-200">
          
          {/* TAB 1: Find Creators Marketplace */}
          {activeTab === 'creators' ? (
            <div className="space-y-6">
              <div>
                <h1 className="brand-display text-2xl font-bold text-[#F5F2ED]">Creator Marketplace</h1>
                <p className="text-zinc-500 text-xs">Browse verified Kenyan content creators. Review follower sizes, pricing, and campaign rates.</p>
              </div>

              {/* Search & filters toolbar */}
              <div className="brand-card p-4 space-y-4 md:space-y-0 md:flex items-center gap-4 justify-between bg-brand-card/30">
                <div className="relative flex-1 min-w-[200px]">
                  <input
                    type="text"
                    placeholder="Search by creator name or handle..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="brand-input pl-10 text-xs py-2.5 min-h-[40px]"
                  />
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <SlidersHorizontal size={14} className="text-zinc-500" />
                  
                  <select
                    value={nicheFilter}
                    onChange={(e) => setNicheFilter(e.target.value)}
                    className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px]"
                  >
                    <option value="all">All Niches</option>
                    {NICHES.map(n => <option key={n} value={n}>{n.toUpperCase()}</option>)}
                  </select>

                  <select
                    value={followerFilter}
                    onChange={(e) => setFollowerFilter(e.target.value)}
                    className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px]"
                  >
                    <option value="all">Follower Sizes (All)</option>
                    <option value="small">&lt; 10k Followers</option>
                    <option value="mid">10k - 40k Followers</option>
                    <option value="large">40k+ Followers</option>
                  </select>
                </div>
              </div>

              {/* Creators Grid */}
              {loading ? (
                <div className="text-center py-12 text-zinc-500 text-xs">Loading marketplace directory...</div>
              ) : filteredCreators.length === 0 ? (
                <div className="brand-card text-center py-12 text-zinc-500 text-xs border-dashed border-zinc-800">
                  No creators match your filters.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCreators.map(c => (
                    <CreatorCard
                      key={c.id}
                      handle={c.handle}
                      niche={c.niche}
                      follower_count_total={c.follower_count_tiktok + c.follower_count_instagram + c.follower_count_twitter}
                      views_generated={c.verified ? 45000 : 12000}
                      verified={c.verified}
                      rate_per_video={c.rate_per_video}
                      onContact={() => handleOpenContact(c)}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            
            /* TAB 2: Campaigns Scaffolding */
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="brand-display text-2xl font-bold text-[#F5F2ED]">My Active Campaigns</h1>
                  <p className="text-zinc-500 text-xs">Browse briefs commissioned by your brand and track payouts</p>
                </div>
              </div>

              {/* Campaigns list */}
              <div className="brand-card p-0 overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                      <th className="p-4 px-6">Campaign Brief Name</th>
                      <th className="p-4">Required Channels</th>
                      <th className="p-4">Budget Committed</th>
                      <th className="p-4">Assigned Creators</th>
                      <th className="p-4 text-right pr-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/20">
                    {brandCampaigns.map(c => (
                      <tr key={c.id} className="hover:bg-brand-card/25 transition-colors">
                        <td className="p-4 px-6 font-bold text-[#F5F2ED]">{c.title}</td>
                        <td className="p-4 uppercase font-mono text-zinc-500">
                          {c.platforms.join(', ')}
                        </td>
                        <td className="p-4 font-bold text-brand-accent">KES {c.budget.toLocaleString()}</td>
                        <td className="p-4 text-zinc-400 font-semibold">{c.creatorsCount} creators</td>
                        <td className="p-4 text-right pr-6">
                          <span className="brand-badge border border-emerald-500/30 bg-emerald-950/40 text-emerald-400">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Contact Creator / Send Brief Modal */}
      {showContactModal && selectedCreator && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-6 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="brand-card w-full max-w-md space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-brand-border/40">
              <div className="p-2 bg-brand-accent/15 text-brand-accent rounded-[6px]">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#F5F2ED] uppercase tracking-wide">Direct Commission Brief</h3>
                <span className="text-[10px] text-zinc-500 font-semibold block">Hire {selectedCreator.handle}</span>
              </div>
            </div>

            {briefSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="p-3 bg-emerald-500/15 rounded-full text-emerald-400 border border-emerald-500/20 w-12 h-12 flex items-center justify-center mx-auto">
                  <CheckCircle size={24} />
                </div>
                <h4 className="font-bold text-[#F5F2ED] text-sm">Brief Sent Successfully!</h4>
                <p className="text-zinc-500 text-[11px] max-w-xs mx-auto">
                  Your content guidelines were sent. Bolvei platform takes 15% fee on final payouts.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendBrief} className="space-y-4 text-xs">
                <div>
                  <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">
                    Campaign Brief Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Winner Receipt Win Card Campaign"
                    value={briefTitle}
                    onChange={(e) => setBriefTitle(e.target.value)}
                    className="brand-input text-xs"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">
                    UGC Instructions
                  </label>
                  <textarea
                    required
                    placeholder="Explain required matches, prediction outcomes, and hooks templates..."
                    value={briefDesc}
                    onChange={(e) => setBriefDesc(e.target.value)}
                    className="brand-input min-h-[100px] py-3 text-xs resize-none"
                  />
                </div>

                <div className="bg-brand-base/40 p-3 border border-brand-border/10 rounded-[6px] space-y-1 font-mono text-[10px] text-zinc-400">
                  <div className="flex justify-between">
                    <span>Creator Rate:</span>
                    <span>KES {selectedCreator.rate_per_video.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-brand-accent font-bold">
                    <span>Bolvei Fee (15%):</span>
                    <span>KES {(selectedCreator.rate_per_video * 0.15).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-brand-border/20 pt-1 font-bold text-[#F5F2ED]">
                    <span>Total Cost:</span>
                    <span>KES {(selectedCreator.rate_per_video * 1.15).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="brand-btn-secondary px-4 py-2 min-h-[38px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brand-btn-primary px-5 py-2 min-h-[38px]"
                  >
                    Send Commission
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Overlay */}
      {mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/60 z-40 md:hidden" />
      )}
    </div>
  );
}
