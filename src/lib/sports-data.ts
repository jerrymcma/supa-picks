/**
 * Sports Data Integration
 * Fetches real-time sports data from ESPN API and other sources
 */

import axios from 'axios';
import type { SportCategory, SportsEvent, OddsData } from '@/types';

const ESPN_BASE_URL = 'https://site.api.espn.com/apis/site/v2/sports';

// ESPN API endpoints for each sport
const ESPN_ENDPOINTS = {
  NFL: {
    scoreboard: `${ESPN_BASE_URL}/football/nfl/scoreboard`,
    teams: `${ESPN_BASE_URL}/football/nfl/teams`,
    standings: `${ESPN_BASE_URL}/football/nfl/standings`,
    schedule: `${ESPN_BASE_URL}/football/nfl/teams/{id}/schedule`,
  },
  NBA: {
    scoreboard: `${ESPN_BASE_URL}/basketball/nba/scoreboard`,
    teams: `${ESPN_BASE_URL}/basketball/nba/teams`,
    standings: `${ESPN_BASE_URL}/basketball/nba/standings`,
    schedule: `${ESPN_BASE_URL}/basketball/nba/teams/{id}/schedule`,
  },
  MLB: {
    scoreboard: `${ESPN_BASE_URL}/baseball/mlb/scoreboard`,
    teams: `${ESPN_BASE_URL}/baseball/mlb/teams`,
    standings: `${ESPN_BASE_URL}/baseball/mlb/standings`,
    schedule: `${ESPN_BASE_URL}/baseball/mlb/teams/{id}/schedule`,
  },
};

// PGA and NASCAR endpoints (different sources)
const PGA_ENDPOINTS = {
  // PGA Tour API (public)
  leaderboard: 'https://www.pgatour.com/data/r/current/leaderboard.json',
  schedule: 'https://www.pgatour.com/data/r/current/schedule.json',
};

const NASCAR_ENDPOINTS = {
  // NASCAR.com API patterns (may require scraping or alternative source)
  standings: 'https://www.nascar.com/standings/cup-series/',
  schedule: 'https://www.nascar.com/schedule/',
  // Note: NASCAR data may require web scraping or paid API
};

/**
 * Fetch today's games for a specific sport
 */
export async function fetchTodayGames(sport: SportCategory): Promise<SportsEvent[]> {
  try {
    if (sport === 'NFL' || sport === 'NBA' || sport === 'MLB') {
      return await fetchESPNGames(sport);
    } else if (sport === 'PGA') {
      return await fetchPGAEvents();
    } else if (sport === 'NASCAR') {
      return await fetchNASCAREvents();
    } else if (sport === 'FLEX') {
      // Fetch from multiple sources
      return await fetchFlexEvents();
    }
    
    return [];
  } catch (error) {
    console.error(`Error fetching ${sport} games:`, error);
    return [];
  }
}

/**
 * Fetch games from ESPN API
 */
async function fetchESPNGames(sport: 'NFL' | 'NBA' | 'MLB'): Promise<SportsEvent[]> {
  // Try the next 10 days to ensure we always have an upcoming slate
  for (let offset = 0; offset < 10; offset++) {
    try {
      const date = new Date();
      date.setDate(date.getDate() + offset);
      const dateParam = formatDateParam(date);
      const endpoint = ESPN_ENDPOINTS[sport].scoreboard;
      const response = await axios.get(endpoint, {
        params: { dates: dateParam },
      });
      
      const games = response.data.events || [];
      if (!games.length) {
        continue;
      }
      
      const events: SportsEvent[] = [];
      
      for (const game of games) {
        const competition = game.competitions?.[0];
        if (!competition) continue;
        
        const homeTeam = competition.competitors?.find((c: any) => c.homeAway === 'home');
        const awayTeam = competition.competitors?.find((c: any) => c.homeAway === 'away');
        
        if (!homeTeam || !awayTeam) continue;
        
        events.push({
          id: game.id,
          sport_category: sport,
          event_name: `${awayTeam.team.displayName} @ ${homeTeam.team.displayName}`,
          home_team: homeTeam.team.displayName,
          away_team: awayTeam.team.displayName,
          event_date: game.date,
          venue: competition.venue?.fullName,
          odds_data: parseESPNOdds(competition),
          stats_data: {
            homeRecord: homeTeam.records?.[0]?.summary,
            awayRecord: awayTeam.records?.[0]?.summary,
            homeScore: homeTeam.score,
            awayScore: homeTeam.score,
            status: competition.status?.type?.name,
          },
        });
      }
      
      if (events.length) {
        console.log(`Using ${sport} schedule for ${dateParam}. Found ${events.length} games.`);
        return events;
      }
    } catch (error) {
      console.error(`Error fetching ESPN ${sport} data (offset ${offset}):`, error);
    }
  }
  
  return [];
}

function formatDateParam(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

/**
 * Parse odds from ESPN data
 */
function parseESPNOdds(competition: any): OddsData | undefined {
  try {
    const odds = competition.odds?.[0];
    if (!odds) return undefined;
    
    return {
      home_ml: parseFloat(odds.homeTeamOdds?.moneyLine || 0),
      away_ml: parseFloat(odds.awayTeamOdds?.moneyLine || 0),
      spread: parseFloat(odds.details || 0),
      total: parseFloat(odds.overUnder || 0),
      bookmaker: odds.provider?.name || 'ESPN',
      last_updated: new Date().toISOString(),
    };
  } catch (error) {
    return undefined;
  }
}

/**
 * Fetch PGA Tour events
 */
async function fetchPGAEvents(): Promise<SportsEvent[]> {
  try {
    // Note: PGA Tour API may have CORS restrictions, may need server-side proxy
    const response = await axios.get(PGA_ENDPOINTS.leaderboard);
    const tournament = response.data.leaderboard?.tournament;
    
    if (!tournament) return [];
    
    return [{
      id: tournament.id,
      sport_category: 'PGA',
      event_name: tournament.name,
      home_team: 'Field',
      away_team: '',
      event_date: tournament.startDate,
      venue: tournament.course?.name,
      stats_data: {
        round: response.data.leaderboard?.round,
        players: response.data.leaderboard?.players?.length,
      },
    }];
  } catch (error) {
    console.error('Error fetching PGA data:', error);
    // Return mock data if API fails
    return getMockPGAEvents();
  }
}

/**
 * Fetch NASCAR events
 */
async function fetchNASCAREvents(): Promise<SportsEvent[]> {
  try {
    // NASCAR doesn't have a free public API
    // Options: 1) Web scraping, 2) Paid API, 3) Use Gemini AI to fetch latest
    // For now, return mock data
    return getMockNASCAREvents();
  } catch (error) {
    console.error('Error fetching NASCAR data:', error);
    return getMockNASCAREvents();
  }
}

/**
 * Fetch Flex events (multi-sport opportunities)
 */
async function fetchFlexEvents(): Promise<SportsEvent[]> {
  try {
    // Combine events from multiple sports
    const [nfl, nba, mlb] = await Promise.all([
      fetchESPNGames('NFL').catch(() => []),
      fetchESPNGames('NBA').catch(() => []),
      fetchESPNGames('MLB').catch(() => []),
    ]);
    
    // Return top events from each sport
    return [
      ...nfl.slice(0, 2),
      ...nba.slice(0, 2),
      ...mlb.slice(0, 2),
    ].map(event => ({
      ...event,
      sport_category: 'FLEX',
    }));
  } catch (error) {
    console.error('Error fetching Flex events:', error);
    return [];
  }
}

/**
 * Fetch team statistics
 */
export async function fetchTeamStats(sport: SportCategory, teamId: string): Promise<any> {
  try {
    if (sport === 'NFL' || sport === 'NBA' || sport === 'MLB') {
      const endpoint = ESPN_ENDPOINTS[sport as 'NFL' | 'NBA' | 'MLB'].teams;
      const response = await axios.get(`${endpoint}/${teamId}`);
      return response.data;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching team stats for ${sport}:`, error);
    return null;
  }
}

/**
 * Fetch standings
 */
export async function fetchStandings(sport: SportCategory): Promise<any> {
  try {
    if (sport === 'NFL' || sport === 'NBA' || sport === 'MLB') {
      const endpoint = ESPN_ENDPOINTS[sport as 'NFL' | 'NBA' | 'MLB'].standings;
      const response = await axios.get(endpoint);
      return response.data;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching standings for ${sport}:`, error);
    return null;
  }
}

/**
 * Mock PGA events (fallback)
 */
function getMockPGAEvents(): SportsEvent[] {
  return [{
    id: 'pga-mock-1',
    sport_category: 'PGA',
    event_name: 'The Players Championship',
    home_team: 'Field',
    away_team: '',
    event_date: new Date().toISOString(),
    venue: 'TPC Sawgrass',
    stats_data: {
      round: 1,
      players: 144,
    },
  }];
}

/**
 * Mock NASCAR events (fallback)
 */
function getMockNASCAREvents(): SportsEvent[] {
  return [{
    id: 'nascar-mock-1',
    sport_category: 'NASCAR',
    event_name: 'Daytona 500',
    home_team: 'Field',
    away_team: '',
    event_date: new Date().toISOString(),
    venue: 'Daytona International Speedway',
    stats_data: {
      laps: 200,
      distance: '500 miles',
    },
  }];
}

/**
 * Validate ESPN API availability
 */
export async function validateESPNAPI(): Promise<boolean> {
  try {
    const response = await axios.get(ESPN_ENDPOINTS.NFL.scoreboard);
    return response.status === 200;
  } catch (error) {
    console.error('ESPN API validation failed:', error);
    return false;
  }
}

/**
 * Get sports data summary for display
 */
export async function getSportsDataSummary(): Promise<{
  sport: SportCategory;
  available: boolean;
  gamesCount: number;
}[]> {
  const summary = [];
  
  for (const sport of ['NFL', 'NBA', 'MLB', 'PGA', 'NASCAR', 'FLEX'] as SportCategory[]) {
    try {
      const games = await fetchTodayGames(sport);
      summary.push({
        sport,
        available: games.length > 0,
        gamesCount: games.length,
      });
    } catch {
      summary.push({
        sport,
        available: false,
        gamesCount: 0,
      });
    }
  }
  
  return summary;
}
