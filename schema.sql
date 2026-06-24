-- Supabase / PostgreSQL Schema for UGC Studio

-- 1. Profiles (extends auth.users)
create table profiles (
  id uuid references auth.users primary key,
  role text check (role in ('creator', 'brand', 'admin')) not null,
  full_name text,
  phone text,               -- Kenyan phone number for M-Pesa
  created_at timestamptz default now()
);

-- 2. Creator profiles (extends profiles)
create table creator_profiles (
  id uuid references profiles primary key,
  handle text unique,       -- e.g. @glenochieng
  niche text[],             -- ['football', 'lifestyle', 'comedy']
  bio text,
  location text,            -- e.g. 'Nairobi, Kenya'
  tiktok_url text,
  instagram_url text,
  twitter_url text,
  youtube_url text,
  follower_count_tiktok int default 0,
  follower_count_instagram int default 0,
  follower_count_twitter int default 0,
  follower_count_youtube int default 0,
  rate_per_video int default 0,  -- KES
  verified boolean default false,
  status text default 'pending'  -- pending | active | suspended
);

-- 3. Brand profiles (extends profiles)
create table brand_profiles (
  id uuid references profiles primary key,
  company_name text,
  industry text,
  website text,
  verified boolean default false
);

-- 4. Content briefs (created by Admin or Brand)
create table briefs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references profiles,
  title text not null,
  description text,
  platform text[],          -- ['tiktok', 'instagram', 'twitter', 'youtube']
  content_format text,      -- 'win_card' | 'prediction_reveal' | 'odds_insight' | 'explainer' | 'custom'
  hook_template text,       -- suggested opening hook
  required_hashtags text[],
  required_handles text[],
  budget_per_video int,     -- KES per creator per video
  deadline timestamptz,
  status text default 'open',  -- open | closed | completed
  created_at timestamptz default now()
);

-- 5. Creator applications to briefs
create table brief_applications (
  id uuid primary key default gen_random_uuid(),
  brief_id uuid references briefs,
  creator_id uuid references profiles,
  status text default 'pending',  -- pending | approved | rejected
  applied_at timestamptz default now(),
  unique(brief_id, creator_id)
);

-- 6. Content submissions (creator submits a video link for a brief)
create table submissions (
  id uuid primary key default gen_random_uuid(),
  brief_id uuid references briefs,
  creator_id uuid references profiles,
  platform text,             -- 'tiktok' | 'instagram' | 'twitter' | 'youtube'
  video_url text not null,
  views int default 0,
  likes int default 0,
  comments int default 0,
  shares int default 0,
  click_throughs int default 0,   -- tracked via Bolvei UTM link
  conversions int default 0,      -- users who signed up via creator's link
  status text default 'pending',  -- pending | approved | rejected | paid
  submitted_at timestamptz default now(),
  approved_at timestamptz,
  notes text                      -- admin feedback
);

-- 7. Creator earnings and payouts
create table payouts (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references profiles,
  submission_id uuid references submissions,
  amount int not null,       -- KES
  platform_fee int default 0, -- 15% platform fee for Phase 3
  mpesa_phone text,          -- phone number M-Pesa was sent to
  mpesa_transaction_id text,
  status text default 'pending',  -- pending | processing | completed | failed
  requested_at timestamptz default now(),
  completed_at timestamptz
);

-- 8. UTM / referral link tracking
create table referral_links (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references profiles,
  brief_id uuid references briefs,
  code text unique,          -- e.g. 'GLEN-WC26-001'
  clicks int default 0,
  signups int default 0,
  created_at timestamptz default now()
);

-- 9. Notifications
create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles,
  type text,                 -- 'brief_new' | 'submission_approved' | 'payout_sent' | 'application_update'
  title text,
  body text,
  read boolean default false,
  created_at timestamptz default now()
);

-- =========================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table creator_profiles enable row level security;
alter table brand_profiles enable row level security;
alter table briefs enable row level security;
alter table brief_applications enable row level security;
alter table submissions enable row level security;
alter table payouts enable row level security;
alter table referral_links enable row level security;
alter table notifications enable row level security;

-- 10. Security Policies for Profiles
create policy "profiles_self_read" on profiles
  for select using (auth.uid() = id);

create policy "profiles_self_write" on profiles
  for update using (auth.uid() = id);

create policy "profiles_admin_all" on profiles
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 11. Security Policies for Creator Profiles
create policy "creator_profiles_read" on creator_profiles
  for select using (true); -- Publicly viewable for marketplace/admins

create policy "creator_profiles_self_write" on creator_profiles
  for all using (auth.uid() = id);

-- 12. Security Policies for Brand Profiles
create policy "brand_profiles_read" on brand_profiles
  for select using (true);

create policy "brand_profiles_self_write" on brand_profiles
  for all using (auth.uid() = id);

-- 13. Security Policies for Briefs
create policy "briefs_read" on briefs
  for select using (status = 'open' or exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

create policy "briefs_admin_write" on briefs
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 14. Security Policies for Brief Applications
create policy "creator_own_applications" on brief_applications
  for all using (creator_id = auth.uid());

create policy "admin_all_applications" on brief_applications
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 15. Security Policies for Submissions
create policy "creator_own_submissions" on submissions
  for all using (creator_id = auth.uid());

create policy "admin_all_submissions" on submissions
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 16. Security Policies for Payouts
create policy "creator_own_payouts" on payouts
  for all using (creator_id = auth.uid());

create policy "admin_all_payouts" on payouts
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 17. Security Policies for Referral Links
create policy "referral_links_read" on referral_links
  for select using (true);

create policy "referral_links_creator_write" on referral_links
  for all using (creator_id = auth.uid());

create policy "referral_links_admin_write" on referral_links
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- 18. Security Policies for Notifications
create policy "user_own_notifications" on notifications
  for all using (user_id = auth.uid());
