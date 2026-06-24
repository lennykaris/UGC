// CreatorBriefs.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Search } from 'lucide-react';
import BriefCard from '../../components/BriefCard';
import { dbService } from '../../services/db';

export default function CreatorBriefs() {
  const navigate = useNavigate();
  const [briefs, setBriefs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [formatFilter, setFormatFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');

  useEffect(() => {
    async function fetchBriefs() {
      try {
        setLoading(true);
        const list = await dbService.briefs.getBriefs();
        // Only show open briefs by default
        setBriefs(list.filter(b => b.status === 'open'));
      } catch (err) {
        console.error("Failed to load briefs", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBriefs();
  }, []);

  const handleViewBrief = (id) => {
    navigate(`/creator/briefs/${id}`);
  };

  // Filter logic
  const filteredBriefs = briefs.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) || 
                          (b.description && b.description.toLowerCase().includes(search.toLowerCase()));
    
    const matchesPlatform = platformFilter === 'all' || b.platform.includes(platformFilter);
    const matchesFormat = formatFilter === 'all' || b.content_format === formatFilter;
    
    let matchesBudget = true;
    if (budgetFilter === 'low') matchesBudget = b.budget_per_video < 2000;
    else if (budgetFilter === 'mid') matchesBudget = b.budget_per_video >= 2000 && b.budget_per_video < 3000;
    else if (budgetFilter === 'high') matchesBudget = b.budget_per_video >= 3000;

    return matchesSearch && matchesPlatform && matchesFormat && matchesBudget;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="brand-display text-3xl font-bold text-[#F5F2ED]">Available Briefs</h1>
          <p className="text-zinc-500 text-xs">Browse open campaigns and select a prediction topic to promote</p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="brand-card p-4 space-y-4 md:space-y-0 md:flex items-center gap-4 justify-between bg-brand-card/30">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="brand-input pl-10 text-xs py-2.5 min-h-[40px]"
          />
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        </div>

        {/* Filters Grid */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 text-zinc-500 text-xs mr-2 font-semibold">
            <SlidersHorizontal size={14} />
            <span>Filters:</span>
          </div>

          {/* Platform Filter */}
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

          {/* Format Filter */}
          <select
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base text-[#F5F2ED] border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Formats</option>
            <option value="win_card">Win Card</option>
            <option value="prediction_reveal">Prediction Reveal</option>
            <option value="odds_insight">Odds Insight</option>
            <option value="explainer">Explainer</option>
          </select>

          {/* Budget Filter */}
          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            className="brand-input py-1.5 px-3 min-h-[40px] text-xs bg-brand-base text-[#F5F2ED] border-brand-border rounded-[6px] outline-none"
          >
            <option value="all">All Budgets</option>
            <option value="low">&lt; KES 2,000</option>
            <option value="mid">KES 2,000 - 3,000</option>
            <option value="high">KES 3,000+</option>
          </select>
        </div>
      </div>

      {/* Briefs Grid */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500 text-sm">
          Loading campaign brief list...
        </div>
      ) : filteredBriefs.length === 0 ? (
        <div className="brand-card text-center py-16 border-dashed border-zinc-800 text-zinc-500 text-sm">
          No matching briefs found. Try adjusting your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBriefs.map(b => (
            <BriefCard
              key={b.id}
              id={b.id}
              title={b.title}
              platform={b.platform}
              content_format={b.content_format}
              budget_per_video={b.budget_per_video}
              deadline={b.deadline}
              spots_remaining={5} // Mock spots
              onView={handleViewBrief}
            />
          ))}
        </div>
      )}
    </div>
  );
}
