// AdminBriefs.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlusCircle, Search, SlidersHorizontal, ArrowUpRight, Calendar } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { dbService } from '../../services/db';

export default function AdminBriefs() {
  const navigate = useNavigate();
  const [briefs, setBriefs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    async function loadBriefs() {
      try {
        setLoading(true);
        const list = await dbService.briefs.getBriefs();
        
        // Fetch applications to count how many creators applied/were approved
        const apps = await dbService.applications.getApplications();

        const mappedBriefs = list.map(b => {
          const briefApps = apps.filter(a => a.brief_id === b.id);
          const approvedCount = briefApps.filter(a => a.status === 'approved').length;
          
          return {
            ...b,
            applicantsCount: briefApps.length,
            approvedCount
          };
        });

        setBriefs(mappedBriefs);
      } catch (err) {
        console.error("Failed to load briefs log for admin", err);
      } finally {
        setLoading(false);
      }
    }
    loadBriefs();
  }, []);

  const filteredBriefs = briefs.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getFormatLabel = (fmt) => {
    return fmt ? fmt.replace('_', ' ').toUpperCase() : '';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-KE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Campaign Briefs Directory</h1>
          <p className="text-zinc-500 text-xs">Auth new campaigns, review applicant counts, adjust budget parameters, and close briefs</p>
        </div>

        <Link
          to="/admin/briefs/new"
          className="brand-btn-primary gap-2 text-xs font-bold uppercase tracking-wider min-h-[40px] px-5 py-2"
        >
          <PlusCircle size={16} />
          <span>Create New Brief</span>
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Briefs Table */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">Loading briefs...</div>
      ) : filteredBriefs.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No briefs found matching the selected filters.
        </div>
      ) : (
        <div className="brand-card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-brand-base/40 border-b border-brand-border/40 text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                  <th className="p-4 px-6">Brief Title / Format</th>
                  <th className="p-4">Platforms</th>
                  <th className="p-4">Applicants</th>
                  <th className="p-4">Approved Creators</th>
                  <th className="p-4">Rate per Video</th>
                  <th className="p-4">Deadline</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/20">
                {filteredBriefs.map(b => (
                  <tr key={b.id} className="hover:bg-brand-card/25 transition-colors">
                    <td className="p-4 px-6">
                      <span className="font-bold text-[#F5F2ED] text-sm block">{b.title}</span>
                      <span className="text-[10px] text-brand-accent font-semibold block mt-0.5">
                        {getFormatLabel(b.content_format)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        {b.platform?.map(p => (
                          <span key={p} className="text-[9px] px-1.5 py-0.5 rounded-[4px] bg-brand-base border border-brand-border uppercase font-mono text-zinc-400">
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-zinc-400 font-semibold">{b.applicantsCount} creators</td>
                    <td className="p-4 text-zinc-400 font-semibold">{b.approvedCount} approved</td>
                    <td className="p-4 font-bold text-[#F5F2ED]">KES {b.budget_per_video.toLocaleString()}</td>
                    <td className="p-4 text-zinc-400 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-zinc-500" />
                        <span>{formatDate(b.deadline)}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button
                        onClick={() => navigate(`/admin/briefs/${b.id}/edit`)}
                        className="brand-btn-secondary py-1.5 px-3 min-h-[34px] text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Edit / Close
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
