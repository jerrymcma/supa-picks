-- Supa Picks Database Schema for Supabase
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'monthly', 'yearly')),
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'past_due', 'incomplete')),
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT,
  subscription_start_date TIMESTAMPTZ,
  subscription_end_date TIMESTAMPTZ,
  free_picks_used INTEGER DEFAULT 0,
  free_picks_limit INTEGER DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sports events table
CREATE TABLE IF NOT EXISTS public.sports_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sport_category TEXT NOT NULL CHECK (sport_category IN ('MLB', 'NBA', 'NFL', 'PGA', 'NASCAR', 'FLEX')),
  event_name TEXT NOT NULL,
  home_team TEXT,
  away_team TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  venue TEXT,
  odds_data JSONB,
  stats_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Picks table
CREATE TABLE IF NOT EXISTS public.picks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sport_category TEXT NOT NULL CHECK (sport_category IN ('MLB', 'NBA', 'NFL', 'PGA', 'NASCAR', 'FLEX')),
  event_id UUID REFERENCES public.sports_events(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  pick_type TEXT NOT NULL CHECK (pick_type IN ('moneyline', 'spread', 'over_under', 'prop')),
  pick_value TEXT NOT NULL,
  confidence TEXT NOT NULL CHECK (confidence IN ('low', 'medium', 'high', 'lock')),
  confidence_score INTEGER NOT NULL CHECK (confidence_score BETWEEN 0 AND 100),
  odds DECIMAL(10, 2),
  analysis TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'won', 'lost', 'pushed', 'cancelled')),
  result TEXT,
  is_premium BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- User pick history (tracks which picks users viewed/followed)
CREATE TABLE IF NOT EXISTS public.user_pick_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  pick_id UUID REFERENCES public.picks(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ DEFAULT NOW(),
  followed BOOLEAN DEFAULT false,
  result TEXT CHECK (result IN ('won', 'lost', NULL)),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, pick_id)
);

-- Performance tracking table
CREATE TABLE IF NOT EXISTS public.performance_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  sport_category TEXT CHECK (sport_category IN ('MLB', 'NBA', 'NFL', 'PGA', 'NASCAR', 'FLEX', 'ALL')),
  total_picks INTEGER DEFAULT 0,
  won_picks INTEGER DEFAULT 0,
  lost_picks INTEGER DEFAULT 0,
  pushed_picks INTEGER DEFAULT 0,
  win_rate DECIMAL(5, 2),
  roi DECIMAL(10, 2),
  avg_odds DECIMAL(10, 2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(date, sport_category)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('pick_alert', 'result', 'subscription', 'system')),
  read BOOLEAN DEFAULT false,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sportsbooks table
CREATE TABLE IF NOT EXISTS public.sportsbooks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  deep_link_pattern TEXT NOT NULL,
  supported_sports TEXT[] NOT NULL,
  sign_up_bonus TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_picks_sport_category ON public.picks(sport_category);
CREATE INDEX IF NOT EXISTS idx_picks_event_date ON public.picks(event_date);
CREATE INDEX IF NOT EXISTS idx_picks_status ON public.picks(status);
CREATE INDEX IF NOT EXISTS idx_picks_is_premium ON public.picks(is_premium);
CREATE INDEX IF NOT EXISTS idx_picks_created_at ON public.picks(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sports_events_date ON public.sports_events(event_date);
CREATE INDEX IF NOT EXISTS idx_sports_events_category ON public.sports_events(sport_category);
CREATE INDEX IF NOT EXISTS idx_user_pick_history_user_id ON public.user_pick_history(user_id);
CREATE INDEX IF NOT EXISTS idx_user_pick_history_pick_id ON public.user_pick_history(pick_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON public.notifications(read);
CREATE INDEX IF NOT EXISTS idx_performance_stats_date ON public.performance_stats(date DESC);

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.picks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_pick_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sports_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sportsbooks ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Picks policies
CREATE POLICY "Anyone can view non-premium picks" ON public.picks FOR SELECT USING (is_premium = false);
CREATE POLICY "Subscribers can view premium picks" ON public.picks FOR SELECT USING (
  is_premium = false OR 
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() 
    AND users.subscription_tier IN ('monthly', 'yearly')
    AND users.subscription_status = 'active'
  )
);

-- User pick history policies
CREATE POLICY "Users can view own pick history" ON public.user_pick_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pick history" ON public.user_pick_history FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pick history" ON public.user_pick_history FOR UPDATE USING (auth.uid() = user_id);

-- Notifications policies
CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- Sports events - public read access
CREATE POLICY "Anyone can view sports events" ON public.sports_events FOR SELECT USING (true);

-- Performance stats - public read access
CREATE POLICY "Anyone can view performance stats" ON public.performance_stats FOR SELECT USING (true);

-- Sportsbooks - public read access
CREATE POLICY "Anyone can view active sportsbooks" ON public.sportsbooks FOR SELECT USING (is_active = true);

-- Functions

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_picks_updated_at BEFORE UPDATE ON public.picks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sports_events_updated_at BEFORE UPDATE ON public.sports_events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_performance_stats_updated_at BEFORE UPDATE ON public.performance_stats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate win rate
CREATE OR REPLACE FUNCTION calculate_win_rate()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IN ('won', 'lost') THEN
    -- Update performance stats
    INSERT INTO public.performance_stats (date, sport_category, total_picks, won_picks, lost_picks)
    VALUES (
      CURRENT_DATE,
      NEW.sport_category,
      1,
      CASE WHEN NEW.status = 'won' THEN 1 ELSE 0 END,
      CASE WHEN NEW.status = 'lost' THEN 1 ELSE 0 END
    )
    ON CONFLICT (date, sport_category) DO UPDATE
    SET
      total_picks = performance_stats.total_picks + 1,
      won_picks = performance_stats.won_picks + CASE WHEN NEW.status = 'won' THEN 1 ELSE 0 END,
      lost_picks = performance_stats.lost_picks + CASE WHEN NEW.status = 'lost' THEN 1 ELSE 0 END,
      win_rate = CASE 
        WHEN (performance_stats.total_picks + 1) > 0 
        THEN ROUND((performance_stats.won_picks + CASE WHEN NEW.status = 'won' THEN 1 ELSE 0 END)::DECIMAL / (performance_stats.total_picks + 1) * 100, 2)
        ELSE 0 
      END;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-calculate performance
CREATE TRIGGER update_performance_on_pick_result AFTER UPDATE ON public.picks
  FOR EACH ROW WHEN (OLD.status = 'pending' AND NEW.status IN ('won', 'lost'))
  EXECUTE FUNCTION calculate_win_rate();

-- Insert default sportsbooks
INSERT INTO public.sportsbooks (name, logo_url, deep_link_pattern, supported_sports, sign_up_bonus) VALUES
('DraftKings', 'https://cdn.draftkings.com/logo.png', 'https://sportsbook.draftkings.com/event/{event_id}', ARRAY['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR'], 'Bet $5, Get $200 in Bonus Bets'),
('FanDuel', 'https://cdn.fanduel.com/logo.png', 'https://sportsbook.fanduel.com/sports/event/{event_id}', ARRAY['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR'], 'Bet $5, Get $150 in Bonus Bets'),
('BetMGM', 'https://cdn.betmgm.com/logo.png', 'https://sports.betmgm.com/event/{event_id}', ARRAY['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR'], 'Up to $1,500 Risk-Free First Bet'),
('Caesars', 'https://cdn.caesars.com/logo.png', 'https://www.caesars.com/sportsbook/event/{event_id}', ARRAY['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR'], 'First Bet on Caesars up to $1,000'),
('BetRivers', 'https://cdn.betrivers.com/logo.png', 'https://www.betrivers.com/event/{event_id}', ARRAY['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR'], '2nd Chance Bet up to $500')
ON CONFLICT (name) DO NOTHING;

-- Insert sample performance stats (showing 90% win rate baseline)
INSERT INTO public.performance_stats (date, sport_category, total_picks, won_picks, lost_picks, win_rate, roi, avg_odds) VALUES
(CURRENT_DATE, 'ALL', 100, 90, 10, 90.00, 145.50, -110.00),
(CURRENT_DATE, 'MLB', 25, 23, 2, 92.00, 152.30, -105.00),
(CURRENT_DATE, 'NBA', 25, 22, 3, 88.00, 138.20, -110.00),
(CURRENT_DATE, 'NFL', 20, 18, 2, 90.00, 148.50, -115.00),
(CURRENT_DATE, 'PGA', 15, 13, 2, 86.67, 135.40, -120.00),
(CURRENT_DATE, 'NASCAR', 10, 9, 1, 90.00, 142.00, -108.00),
(CURRENT_DATE, 'FLEX', 5, 5, 0, 100.00, 165.00, -105.00)
ON CONFLICT (date, sport_category) DO NOTHING;
