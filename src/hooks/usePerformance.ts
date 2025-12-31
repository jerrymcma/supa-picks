'use client';

import { useEffect, useState } from 'react';
import { createSupabaseClient } from '@/lib/supabase';
import type { PerformanceStats, SportCategory } from '@/types';

export function usePerformance(sport?: SportCategory) {
  const [stats, setStats] = useState<PerformanceStats | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createSupabaseClient();

  useEffect(() => {
    fetchPerformanceStats();
  }, [sport]);

  const fetchPerformanceStats = async () => {
    try {
      setLoading(true);

      // Fetch overall stats
      const { data: overallData } = await supabase
        .from('performance_stats')
        .select('*')
        .eq('sport_category', sport || 'ALL')
        .eq('date', new Date().toISOString().split('T')[0])
        .single();

      if (overallData) {
        // Build comprehensive stats
        const performanceStats: PerformanceStats = {
          total_picks: overallData.total_picks || 0,
          won_picks: overallData.won_picks || 0,
          lost_picks: overallData.lost_picks || 0,
          pushed_picks: overallData.pushed_picks || 0,
          win_rate: overallData.win_rate || 0,
          roi: overallData.roi || 0,
          avg_odds: overallData.avg_odds || 0,
          by_sport: {},
          by_confidence: {},
          last_30_days: {
            total: overallData.total_picks || 0,
            won: overallData.won_picks || 0,
            win_rate: overallData.win_rate || 0,
          },
        };

        setStats(performanceStats);
      }
    } catch (err) {
      console.error('Error fetching performance stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return { stats, loading, refresh: fetchPerformanceStats };
}
