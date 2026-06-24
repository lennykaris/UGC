// db.js - Supabase & Stateful Mock DB Service for UGC Studio
import { createClient } from '@supabase/supabase-js';

// Check if credentials exist
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==========================================
// MOCK DATABASE INITIAL STATE & SEED DATA
// ==========================================
const SEED_BRIEFS = [
  {
    id: "b1111111-1111-1111-1111-111111111111",
    title: "Arsenal vs Chelsea Prediction Reveal",
    description: "Predict the full-time score of the upcoming London derby. Explain your reasoning using Bolvei odds as reference. Keep it light, engaging, and end with your exact score prediction.",
    platform: ["tiktok", "instagram"],
    content_format: "prediction_reveal",
    hook_template: "Before the London Derby: here's exactly what I think happens...",
    required_hashtags: ["BolveiPredicts", "AFCvsCFC", "KenyanFootball"],
    required_handles: ["@bolvei"],
    budget_per_video: 2500,
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days from now
    status: "open",
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "b2222222-2222-2222-2222-222222222222",
    title: "Bolvei Win Card Showcase",
    description: "Show a screenshot of your successful prediction on Bolvei. Emphasize that it's peer-to-peer forecasting, not a traditional betting site. Highlight your KES winnings in the video overlay.",
    platform: ["tiktok", "twitter"],
    content_format: "win_card",
    hook_template: "I called it 🎯 Arsenal to win and they did — here's what Bolvei paid me...",
    required_hashtags: ["BolveiWin", "PredictAndWin"],
    required_handles: ["@bolvei"],
    budget_per_video: 1800,
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(), // 5 days from now
    status: "open",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "b3333333-3333-3333-3333-333333333333",
    title: "Odds Insight - Midweek Premier League",
    description: "Break down the market odds for midweek fixtures. Is the crowd backing the underdog? Discuss where the value lies based on the wisdom of the crowd on Bolvei.",
    platform: ["twitter"],
    content_format: "odds_insight",
    hook_template: "The market thinks Man United wins. Here's why I disagree...",
    required_hashtags: ["PremierLeague", "BolveiOdds", "FootballAnalysis"],
    required_handles: ["@bolvei"],
    budget_per_video: 2000,
    deadline: new Date(Date.now() + 86400000 * 1.5).toISOString(), // 1.5 days from now
    status: "open",
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: "b4444444-4444-4444-4444-444444444444",
    title: "Why Bolvei is NOT a Casino",
    description: "A conversion-focused explainer explaining peer-to-peer prediction markets. Walk through how to sign up, how odds are peer-driven, and how you earn money forecasting sports outcomes.",
    platform: ["tiktok", "youtube"],
    content_format: "explainer",
    hook_template: "SportPesa is a casino. Bolvei is different — here's how I use it...",
    required_hashtags: ["SportsForecasting", "KenyanCreators", "BolveiExplainer"],
    required_handles: ["@bolvei"],
    budget_per_video: 3500,
    deadline: new Date(Date.now() + 86400000 * 10).toISOString(), // 10 days from now
    status: "open",
    created_at: new Date(Date.now() - 86400000 * 4).toISOString()
  }
];

const SEED_PROFILES = [
  {
    id: "c1111111-1111-1111-1111-111111111111",
    role: "creator",
    full_name: "Glen Ochieng",
    phone: "0712345678",
    created_at: new Date().toISOString()
  },
  {
    id: "c2222222-2222-2222-2222-222222222222",
    role: "creator",
    full_name: "Mercy Wanjiku",
    phone: "0722222222",
    created_at: new Date().toISOString()
  },
  {
    id: "a1111111-1111-1111-1111-111111111111",
    role: "admin",
    full_name: "Bolvei Administrator",
    phone: "0799999999",
    created_at: new Date().toISOString()
  }
];

const SEED_CREATOR_PROFILES = [
  {
    id: "c1111111-1111-1111-1111-111111111111",
    handle: "@glenochieng",
    niche: ["football", "lifestyle"],
    bio: "Kenyan football analyst & lifestyle content creator. Predicts EPL and KPL matches on Bolvei. Join the prediction revolution! 🎯",
    location: "Nairobi",
    tiktok_url: "https://tiktok.com/@glenochieng",
    instagram_url: "https://instagram.com/glenochieng",
    twitter_url: "https://twitter.com/glenochieng",
    youtube_url: "",
    follower_count_tiktok: 25000,
    follower_count_instagram: 12000,
    follower_count_twitter: 4500,
    follower_count_youtube: 0,
    rate_per_video: 2500,
    verified: true,
    status: "active"
  },
  {
    id: "c2222222-2222-2222-2222-222222222222",
    handle: "@mercy_w",
    niche: ["football", "comedy", "gaming"],
    bio: "Making football predictions hilarious. ⚽️ Watch my reels to see my latest winning cards and failed predictions. Safaricom champion.",
    location: "Kiambu",
    tiktok_url: "",
    instagram_url: "https://instagram.com/mercy_w",
    twitter_url: "",
    youtube_url: "",
    follower_count_tiktok: 0,
    follower_count_instagram: 35000,
    follower_count_twitter: 0,
    follower_count_youtube: 0,
    rate_per_video: 3000,
    verified: false,
    status: "active"
  }
];

const SEED_APPLICATIONS = [
  {
    id: "ap111111-1111-1111-1111-111111111111",
    brief_id: "b1111111-1111-1111-1111-111111111111",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    status: "approved",
    applied_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "ap222222-2222-2222-2222-222222222222",
    brief_id: "b2222222-2222-2222-2222-222222222222",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    status: "approved",
    applied_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "ap333333-3333-3333-3333-333333333333",
    brief_id: "b1111111-1111-1111-1111-111111111111",
    creator_id: "c2222222-2222-2222-2222-222222222222",
    status: "pending",
    applied_at: new Date(Date.now() - 86400000 * 0.5).toISOString()
  }
];

const SEED_SUBMISSIONS = [
  {
    id: "s1111111-1111-1111-1111-111111111111",
    brief_id: "b2222222-2222-2222-2222-222222222222",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    platform: "tiktok",
    video_url: "https://www.tiktok.com/@glenochieng/video/73849182749",
    views: 4500,
    likes: 850,
    comments: 42,
    shares: 15,
    click_throughs: 230,
    conversions: 24,
    status: "paid",
    submitted_at: new Date(Date.now() - 86400000 * 4).toISOString(),
    approved_at: new Date(Date.now() - 86400000 * 3.5).toISOString(),
    notes: "Excellent engagement, neat layout!"
  },
  {
    id: "s2222222-2222-2222-2222-222222222222",
    brief_id: "b1111111-1111-1111-1111-111111111111",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    platform: "instagram",
    video_url: "https://www.instagram.com/reel/C8vU87sy123/",
    views: 8200,
    likes: 1200,
    comments: 98,
    shares: 44,
    click_throughs: 560,
    conversions: 45,
    status: "approved",
    submitted_at: new Date(Date.now() - 86400000).toISOString(),
    approved_at: new Date(Date.now() - 86400000 * 0.2).toISOString(),
    notes: "Perfect prediction reveal format."
  }
];

const SEED_PAYOUTS = [
  {
    id: "p1111111-1111-1111-1111-111111111111",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    submission_id: "s1111111-1111-1111-1111-111111111111",
    amount: 1800,
    platform_fee: 270, // 15% platform fee (mock)
    mpesa_phone: "254712345678",
    mpesa_transaction_id: "SGX812H9SA",
    status: "completed",
    requested_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    completed_at: new Date(Date.now() - 86400000 * 2.9).toISOString()
  }
];

const SEED_REFERRAL_LINKS = [
  {
    id: "r1111111-1111-1111-1111-111111111111",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    brief_id: "b2222222-2222-2222-2222-222222222222",
    code: "glenochieng-win_card-8122",
    clicks: 230,
    signups: 24,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "r2222222-2222-2222-2222-222222222222",
    creator_id: "c1111111-1111-1111-1111-111111111111",
    brief_id: "b1111111-1111-1111-1111-111111111111",
    code: "glenochieng-prediction_reveal-4491",
    clicks: 560,
    signups: 45,
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
];

const SEED_NOTIFICATIONS = [
  {
    id: "n1111111-1111-1111-1111-111111111111",
    user_id: "c1111111-1111-1111-1111-111111111111",
    type: "brief_new",
    title: "New Brief Available!",
    body: "Arsenal vs Chelsea Prediction Reveal brief is now open. Submit your application!",
    read: false,
    created_at: new Date(Date.now() - 3600000 * 4).toISOString() // 4 hours ago
  },
  {
    id: "n2222222-2222-2222-2222-222222222222",
    user_id: "c1111111-1111-1111-1111-111111111111",
    type: "submission_approved",
    title: "Submission Approved",
    body: "Your video for 'London Derby Predictor' has been approved. Earnings have been added to your balance.",
    read: true,
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "n3333333-3333-3333-3333-333333333333",
    user_id: "c1111111-1111-1111-1111-111111111111",
    type: "payout_sent",
    title: "M-Pesa Payout Successful",
    body: "KES 1,800 has been successfully dispatched to 254712345678 (Ref: SGX812H9SA).",
    read: false,
    created_at: new Date(Date.now() - 86400000 * 2.9).toISOString()
  }
];

// Helper to load/save mock state
const getMockState = () => {
  const defaults = {
    briefs: SEED_BRIEFS,
    profiles: SEED_PROFILES,
    creatorProfiles: SEED_CREATOR_PROFILES,
    brandProfiles: [],
    applications: SEED_APPLICATIONS,
    submissions: SEED_SUBMISSIONS,
    payouts: SEED_PAYOUTS,
    referralLinks: SEED_REFERRAL_LINKS,
    notifications: SEED_NOTIFICATIONS,
    currentUser: SEED_PROFILES[0], // Logged in as Glen Ochieng by default
  };

  const stored = localStorage.getItem('ugc_studio_mock_db');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse mock state", e);
    }
  }

  localStorage.setItem('ugc_studio_mock_db', JSON.stringify(defaults));
  return defaults;
};

const saveMockState = (state) => {
  localStorage.setItem('ugc_studio_mock_db', JSON.stringify(state));
};

// State container
let mockDB = getMockState();

// ==========================================
// SERVICE IMPLEMENTATION (SUPABASE + MOCK)
// ==========================================

export const dbService = {
  isMock: !isSupabaseConfigured,

  // Auth Operations
  auth: {
    async signUp(email, password, role, fullName, phone) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        
        // Insert profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            role,
            full_name: fullName,
            phone
          });
        if (profileError) throw profileError;

        if (role === 'creator') {
          // Normalise handle from email username or name
          const handle = `@${email.split('@')[0]}`;
          const { error: creatorError } = await supabase
            .from('creator_profiles')
            .insert({
              id: data.user.id,
              handle,
              niche: ['football'],
              bio: '',
              location: 'Nairobi',
              tiktok_url: '',
              instagram_url: '',
              twitter_url: '',
              youtube_url: '',
              status: 'pending'
            });
          if (creatorError) throw creatorError;
        } else if (role === 'brand') {
          const { error: brandError } = await supabase
            .from('brand_profiles')
            .insert({
              id: data.user.id,
              company_name: fullName,
              industry: '',
              website: ''
            });
          if (brandError) throw brandError;
        }

        return data.user;
      } else {
        // Mock sign up
        const userId = "u-" + Math.random().toString(36).substring(2, 11);
        const newProfile = { id: userId, role, full_name: fullName, phone, created_at: new Date().toISOString() };
        
        mockDB.profiles.push(newProfile);
        
        if (role === 'creator') {
          const handle = `@${email.split('@')[0]}`;
          mockDB.creatorProfiles.push({
            id: userId,
            handle,
            niche: ["football"],
            bio: "Excited to be predicting on Bolvei Studio!",
            location: "Nairobi",
            tiktok_url: "",
            instagram_url: "",
            twitter_url: "",
            youtube_url: "",
            follower_count_tiktok: 0,
            follower_count_instagram: 0,
            follower_count_twitter: 0,
            follower_count_youtube: 0,
            rate_per_video: 1000,
            verified: false,
            status: "pending"
          });
        }
        
        mockDB.currentUser = newProfile;
        saveMockState(mockDB);
        return newProfile;
      }
    },

    async signIn(email, password) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        // Fetch role
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
        if (profileError) throw profileError;
        
        return { ...data.user, profile };
      } else {
        // Mock sign in based on seeded emails
        let profile = mockDB.profiles.find(p => {
          if (email === 'admin@bolvei.com') return p.role === 'admin';
          if (email.includes('mercy')) return p.full_name.includes('Mercy');
          return p.full_name.includes('Glen'); // default to Glen
        });

        if (!profile) {
          // If no matching profile, search or default to first
          profile = mockDB.profiles[0];
        }

        mockDB.currentUser = profile;
        saveMockState(mockDB);
        return profile;
      }
    },

    async signOut() {
      if (isSupabaseConfigured) {
        await supabase.auth.signOut();
      } else {
        mockDB.currentUser = null;
        saveMockState(mockDB);
      }
    },

    async getCurrentUser() {
      if (isSupabaseConfigured) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        let details = null;
        if (profile?.role === 'creator') {
          const { data } = await supabase
            .from('creator_profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          details = data;
        } else if (profile?.role === 'brand') {
          const { data } = await supabase
            .from('brand_profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          details = data;
        }

        return { ...user, profile, details };
      } else {
        const user = mockDB.currentUser;
        if (!user) return null;

        const details = user.role === 'creator'
          ? mockDB.creatorProfiles.find(cp => cp.id === user.id)
          : null;

        return { ...user, profile: user, details };
      }
    },

    async switchRole(role) {
      // Helper for testing/demoing to quickly switch roles in mock mode
      if (!isSupabaseConfigured) {
        const matchingProfile = mockDB.profiles.find(p => p.role === role);
        if (matchingProfile) {
          mockDB.currentUser = matchingProfile;
        } else {
          // Create dummy profile for role
          const newId = "role-" + role + "-" + Math.random().toString(36).substring(2, 5);
          const newProfile = {
            id: newId,
            role,
            full_name: `${role.toUpperCase()} User`,
            phone: "0700000000",
            created_at: new Date().toISOString()
          };
          mockDB.profiles.push(newProfile);
          if (role === 'creator') {
            mockDB.creatorProfiles.push({
              id: newId,
              handle: `@mock_${role}`,
              niche: ["football"],
              bio: "Mock creator biography",
              location: "Nairobi",
              rate_per_video: 1200,
              verified: false,
              status: "active"
            });
          }
          mockDB.currentUser = newProfile;
        }
        saveMockState(mockDB);
        window.location.reload();
      }
    },

    async updateProfile(profileData, creatorData = null) {
      if (isSupabaseConfigured) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("No authenticated user");

        const { error: profileErr } = await supabase
          .from('profiles')
          .update(profileData)
          .eq('id', user.id);
        if (profileErr) throw profileErr;

        if (creatorData) {
          const { error: creatorErr } = await supabase
            .from('creator_profiles')
            .update(creatorData)
            .eq('id', user.id);
          if (creatorErr) throw creatorErr;
        }
      } else {
        const user = mockDB.currentUser;
        if (!user) throw new Error("No authenticated user");

        // Update profiles list
        mockDB.profiles = mockDB.profiles.map(p => 
          p.id === user.id ? { ...p, ...profileData } : p
        );

        if (creatorData) {
          mockDB.creatorProfiles = mockDB.creatorProfiles.map(cp => 
            cp.id === user.id ? { ...cp, ...creatorData } : cp
          );
        }

        mockDB.currentUser = { ...user, ...profileData };
        saveMockState(mockDB);
      }
    }
  },

  // Briefs Operations
  briefs: {
    async getBriefs() {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('briefs')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
      } else {
        return [...mockDB.briefs].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      }
    },

    async getBriefById(id) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('briefs')
          .select('*')
          .eq('id', id)
          .single();
        if (error) throw error;
        return data;
      } else {
        return mockDB.briefs.find(b => b.id === id) || null;
      }
    },

    async createBrief(briefData) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('briefs')
          .insert(briefData)
          .select()
          .single();
        if (error) throw error;
        
        // Notify all active creators about the new brief
        const { data: creators } = await supabase.from('profiles').select('id').eq('role', 'creator');
        if (creators) {
          const notifications = creators.map(c => ({
            user_id: c.id,
            type: 'brief_new',
            title: 'New Brief Available!',
            body: `Brief "${briefData.title}" is now open. Apply today!`
          }));
          await supabase.from('notifications').insert(notifications);
        }

        return data;
      } else {
        const newBrief = {
          id: "b-" + Math.random().toString(36).substring(2, 11),
          ...briefData,
          created_at: new Date().toISOString()
        };
        mockDB.briefs.push(newBrief);
        
        // Seed notifications
        mockDB.profiles.forEach(p => {
          if (p.role === 'creator') {
            mockDB.notifications.push({
              id: "n-" + Math.random().toString(36).substring(2, 11),
              user_id: p.id,
              type: "brief_new",
              title: "New Brief Available!",
              body: `Brief "${briefData.title}" is now open. Apply today!`,
              read: false,
              created_at: new Date().toISOString()
            });
          }
        });

        saveMockState(mockDB);
        return newBrief;
      }
    },

    async updateBrief(id, briefData) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('briefs')
          .update(briefData)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        mockDB.briefs = mockDB.briefs.map(b => b.id === id ? { ...b, ...briefData } : b);
        saveMockState(mockDB);
        return mockDB.briefs.find(b => b.id === id);
      }
    }
  },

  // Brief Applications Operations
  applications: {
    async applyToBrief(briefId, creatorId) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('brief_applications')
          .insert({
            brief_id: briefId,
            creator_id: creatorId,
            status: 'pending'
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        // Check for duplicates
        const exists = mockDB.applications.some(a => a.brief_id === briefId && a.creator_id === creatorId);
        if (exists) throw new Error("Application already exists for this brief");

        const newApp = {
          id: "ap-" + Math.random().toString(36).substring(2, 11),
          brief_id: briefId,
          creator_id: creatorId,
          status: 'pending',
          applied_at: new Date().toISOString()
        };
        mockDB.applications.push(newApp);
        saveMockState(mockDB);
        return newApp;
      }
    },

    async getApplications(creatorId = null) {
      if (isSupabaseConfigured) {
        let query = supabase.from('brief_applications').select('*, briefs(*)');
        if (creatorId) {
          query = query.eq('creator_id', creatorId);
        }
        const { data, error } = await query;
        if (error) throw error;
        return data;
      } else {
        const list = creatorId
          ? mockDB.applications.filter(a => a.creator_id === creatorId)
          : mockDB.applications;
        
        return list.map(app => ({
          ...app,
          briefs: mockDB.briefs.find(b => b.id === app.brief_id)
        }));
      }
    },

    async updateApplicationStatus(appId, status) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('brief_applications')
          .update({ status })
          .eq('id', appId)
          .select()
          .single();
        if (error) throw error;

        // Send Notification to creator
        const { data: app } = await supabase
          .from('brief_applications')
          .select('*, briefs(*)')
          .eq('id', appId)
          .single();
        
        if (app) {
          const type = status === 'approved' ? 'application_approved' : 'application_rejected';
          const title = status === 'approved' ? 'Application Approved!' : 'Application Not Approved';
          const body = status === 'approved'
            ? `Your application to the "${app.briefs.title}" brief was approved. Start creating content!`
            : `Your application to the "${app.briefs.title}" brief was not approved at this time.`;

          await supabase.from('notifications').insert({
            user_id: app.creator_id,
            type,
            title,
            body
          });
        }

        return data;
      } else {
        mockDB.applications = mockDB.applications.map(a => a.id === appId ? { ...a, status } : a);
        const app = mockDB.applications.find(a => a.id === appId);
        const brief = mockDB.briefs.find(b => b.id === app.brief_id);

        const type = status === 'approved' ? 'application_approved' : 'application_rejected';
        const title = status === 'approved' ? 'Application Approved!' : 'Application Not Approved';
        const body = status === 'approved'
          ? `Your application to the "${brief.title}" brief was approved. Start creating content!`
          : `Your application to the "${brief.title}" brief was not approved at this time.`;

        mockDB.notifications.push({
          id: "n-" + Math.random().toString(36).substring(2, 11),
          user_id: app.creator_id,
          type,
          title,
          body,
          read: false,
          created_at: new Date().toISOString()
        });

        saveMockState(mockDB);
        return app;
      }
    }
  },

  // Submissions Operations
  submissions: {
    async submitVideo(briefId, creatorId, platform, videoUrl, notes = '') {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('submissions')
          .insert({
            brief_id: briefId,
            creator_id: creatorId,
            platform,
            video_url: videoUrl,
            status: 'pending',
            notes
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const newSub = {
          id: "s-" + Math.random().toString(36).substring(2, 11),
          brief_id: briefId,
          creator_id: creatorId,
          platform,
          video_url: videoUrl,
          views: 0,
          likes: 0,
          comments: 0,
          shares: 0,
          click_throughs: 0,
          conversions: 0,
          status: 'pending',
          notes,
          submitted_at: new Date().toISOString()
        };
        mockDB.submissions.push(newSub);
        saveMockState(mockDB);
        return newSub;
      }
    },

    async getSubmissions(creatorId = null) {
      if (isSupabaseConfigured) {
        let query = supabase.from('submissions').select('*, briefs(*), profiles(*)');
        if (creatorId) {
          query = query.eq('creator_id', creatorId);
        }
        const { data, error } = await query.order('submitted_at', { ascending: false });
        if (error) throw error;
        return data;
      } else {
        const list = creatorId
          ? mockDB.submissions.filter(s => s.creator_id === creatorId)
          : mockDB.submissions;
        
        return list.map(sub => ({
          ...sub,
          briefs: mockDB.briefs.find(b => b.id === sub.brief_id),
          profiles: mockDB.profiles.find(p => p.id === sub.creator_id),
          creator_profiles: mockDB.creatorProfiles.find(cp => cp.id === sub.creator_id)
        })).sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
      }
    },

    async updateSubmissionStatus(subId, status, notes = '') {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('submissions')
          .update({
            status,
            notes,
            approved_at: status === 'approved' ? new Date().toISOString() : null
          })
          .eq('id', subId)
          .select()
          .single();
        if (error) throw error;

        // Fetch details for notifications
        const { data: sub } = await supabase
          .from('submissions')
          .select('*, briefs(*)')
          .eq('id', subId)
          .single();

        if (sub) {
          const type = status === 'approved' ? 'submission_approved' : 'submission_rejected';
          const title = status === 'approved' ? 'Video Submission Approved! 🎉' : 'Submission Rejected';
          const body = status === 'approved'
            ? `Your video for "${sub.briefs.title}" has been approved. Earnings unlocked!`
            : `Your video for "${sub.briefs.title}" was not approved. Feedback: ${notes}`;

          await supabase.from('notifications').insert({
            user_id: sub.creator_id,
            type,
            title,
            body
          });
        }

        return data;
      } else {
        mockDB.submissions = mockDB.submissions.map(s => 
          s.id === subId 
            ? { ...s, status, notes, approved_at: status === 'approved' ? new Date().toISOString() : null } 
            : s
        );
        const sub = mockDB.submissions.find(s => s.id === subId);
        const brief = mockDB.briefs.find(b => b.id === sub.brief_id);

        const type = status === 'approved' ? 'submission_approved' : 'submission_rejected';
        const title = status === 'approved' ? 'Video Submission Approved! 🎉' : 'Submission Rejected';
        const body = status === 'approved'
          ? `Your video for "${brief.title}" has been approved. Earnings unlocked!`
          : `Your video for "${brief.title}" was not approved. Feedback: ${notes}`;

        mockDB.notifications.push({
          id: "n-" + Math.random().toString(36).substring(2, 11),
          user_id: sub.creator_id,
          type,
          title,
          body,
          read: false,
          created_at: new Date().toISOString()
        });

        // Simulate views & referrals for realistic analytics on approval
        if (status === 'approved') {
          sub.views = Math.floor(Math.random() * 8000) + 1200;
          sub.likes = Math.floor(sub.views * 0.15);
          sub.comments = Math.floor(sub.views * 0.02);
          sub.shares = Math.floor(sub.views * 0.005);
          sub.click_throughs = Math.floor(sub.views * 0.05);
          sub.conversions = Math.floor(sub.click_throughs * 0.10);
        }

        saveMockState(mockDB);
        return sub;
      }
    }
  },

  // Referral UTM Tracking Operations
  referrals: {
    async generateCode(creatorId, briefId) {
      if (isSupabaseConfigured) {
        // Fetch creator handle and brief title slug
        const { data: creator } = await supabase.from('creator_profiles').select('handle').eq('id', creatorId).single();
        const { data: brief } = await supabase.from('briefs').select('title').eq('id', briefId).single();
        
        const handleClean = creator.handle.replace('@', '').toLowerCase();
        const briefClean = brief.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 10);
        const randomHex = Math.floor(1000 + Math.random() * 9000);
        const code = `${handleClean}-${briefClean}-${randomHex}`;

        const { data, error } = await supabase
          .from('referral_links')
          .insert({ creator_id: creatorId, brief_id: briefId, code })
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const creator = mockDB.creatorProfiles.find(cp => cp.id === creatorId);
        const brief = mockDB.briefs.find(b => b.id === briefId);
        
        const handleClean = (creator?.handle || 'creator').replace('@', '').toLowerCase();
        const briefClean = (brief?.title || 'brief').toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 10);
        const randomHex = Math.floor(1000 + Math.random() * 9000);
        const code = `${handleClean}-${briefClean}-${randomHex}`;

        // Ensure unique
        const exists = mockDB.referralLinks.some(rl => rl.code === code);
        if (exists) return this.generateCode(creatorId, briefId); // Recurse on collision

        const newLink = {
          id: "r-" + Math.random().toString(36).substring(2, 11),
          creator_id: creatorId,
          brief_id: briefId,
          code,
          clicks: 0,
          signups: 0,
          created_at: new Date().toISOString()
        };
        mockDB.referralLinks.push(newLink);
        saveMockState(mockDB);
        return newLink;
      }
    },

    async getReferralLink(creatorId, briefId) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('referral_links')
          .select('*')
          .eq('creator_id', creatorId)
          .eq('brief_id', briefId)
          .maybeSingle();
        if (error) throw error;
        if (data) return data;
        return this.generateCode(creatorId, briefId);
      } else {
        const link = mockDB.referralLinks.find(rl => rl.creator_id === creatorId && rl.brief_id === briefId);
        if (link) return link;
        return this.generateCode(creatorId, briefId);
      }
    },

    async logClick(code) {
      if (isSupabaseConfigured) {
        // Query to find link and increment click (usually handles via server function)
        const { data: link } = await supabase.from('referral_links').select('*').eq('code', code).single();
        if (link) {
          await supabase.from('referral_links').update({ clicks: link.clicks + 1 }).eq('id', link.id);
        }
        return link;
      } else {
        const linkIndex = mockDB.referralLinks.findIndex(rl => rl.code === code);
        if (linkIndex !== -1) {
          mockDB.referralLinks[linkIndex].clicks += 1;
          
          // Propagate click to corresponding submission metrics (simulating active tracking)
          const link = mockDB.referralLinks[linkIndex];
          const subIndex = mockDB.submissions.findIndex(s => s.creator_id === link.creator_id && s.brief_id === link.brief_id);
          if (subIndex !== -1) {
            mockDB.submissions[subIndex].click_throughs += 1;
          }
          
          saveMockState(mockDB);
          return mockDB.referralLinks[linkIndex];
        }
        return null;
      }
    },

    async logSignup(code) {
      if (isSupabaseConfigured) {
        const { data: link } = await supabase.from('referral_links').select('*').eq('code', code).single();
        if (link) {
          await supabase.from('referral_links').update({ signups: link.signups + 1 }).eq('id', link.id);
          // Increment submission conversions
          const { data: sub } = await supabase
            .from('submissions')
            .select('*')
            .eq('creator_id', link.creator_id)
            .eq('brief_id', link.brief_id)
            .single();
          if (sub) {
            await supabase.from('submissions').update({ conversions: sub.conversions + 1 }).eq('id', sub.id);
          }
        }
        return link;
      } else {
        const linkIndex = mockDB.referralLinks.findIndex(rl => rl.code === code);
        if (linkIndex !== -1) {
          mockDB.referralLinks[linkIndex].signups += 1;
          
          const link = mockDB.referralLinks[linkIndex];
          const subIndex = mockDB.submissions.findIndex(s => s.creator_id === link.creator_id && s.brief_id === link.brief_id);
          if (subIndex !== -1) {
            mockDB.submissions[subIndex].conversions += 1;
          }
          
          saveMockState(mockDB);
          return mockDB.referralLinks[linkIndex];
        }
        return null;
      }
    }
  },

  // Payouts Operations
  payouts: {
    async requestPayout(creatorId, amount, phone) {
      if (isSupabaseConfigured) {
        // Inserts pending payout record
        const { data, error } = await supabase
          .from('payouts')
          .insert({
            creator_id: creatorId,
            amount,
            mpesa_phone: phone,
            status: 'pending'
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        // Normalise phone to 254XXXXXXXXX
        let normalPhone = phone.trim().replace(/\+/g, '');
        if (normalPhone.startsWith('0')) {
          normalPhone = '254' + normalPhone.substring(1);
        }

        const newPayout = {
          id: "p-" + Math.random().toString(36).substring(2, 11),
          creator_id: creatorId,
          amount,
          platform_fee: Math.floor(amount * 0.15),
          mpesa_phone: normalPhone,
          status: 'pending',
          requested_at: new Date().toISOString()
        };

        mockDB.payouts.push(newPayout);
        saveMockState(mockDB);
        return newPayout;
      }
    },

    async getPayouts(creatorId = null) {
      if (isSupabaseConfigured) {
        let query = supabase.from('payouts').select('*, profiles(*)');
        if (creatorId) {
          query = query.eq('creator_id', creatorId);
        }
        const { data, error } = await query.order('requested_at', { ascending: false });
        if (error) throw error;
        return data;
      } else {
        const list = creatorId
          ? mockDB.payouts.filter(p => p.creator_id === creatorId)
          : mockDB.payouts;
        
        return list.map(p => ({
          ...p,
          profiles: mockDB.profiles.find(profile => profile.id === p.creator_id)
        })).sort((a, b) => new Date(b.requested_at) - new Date(a.requested_at));
      }
    },

    async processPayout(payoutId) {
      if (isSupabaseConfigured) {
        // Mark as processing, simulate B2C call
        const { error } = await supabase.from('payouts').update({ status: 'processing' }).eq('id', payoutId);
        if (error) throw error;

        // In a real system, you'd trigger a server endpoint which hits M-Pesa.
        // For production configuration we fall back to manual callback mock or API trigger.
        return { success: true, message: "Payout is being processed via Daraja API" };
      } else {
        // Simulate processing state
        mockDB.payouts = mockDB.payouts.map(p => p.id === payoutId ? { ...p, status: 'processing' } : p);
        saveMockState(mockDB);

        // Simulate async callback after 2 seconds
        setTimeout(() => {
          const freshState = getMockState();
          const pIndex = freshState.payouts.findIndex(p => p.id === payoutId);
          if (pIndex !== -1) {
            const p = freshState.payouts[pIndex];
            const transactionId = "TXN" + Math.random().toString(36).substring(2, 10).toUpperCase();
            
            freshState.payouts[pIndex] = {
              ...p,
              status: 'completed',
              mpesa_transaction_id: transactionId,
              completed_at: new Date().toISOString()
            };

            // Notify Creator
            freshState.notifications.push({
              id: "n-" + Math.random().toString(36).substring(2, 11),
              user_id: p.creator_id,
              type: "payout_sent",
              title: "M-Pesa Payout Completed",
              body: `KES ${p.amount.toLocaleString()} has been sent to M-Pesa. Transaction ID: ${transactionId}`,
              read: false,
              created_at: new Date().toISOString()
            });

            // Mark submissions covered by this payout as paid!
            freshState.submissions = freshState.submissions.map(s => {
              if (s.creator_id === p.creator_id && s.status === 'approved') {
                return { ...s, status: 'paid' };
              }
              return s;
            });

            saveMockState(freshState);
            mockDB = freshState;
            console.log("Mock payout callback completed successfully");
          }
        }, 1500);

        return { success: true };
      }
    }
  },

  // Creators directory management for admin
  creators: {
    async getCreatorsList() {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('creator_profiles')
          .select('*, profiles(*)');
        if (error) throw error;
        return data;
      } else {
        return mockDB.creatorProfiles.map(cp => ({
          ...cp,
          profiles: mockDB.profiles.find(p => p.id === cp.id)
        }));
      }
    },

    async getCreatorById(id) {
      if (isSupabaseConfigured) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', id).single();
        const { data: creator } = await supabase.from('creator_profiles').select('*').eq('id', id).single();
        return { ...creator, profiles: profile };
      } else {
        const profile = mockDB.profiles.find(p => p.id === id);
        const creator = mockDB.creatorProfiles.find(cp => cp.id === id);
        if (!creator) return null;
        return { ...creator, profiles: profile };
      }
    },

    async toggleVerification(id, verified) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('creator_profiles')
          .update({ verified })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        mockDB.creatorProfiles = mockDB.creatorProfiles.map(cp => cp.id === id ? { ...cp, verified } : cp);
        saveMockState(mockDB);
        return mockDB.creatorProfiles.find(cp => cp.id === id);
      }
    },

    async updateStatus(id, status) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('creator_profiles')
          .update({ status })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        mockDB.creatorProfiles = mockDB.creatorProfiles.map(cp => cp.id === id ? { ...cp, status } : cp);
        saveMockState(mockDB);
        return mockDB.creatorProfiles.find(cp => cp.id === id);
      }
    }
  },

  // Notifications Operations
  notifications: {
    async getNotifications(userId) {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
      } else {
        return mockDB.notifications
          .filter(n => n.user_id === userId)
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      }
    },

    async markRead(id) {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('notifications').update({ read: true }).eq('id', id);
        if (error) throw error;
      } else {
        mockDB.notifications = mockDB.notifications.map(n => n.id === id ? { ...n, read: true } : n);
        saveMockState(mockDB);
      }
    }
  }
};
