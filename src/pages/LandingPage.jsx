// LandingPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Video, Share2, TrendingUp, DollarSign, Calendar, CheckCircle, Zap } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const tiers = [
    {
      name: 'Tier 1',
      views: '1,500',
      payout: '500',
      color: 'from-brand-accent/20 to-brand-accent/5',
      borderColor: 'border-brand-accent/30',
      accentColor: 'text-brand-accent',
      description: 'Get started — hit 1,500 combined views across your 3 videos',
    },
    {
      name: 'Tier 2',
      views: '5,000',
      payout: '1,500',
      color: 'from-blue-500/20 to-blue-500/5',
      borderColor: 'border-blue-400/30',
      accentColor: 'text-blue-400',
      description: 'Growing reach — 5,000 combined views unlock bigger payouts',
    },
    {
      name: 'Tier 3',
      views: '15,000',
      payout: '4,000',
      color: 'from-violet-500/20 to-violet-500/5',
      borderColor: 'border-violet-400/30',
      accentColor: 'text-violet-400',
      description: 'Proven creator — 15,000 combined views, premium earnings',
    },
    {
      name: 'Tier 4',
      views: '50,000+',
      payout: '10,000',
      color: 'from-amber-500/20 to-amber-500/5',
      borderColor: 'border-amber-400/30',
      accentColor: 'text-amber-400',
      description: 'Elite level — 50,000+ combined views, top-tier payouts',
    },
  ];

  return (
    <div className="min-h-screen bg-brand-base flex flex-col justify-between selection:bg-brand-accent selection:text-brand-base">
      {/* Header / Navbar */}
      <header className="border-b border-white/[0.06] py-5 px-6 sm:px-12 bg-brand-card/20 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="brand-display text-2xl font-bold text-brand-accent tracking-wider">UGC STUDIOS</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="text-[#F5F2ED] hover:text-brand-accent text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="brand-btn-primary py-2 px-5 min-h-[40px] text-xs font-bold uppercase tracking-wider cursor-pointer rounded-2xl"
            >
              Join Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 sm:py-32 px-6 sm:px-12 max-w-7xl mx-auto text-center relative">
          {/* Subtle glow background */}
          <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[600px] h-[400px] bg-brand-accent/[0.04] rounded-full blur-[120px]"></div>
          </div>

          <div className="inline-flex items-center gap-2 bg-brand-accent/[0.06] border border-brand-accent/15 rounded-full px-4 py-1.5 mb-8">
            <Zap size={14} className="text-brand-accent" />
            <span className="text-brand-accent text-xs font-semibold tracking-wide uppercase">Now accepting creators</span>
          </div>

          <h1 className="brand-display text-6xl sm:text-8xl lg:text-9xl font-bold text-[#F5F2ED] leading-[0.9] tracking-tight">
            GET PAID <span className="text-brand-accent">TO CREATE</span>.
          </h1>
          <p className="mt-8 text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Create content promoting Bolvei. Post videos, hit view milestones, and get paid weekly via M-Pesa every Thursday.
          </p>
          
          <div className="mt-10">
            <button
              onClick={() => navigate('/signup?role=creator')}
              className="brand-btn-primary w-full sm:w-auto px-10 py-4 text-sm font-bold uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2 mx-auto rounded-2xl"
            >
              <span>Start Creating</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-6 sm:px-12 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="brand-display text-4xl sm:text-5xl font-bold text-[#F5F2ED]">
              HOW IT <span className="text-brand-accent">WORKS</span>
            </h2>
            <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto">
              Three simple steps to start earning
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1: Post 2 shared videos */}
            <div className="relative group">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-brand-accent text-brand-base rounded-xl flex items-center justify-center text-sm font-bold z-10">1</div>
              <div className="bg-gradient-to-br from-brand-card/80 to-brand-card/30 backdrop-blur-xl border border-white/[0.06] rounded-2xl p-7 h-full transition-all duration-300 hover:border-brand-accent/20 hover:translate-y-[-2px]">
                <div className="w-12 h-12 bg-brand-accent/[0.08] rounded-xl flex items-center justify-center mb-5">
                  <Share2 size={22} className="text-brand-accent" />
                </div>
                <h3 className="text-lg font-bold text-[#F5F2ED] mb-2">Share Team Videos</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Post <span className="text-brand-accent font-semibold">2 videos</span> shared by the Bolvei team on your social media accounts. Simple reshares with your own caption.
                </p>
              </div>
            </div>

            {/* Step 2: Create 2 original videos */}
            <div className="relative group">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-brand-accent text-brand-base rounded-xl flex items-center justify-center text-sm font-bold z-10">2</div>
              <div className="bg-gradient-to-br from-brand-card/80 to-brand-card/30 backdrop-blur-xl border border-white/[0.06] rounded-2xl p-7 h-full transition-all duration-300 hover:border-brand-accent/20 hover:translate-y-[-2px]">
                <div className="w-12 h-12 bg-brand-accent/[0.08] rounded-xl flex items-center justify-center mb-5">
                  <Video size={22} className="text-brand-accent" />
                </div>
                <h3 className="text-lg font-bold text-[#F5F2ED] mb-2">Create Original Content</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Film <span className="text-brand-accent font-semibold">2 original videos</span> about Bolvei in your own style. Show the platform, talk about predictions, be creative.
                </p>
              </div>
            </div>

            {/* Step 3: Get Paid */}
            <div className="relative group">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-brand-accent text-brand-base rounded-xl flex items-center justify-center text-sm font-bold z-10">3</div>
              <div className="bg-gradient-to-br from-brand-card/80 to-brand-card/30 backdrop-blur-xl border border-white/[0.06] rounded-2xl p-7 h-full transition-all duration-300 hover:border-brand-accent/20 hover:translate-y-[-2px]">
                <div className="w-12 h-12 bg-brand-accent/[0.08] rounded-xl flex items-center justify-center mb-5">
                  <DollarSign size={22} className="text-brand-accent" />
                </div>
                <h3 className="text-lg font-bold text-[#F5F2ED] mb-2">Get Paid Weekly</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Hit <span className="text-brand-accent font-semibold">1,500 views</span> across your 3 videos and earn KES 500. Higher tiers = bigger payouts. Paid every <span className="text-brand-accent font-semibold">Thursday</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Payout Tiers */}
        <section className="py-20 px-6 sm:px-12 max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="brand-display text-4xl sm:text-5xl font-bold text-[#F5F2ED]">
              PAYOUT <span className="text-brand-accent">TIERS</span>
            </h2>
            <p className="text-zinc-500 text-sm mt-3 max-w-lg mx-auto">
              More views = more earnings. All payouts based on combined views across your 3 submitted videos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative bg-gradient-to-br ${tier.color} backdrop-blur-xl border ${tier.borderColor} rounded-2xl p-6 transition-all duration-300 hover:translate-y-[-2px] group overflow-hidden`}
              >
                {/* Subtle corner glow */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${tier.color} rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/2`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold uppercase tracking-widest ${tier.accentColor}`}>{tier.name}</span>
                    <div className="flex items-center gap-1.5">
                      <TrendingUp size={14} className="text-zinc-500" />
                      <span className="text-zinc-400 text-xs font-medium">{tier.views} views</span>
                    </div>
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`brand-display text-4xl font-bold ${tier.accentColor}`}>KES {tier.payout}</span>
                  </div>
                  
                  <p className="text-zinc-400 text-xs leading-relaxed">{tier.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Payment Note */}
          <div className="mt-8 bg-brand-accent/[0.04] border border-brand-accent/10 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
              <Calendar size={18} className="text-brand-accent" />
            </div>
            <div>
              <h4 className="text-[#F5F2ED] font-semibold text-sm mb-1">Weekly Payments — Every Thursday</h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                All approved payouts are processed weekly, every Thursday, directly to your M-Pesa. No minimum balance, no waiting around.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 sm:px-12 max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-brand-card/60 to-brand-card/20 backdrop-blur-xl border border-white/[0.06] rounded-3xl p-10 sm:p-14 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 -z-10 flex justify-center items-center">
              <div className="w-[500px] h-[300px] bg-brand-accent/[0.03] rounded-full blur-[100px]"></div>
            </div>

            <h2 className="brand-display text-4xl sm:text-5xl font-bold text-[#F5F2ED] leading-tight">
              READY TO <span className="text-brand-accent">START EARNING</span>?
            </h2>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Join UGC Studios, post your first videos, and get paid every Thursday via M-Pesa.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button
                onClick={() => navigate('/signup?role=creator')}
                className="brand-btn-primary w-full sm:w-auto px-10 py-4 text-sm font-bold uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2 rounded-2xl"
              >
                <span>Join as Creator</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-brand-accent" /> Free to join</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-brand-accent" /> M-Pesa payouts</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-brand-accent" /> Paid every Thursday</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10 px-6 bg-brand-card/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1">
            <span className="font-bold text-brand-accent tracking-wider font-mono">UGC STUDIOS</span>
            <span>&copy; 2026. All Rights Reserved.</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
