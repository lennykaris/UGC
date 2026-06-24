// CreatorSubmissions.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, SlidersHorizontal, Search } from 'lucide-react';
import SubmissionRow from '../../components/SubmissionRow';
import { dbService } from '../../services/db';

export default function CreatorSubmissions({ currentUser }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    async function loadSubmissions() {
      if (!currentUser) return;
      try {
        setLoading(true);
        const list = await dbService.submissions.getSubmissions(currentUser.id);
        setSubmissions(list);
      } catch (err) {
        console.error("Failed to load creator submissions", err);
      } finally {
        setLoading(false);
      }
    }
    loadSubmissions();
  }, [currentUser]);

  // Filter Submissions
  const filteredSubmissions = submissions.filter(sub => {
    const matchesSearch = sub.briefs?.title.toLowerCase().includes(search.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || sub.platform.toLowerCase() === platformFilter.toLowerCase();
    const matchesStatus = statusFilter === 'all' || sub.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesPlatform && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">My Submissions</h1>
          <p className="text-zinc-500 text-xs">Track review status, engagement analytics, and estimated earnings of your videos</p>
        </div>
        
        <Link
          to="/creator/submissions/new"
          className="brand-btn-primary gap-1.5 text-xs font-bold uppercase tracking-wider min-h-[40px] px-5 py-2"
        >
          <Plus size={16} />
          <span>Submit Video</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="brand-card p-4 space-y-4 md:space-y-0 md:flex items-center gap-4 justify-between bg-brand-card/30">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search by brief name..."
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
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base text-[#F5F2ED] border-brand-border rounded-[6px] outline-none"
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
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base text-[#F5F2ED] border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>

      {/* Submissions List */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">
          Loading submission history...
        </div>
      ) : filteredSubmissions.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No video submissions found. Select a brief and submit your first video to start generating views!
        </div>
      ) : (
        <div className="brand-card p-0 overflow-hidden divide-y divide-brand-border/30">
          <div className="p-4 px-6 bg-brand-base/40 text-[10px] text-zinc-500 uppercase font-bold tracking-wider hidden md:grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="col-span-2">Campaign & Link</div>
            <div className="grid grid-cols-3 col-span-2">
              <div>Views</div>
              <div>Conversions</div>
              <div>Status</div>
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
                earned_kes={currentUser.details?.rate_per_video || sub.briefs?.budget_per_video || 1500}
                brief_title={sub.briefs?.title}
                submitted_at={sub.submitted_at}
                notes={sub.notes}
                isAdmin={false}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
