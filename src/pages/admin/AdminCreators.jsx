// AdminCreators.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { dbService } from '../../services/db';

export default function AdminCreators() {
  const navigate = useNavigate();
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [verifiedFilter, setVerifiedFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  useEffect(() => {
    async function loadCreators() {
      try {
        setLoading(true);
        const list = await dbService.creators.getCreatorsList();
        
        // Fetch submission list to count submissions and earnings per creator
        const subs = await dbService.submissions.getSubmissions();
        
        const mappedCreators = list.map(c => {
          const creatorSubs = subs.filter(s => s.creator_id === c.id);
          const approvedPaidSubs = creatorSubs.filter(s => s.status === 'approved' || s.status === 'paid');
          const totalEarned = approvedPaidSubs.reduce((sum, s) => {
            const rate = c.rate_per_video || s.briefs?.budget_per_video || 1500;
            return sum + rate;
          }, 0);

          return {
            ...c,
            submissionsCount: creatorSubs.length,
            totalEarned
          };
        });

        setCreators(mappedCreators);
      } catch (err) {
        console.error("Failed to load creator directory", err);
      } finally {
        setLoading(false);
      }
    }
    loadCreators();
  }, []);

  // Filter creators list
  const filteredCreators = creators.filter(c => {
    const handleClean = c.handle ? c.handle.toLowerCase() : '';
    const nameClean = c.profiles?.full_name ? c.profiles.full_name.toLowerCase() : '';
    const matchesSearch = handleClean.includes(search.toLowerCase()) || nameClean.includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
    
    let matchesVerified = true;
    if (verifiedFilter === 'verified') matchesVerified = c.verified;
    else if (verifiedFilter === 'unverified') matchesVerified = !c.verified;

    const matchesLocation = locationFilter === 'all' || c.location.toLowerCase() === locationFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesVerified && matchesLocation;
  });

  // Extract unique locations for dropdown filter
  const uniqueLocations = Array.from(new Set(creators.map(c => c.location).filter(Boolean)));

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Creator Marketplace Directory</h1>
        <p className="text-zinc-500 text-xs">Verify credentials, inspect channels, suspend accounts, and view historical revenues</p>
      </div>

      {/* Filters Toolbar */}
      <div className="brand-card p-4 space-y-4 md:space-y-0 md:flex items-center gap-4 justify-between bg-brand-card/30">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search by name or handle..."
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending Review</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            value={verifiedFilter}
            onChange={(e) => setVerifiedFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">Verification (All)</option>
            <option value="verified">Verified Only</option>
            <option value="unverified">Unverified Only</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Locations</option>
            {uniqueLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
      </div>

      {/* Creators Table */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">Loading creator directory logs...</div>
      ) : filteredCreators.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No creators found matching the selected filters.
        </div>
      ) : (
        <div className="brand-card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                  <th className="p-4 px-6">Creator / Location</th>
                  <th className="p-4">Niches</th>
                  <th className="p-4">Total Followers</th>
                  <th className="p-4">Submissions</th>
                  <th className="p-4">Total Earned</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/20">
                {filteredCreators.map(c => {
                  const followersTotal = c.follower_count_tiktok + c.follower_count_instagram + c.follower_count_twitter;
                  
                  return (
                    <tr key={c.id} className="hover:bg-brand-card/25 transition-colors">
                      <td className="p-4 px-6">
                        <span className="font-bold text-[#F5F2ED] text-sm block">{c.profiles?.full_name}</span>
                        <span className="text-brand-accent text-xs font-semibold">{c.handle}</span>
                        <span className="text-zinc-500 text-[10px] block mt-0.5">{c.location}, Kenya</span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {c.niche?.map(n => (
                            <span key={n} className="text-[9px] font-semibold text-brand-accent bg-brand-accent/5 px-1.5 py-0.5 rounded-[4px] border border-brand-accent/10 uppercase">
                              {n}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-zinc-400 font-bold font-mono">
                        {formatNumber(followersTotal)}
                      </td>
                      <td className="p-4 text-zinc-400 font-semibold">{c.submissionsCount} videos</td>
                      <td className="p-4 text-emerald-400 font-bold">KES {c.totalEarned.toLocaleString()}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          {c.verified && (
                            <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                              VERIFIED
                            </span>
                          )}
                          <StatusBadge status={c.status} />
                        </div>
                      </td>
                      <td className="p-4 text-right pr-6">
                        <button
                          onClick={() => navigate(`/admin/creators/${c.id}`)}
                          className="brand-btn-secondary py-1.5 px-3 min-h-[34px] text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                        >
                          View Detail
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
