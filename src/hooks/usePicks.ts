'use client';

import { useEffect, useState } from 'react';
import { createSupabaseClient } from '@/lib/supabase';
import type { Pick, SportCategory } from '@/types';

interface UsePicksOptions {
  sport?: SportCategory;
  limit?: number;
  includeResolved?: boolean;
}

export function usePicks(options: UsePicksOptions = {}) {
  const { sport, limit = 50, includeResolved = false } = options;
  const [picks, setPicks] = useState<Pick[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createSupabaseClient();

  useEffect(() => {
    fetchPicks();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('picks_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'picks',
        },
        () => {
          fetchPicks();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sport, limit, includeResolved]);

  const fetchPicks = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('picks')
        .select('*')
        .order('event_date', { ascending: true })
        .order('created_at', { ascending: false })
        .limit(limit);

      if (sport) {
        query = query.eq('sport_category', sport);
      }

      if (!includeResolved) {
        query = query.eq('status', 'pending');
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setPicks(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching picks:', err);
      setError('Failed to load picks');
    } finally {
      setLoading(false);
    }
  };

  const refreshPicks = () => {
    fetchPicks();
  };

  return {
    picks,
    loading,
    error,
    refreshPicks,
  };
}

export function usePick(pickId: string) {
  const [pick, setPick] = useState<Pick | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createSupabaseClient();

  useEffect(() => {
    if (!pickId) return;

    const fetchPick = async () => {
      try {
        const { data, error } = await supabase
          .from('picks')
          .select('*')
          .eq('id', pickId)
          .single();

        if (error) throw error;
        setPick(data);
      } catch (err) {
        console.error('Error fetching pick:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPick();
  }, [pickId, supabase]);

  return { pick, loading };
}
