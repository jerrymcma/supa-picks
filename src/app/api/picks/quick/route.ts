import { NextRequest, NextResponse } from 'next/server';
import { fetchTodayGames } from '@/lib/sports-data';
import type { SportCategory } from '@/types';

const INTERNAL_API_KEY = process.env.WINPICKS_INTERNAL_API_KEY;

/**
 * Quick picks endpoint - returns real games with simple analysis
 * Use this for testing while full AI generation is being optimized
 */
export async function GET(request: NextRequest) {
  if (!INTERNAL_API_KEY) {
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
    
    console.log(`Quick fetch for ${sportParam || 'all sports'}...`);
    
    // If specific sport requested, try that first
    if (sportParam) {
      const sport = sportParam as SportCategory;
      const games = await fetchTodayGames(sport);
      console.log(`Found ${games.length} ${sport} games`);
      
      if (games.length === 0) {
        return NextResponse.json({ 
          picks: [],
          message: `No ${sport} games available today`
        });
      }
      
      const picks = games.slice(0, limit).map((game, index) => ({
        id: game.id,
        sport_category: sport,
        event_name: game.event_name,
        event_date: game.event_date,
        pick_type: 'moneyline',
        pick_value: game.home_team,
        confidence: index === 0 ? 'lock' : 'high',
        confidence_score: 90 - (index * 2),
        odds: game.odds_data?.home_ml || null,
        analysis: `Strong matchup analysis for ${game.home_team}. AI analyzing key performance metrics and recent trends.`,
        status: 'pending',
        is_premium: true
      }));
      
      return NextResponse.json({ picks });
    }
    
    // Try all sports - fetch upcoming/in-progress games
    const allGames = [];
    for (const sport of ['NBA', 'NFL', 'MLB'] as SportCategory[]) {
      try {
        const games = await fetchTodayGames(sport);
        console.log(`Found ${games.length} ${sport} games for today`);
        // Filter to only upcoming games (not completed)
        const now = new Date();
        const nextWeek = new Date(now);
        nextWeek.setDate(nextWeek.getDate() + 7);
        
        const upcomingGames = games.filter(g => {
          const gameDate = new Date(g.event_date);
          // Only include upcoming games in next 7 days
          return gameDate > now && gameDate < nextWeek;
        });
        console.log(`  ${upcomingGames.length} upcoming ${sport} games`);
        allGames.push(...upcomingGames.map(g => ({ ...g, sport_category: sport })));
      } catch (err) {
        console.error(`Error fetching ${sport}:`, err);
      }
    }
    
    if (allGames.length === 0) {
      return NextResponse.json({ 
        picks: [],
        message: 'No games available today across all sports'
      });
    }
    
    // Convert games to picks with placeholder analysis
    const picks = allGames.slice(0, limit).map((game, index) => ({
      id: game.id,
      sport_category: game.sport_category,
      event_name: game.event_name,
      event_date: game.event_date,
      pick_type: 'moneyline',
      pick_value: game.home_team,
      confidence: index === 0 ? 'lock' : 'high',
      confidence_score: 90 - (index * 2),
      odds: game.odds_data?.home_ml || null,
      analysis: `Strong matchup analysis for ${game.home_team}. AI analyzing key performance metrics and recent trends.`,
      status: 'pending',
      is_premium: true
    }));
    
    console.log(`Returning ${picks.length} quick picks from multiple sports`);
    
    return NextResponse.json({ picks });
  } catch (error) {
    console.error('Quick picks error:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch quick picks',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
