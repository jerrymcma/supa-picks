import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseClient } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseClient();
    const { searchParams } = new URL(request.url);
    
    const sport = searchParams.get('sport');
    const limit = parseInt(searchParams.get('limit') || '50');
    const status = searchParams.get('status') || 'pending';

    let query = supabase
      .from('picks')
      .select('*')
      .order('event_date', { ascending: true })
      .order('confidence_score', { ascending: false })
      .limit(limit);

    if (sport) {
      query = query.eq('sport_category', sport);
    }

    if (status) {
      query = query.eq('status', status);
    }

    const { data: picks, error } = await query;

    if (error) throw error;

    return NextResponse.json({ picks });
  } catch (error) {
    console.error('Fetch picks error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch picks' },
      { status: 500 }
    );
  }
}
