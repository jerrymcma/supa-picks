// Core Types for Supa Picks Application

export type SportCategory = 'MLB' | 'NBA' | 'NFL' | 'PGA' | 'NASCAR' | 'FLEX';

export type SubscriptionTier = 'free' | 'monthly' | 'yearly';

export type PickStatus = 'pending' | 'won' | 'lost' | 'pushed' | 'cancelled';

export type PickConfidence = 'low' | 'medium' | 'high' | 'lock';

export interface User {
  id: string;
  email: string;
  name?: string;
  subscription_tier: SubscriptionTier;
  subscription_status: 'active' | 'cancelled' | 'past_due' | 'incomplete';
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  subscription_start_date?: string;
  subscription_end_date?: string;
  free_picks_used: number;
  free_picks_limit: number;
  created_at: string;
  updated_at: string;
}

export interface Pick {
  id: string;
  sport_category: SportCategory;
  event_id: string;
  event_name: string;
  event_date: string;
  pick_type: 'moneyline' | 'spread' | 'over_under' | 'prop';
  pick_value: string;
  confidence: PickConfidence;
  confidence_score: number; // 0-100
  odds: number;
  analysis: string;
  status: PickStatus;
  result?: string;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
}

export interface SportsEvent {
  id: string;
  sport_category: SportCategory;
  event_name: string;
  home_team: string;
  away_team: string;
  event_date: string;
  venue?: string;
  odds_data?: OddsData;
  stats_data?: any;
}

export interface OddsData {
  home_ml?: number;
  away_ml?: number;
  spread?: number;
  spread_odds?: number;
  total?: number;
  over_odds?: number;
  under_odds?: number;
  bookmaker: string;
  last_updated: string;
}

export interface PerformanceStats {
  total_picks: number;
  won_picks: number;
  lost_picks: number;
  pushed_picks: number;
  win_rate: number;
  roi: number;
  avg_odds: number;
  by_sport: {
    [key in SportCategory]?: {
      total: number;
      won: number;
      win_rate: number;
    };
  };
  by_confidence: {
    [key in PickConfidence]?: {
      total: number;
      won: number;
      win_rate: number;
    };
  };
  last_30_days: {
    total: number;
    won: number;
    win_rate: number;
  };
}

export interface Sportsbook {
  id: string;
  name: string;
  logo_url: string;
  deep_link_pattern: string;
  supported_sports: SportCategory[];
  sign_up_bonus?: string;
}

export interface UserPickHistory {
  user_id: string;
  pick_id: string;
  viewed_at: string;
  followed?: boolean;
  result?: 'won' | 'lost';
}

export interface AIAnalysisInput {
  sport: SportCategory;
  event: SportsEvent;
  historical_data?: any;
  current_odds?: OddsData;
  team_stats?: any;
  player_stats?: any;
  injuries?: any[];
  weather?: any;
  trends?: any;
}

export interface AIAnalysisOutput {
  pick_type: Pick['pick_type'];
  pick_value: string;
  confidence: PickConfidence;
  confidence_score: number;
  reasoning: string;
  key_factors: string[];
  risk_factors: string[];
  expected_value: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  price: number;
  billing_period: 'monthly' | 'yearly';
  stripe_price_id: string;
  features: string[];
  picks_limit?: number;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'pick_alert' | 'result' | 'subscription' | 'system';
  read: boolean;
  created_at: string;
  action_url?: string;
}
