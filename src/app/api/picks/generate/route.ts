import { NextRequest, NextResponse } from 'next/server';
import { generateSportsPick } from '@/lib/gemini';
import { getServiceSupabase } from '@/lib/supabase';
import type { AIAnalysisInput, SportCategory } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { sport, event } = await request.json() as {
      sport: SportCategory;
      event: any;
    };

    if (!sport || !event) {
      return NextResponse.json(
        { error: 'Sport and event are required' },
        { status: 400 }
      );
    }

    // Generate pick using Gemini AI
    const analysisInput: AIAnalysisInput = {
      sport,
      event,
    };

    const aiOutput = await generateSportsPick(analysisInput);

    // Save pick to database
    const supabase = getServiceSupabase();
    const { data: pick, error } = await supabase
      .from('picks')
      .insert({
        sport_category: sport,
        event_id: event.id,
        event_name: event.event_name,
        event_date: event.event_date,
        pick_type: aiOutput.pick_type,
        pick_value: aiOutput.pick_value,
        confidence: aiOutput.confidence,
        confidence_score: aiOutput.confidence_score,
        odds: event.odds_data?.home_ml || -110,
        analysis: aiOutput.reasoning,
        status: 'pending',
        is_premium: aiOutput.confidence_score >= 75, // High confidence picks are premium
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ pick });
  } catch (error) {
    console.error('Generate pick error:', error);
    return NextResponse.json(
      { error: 'Failed to generate pick' },
      { status: 500 }
    );
  }
}
