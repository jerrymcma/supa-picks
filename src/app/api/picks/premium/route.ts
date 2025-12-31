import { NextRequest, NextResponse } from 'next/server';
import { fetchTodayGames } from '@/lib/sports-data';
import { generateSportsPick } from '@/lib/gemini';
import type { SportCategory } from '@/types';

const INTERNAL_API_KEY = process.env.WINPICKS_INTERNAL_API_KEY;

export async function GET(request: NextRequest) {
  if (!INTERNAL_API_KEY) {
    console.error('WINPICKS_INTERNAL_API_KEY is not configured');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  const incomingKey = request.headers.get('x-api-key');
  if (!incomingKey || incomingKey !== INTERNAL_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const sportParam = searchParams.get('sport');
    const limit = parseInt(searchParams.get('limit') ?? '10', 10);
    
    console.log(`Fetching real games for ${sportParam || 'all sports'}...`);
    
    // Determine which sports to fetch
    const sportsToFetch: SportCategory[] = sportParam 
      ? [sportParam as SportCategory]
      : ['NBA', 'NFL'];
    
    const allPicks = [];
    
    // Fetch real games from ESPN for each sport
    for (const sport of sportsToFetch) {
      try {
        const games = await fetchTodayGames(sport);
        console.log(`Found ${games.length} ${sport} games`);
        
        // Generate AI picks for top 2 games per sport for faster response
        for (const game of games.slice(0, 2)) {
          try {
            const aiAnalysis = await generateSportsPick({
              sport,
              event: game,
            });
            
            allPicks.push({
              id: game.id,
              sport_category: sport,
              event_name: game.event_name,
              event_date: game.event_date,
              pick_type: aiAnalysis.pick_type,
              pick_value: aiAnalysis.pick_value,
              confidence: aiAnalysis.confidence,
              confidence_score: aiAnalysis.confidence_score,
              odds: game.odds_data?.home_ml || null,
              analysis: aiAnalysis.reasoning,
              status: 'pending',
              is_premium: true
            });
          } catch (pickError) {
            console.error(`Failed to generate pick for ${game.event_name}:`, pickError);
          }
        }
      } catch (sportError) {
        console.error(`Error fetching ${sport} games:`, sportError);
      }
    }
    
    // If no picks generated, return helpful message
    if (allPicks.length === 0) {
      return NextResponse.json({ 
        picks: [],
        message: 'No games available today or AI analysis failed'
      });
    }
    
    // Sort by confidence score
    allPicks.sort((a, b) => b.confidence_score - a.confidence_score);
    
    console.log(`Generated ${allPicks.length} real AI picks`);
    
    return NextResponse.json({ picks: allPicks.slice(0, limit) });
  } catch (error) {
    console.error('Premium picks API error:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch premium picks',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}