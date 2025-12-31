import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AIAnalysisInput, AIAnalysisOutput, SportCategory } from '@/types';

if (!process.env.GEMINI_API_KEY) {
  throw new Error('Missing GEMINI_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generate AI-powered sports picks using Gemini with Grounding
 * This leverages Google's real-time search grounding for the most up-to-date sports data
 */
export async function generateSportsPick(input: AIAnalysisInput): Promise<AIAnalysisOutput> {
  try {
    // Use Gemini 2.0 Flash with Grounding for real-time data
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      generationConfig: {
        temperature: 0.4, // Lower temperature for more consistent predictions
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });

    const prompt = buildAnalysisPrompt(input);
    
    // Use grounding to get real-time sports data
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      tools: [
        {
          googleSearch: {}, // Enable Google Search Grounding
        },
      ],
    });

    const response = await result.response;
    const analysisText = response.text();

    // Parse the structured response
    return parseGeminiResponse(analysisText, input.sport);
  } catch (error) {
    console.error('Error generating sports pick:', error);
    throw new Error('Failed to generate sports pick');
  }
}

/**
 * Build a comprehensive analysis prompt for Gemini
 */
function buildAnalysisPrompt(input: AIAnalysisInput): string {
  const { sport, event } = input;

  return `You are an elite sports betting analyst with access to real-time data. Analyze this ${sport} event and provide a high-confidence betting pick.

EVENT DETAILS:
- Sport: ${sport}
- Event: ${event.event_name}
- Home Team: ${event.home_team || 'N/A'}
- Away Team: ${event.away_team || 'N/A'}
- Date: ${event.event_date}
- Venue: ${event.venue || 'N/A'}

ANALYSIS REQUIREMENTS:
1. Use real-time data including:
   - Current team/player statistics and performance trends
   - Recent form (last 5-10 games)
   - Head-to-head history
   - Injury reports and lineup changes
   - Weather conditions (if applicable)
   - Home/away performance splits
   - Current betting lines and market movement
   - Expert predictions and consensus
   - Advanced metrics (for team sports: offensive/defensive ratings, pace, etc.)

2. Consider ${sport}-specific factors:
${getSportSpecificFactors(sport)}

3. Provide your analysis in this EXACT JSON format:
{
  "pick_type": "moneyline|spread|over_under|prop",
  "pick_value": "specific pick (e.g., 'Home -3.5', 'Over 225.5', 'LeBron James Over 25.5 Points')",
  "confidence": "low|medium|high|lock",
  "confidence_score": 0-100,
  "reasoning": "2-3 sentences explaining the pick",
  "key_factors": ["factor1", "factor2", "factor3"],
  "risk_factors": ["risk1", "risk2"],
  "expected_value": estimated_ev_percentage
}

CONFIDENCE LEVELS:
- LOCK (95-100): Extremely high confidence, all factors align perfectly
- HIGH (85-94): Strong conviction with minimal risk factors
- MEDIUM (70-84): Solid pick with manageable risks
- LOW (60-69): Slight edge, use cautiously

Focus on finding picks with 85%+ confidence. We target a 90% win rate.`;
}

/**
 * Get sport-specific analysis factors
 */
function getSportSpecificFactors(sport: SportCategory): string {
  const factors: Record<SportCategory, string> = {
    MLB: `- Pitching matchups (starter ERA, WHIP, K/9, recent form)
   - Batting lineup strength vs pitcher handedness
   - Bullpen quality and recent usage
   - Ballpark factors (hitter/pitcher friendly, wind, weather)
   - Day/night game splits
   - Team momentum and streaks`,
    
    NBA: `- Offensive/defensive ratings and pace
   - Rest days and back-to-back situations
   - Key player availability and minutes restrictions
   - Coaching matchups and strategies
   - Home court advantage
   - Playoff implications and motivation`,
    
    NFL: `- Quarterback matchups and pass rush effectiveness
   - Offensive/defensive line strength
   - Turnover differential and red zone efficiency
   - Weather conditions and playing surface
   - Divisional familiarity
   - Playoff positioning and motivation`,
    
    PGA: `- Course history and fit (driving accuracy vs distance)
   - Recent form (finishes in last 5 tournaments)
   - Strokes gained statistics (tee-to-green, putting)
   - Weather conditions and course setup
   - Major championship experience
   - Current world ranking and momentum`,
    
    NASCAR: `- Track type (oval, road course, superspeedway)
   - Qualifying position and starting lineup
   - Recent track-specific performance
   - Crew chief and pit crew effectiveness
   - Car manufacturer trends
   - Stage racing strategy`,
    
    FLEX: `- Comprehensive multi-sport analysis
   - Cross-sport betting opportunities
   - Arbitrage and correlation plays
   - Market inefficiencies
   - Parlay optimization
   - Live betting opportunities`,
  };

  return factors[sport] || factors.FLEX;
}

/**
 * Parse Gemini's response into structured output
 */
function parseGeminiResponse(responseText: string, sport: SportCategory): AIAnalysisOutput {
  try {
    // Extract JSON from response (handle markdown code blocks)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const parsed = JSON.parse(jsonMatch[0]);

    // Validate and ensure all required fields
    return {
      pick_type: parsed.pick_type || 'moneyline',
      pick_value: parsed.pick_value || 'Unknown',
      confidence: parsed.confidence || 'medium',
      confidence_score: Math.min(100, Math.max(0, parsed.confidence_score || 75)),
      reasoning: parsed.reasoning || 'Analysis based on current data and trends.',
      key_factors: Array.isArray(parsed.key_factors) ? parsed.key_factors : [],
      risk_factors: Array.isArray(parsed.risk_factors) ? parsed.risk_factors : [],
      expected_value: parsed.expected_value || 0,
    };
  } catch (error) {
    console.error('Error parsing Gemini response:', error);
    
    // Return a fallback response
    return {
      pick_type: 'moneyline',
      pick_value: 'Analysis in progress',
      confidence: 'medium',
      confidence_score: 70,
      reasoning: 'Unable to complete full analysis at this time.',
      key_factors: ['Real-time data analysis', 'Historical trends'],
      risk_factors: ['Market volatility', 'Incomplete information'],
      expected_value: 0,
    };
  }
}

/**
 * Batch generate picks for multiple events
 */
export async function generateBatchPicks(
  inputs: AIAnalysisInput[]
): Promise<AIAnalysisOutput[]> {
  const promises = inputs.map(input => generateSportsPick(input));
  return await Promise.all(promises);
}

/**
 * Get sports data summary using Gemini with Grounding
 */
export async function getSportsDataSummary(
  sport: SportCategory,
  date: string
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
    });

    const prompt = `Provide a brief summary of today's ${sport} games scheduled for ${date}. 
    Include key matchups, star players, and any notable storylines. Keep it concise (3-4 sentences).`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      tools: [{ googleSearch: {} }],
    });

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error getting sports summary:', error);
    return `Unable to fetch ${sport} summary at this time.`;
  }
}
