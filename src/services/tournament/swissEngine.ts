import type { FieldTier, Pairing, TournamentPlayer } from '../../types/tournament';

const BOT_NAMES = [
  'IM V. Sokolov',
  'FM A. Lindqvist',
  'CM R. Subramanian',
  'WFM E. Kovacs',
  'NM D. Castellanos',
  'FM K. Takahashi',
  'CM M. Okafor',
];

export function createTournamentField(
  humanRating: number,
  tier: FieldTier
): TournamentPlayer[] {
  const base =
    tier === 'Club (1200-1500)' ? 1250 : tier === 'Expert (1500-1850)' ? 1580 : 1900;

  const bots: TournamentPlayer[] = BOT_NAMES.map((name, i) => ({
    id: `bot_${i + 1}`,
    name,
    rating: base + i * 45,
    isHuman: false,
    score: 0,
    opponents: [],
    colors: [],
    buchholz: 0,
  }));

  const human: TournamentPlayer = {
    id: 'human',
    name: 'You',
    rating: humanRating,
    isHuman: true,
    score: 0,
    opponents: [],
    colors: [],
    buchholz: 0,
  };

  return [human, ...bots];
}

export function sortStandings(players: TournamentPlayer[]): TournamentPlayer[] {
  const scoreMap = new Map(players.map((p) => [p.id, p.score]));
  const withBuchholz = players.map((p) => ({
    ...p,
    buchholz: p.opponents.reduce((sum, oppId) => sum + (scoreMap.get(oppId) ?? 0), 0),
  }));

  return withBuchholz.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.buchholz !== a.buchholz) return b.buchholz - a.buchholz;
    return b.rating - a.rating;
  });
}

export function generateSwissPairings(players: TournamentPlayer[]): Pairing[] {
  const ordered = sortStandings(players);
  const unpaired = [...ordered];
  const pairings: Pairing[] = [];
  let board = 1;

  while (unpaired.length >= 2) {
    const p1 = unpaired.shift()!;
    let matchIdx = unpaired.findIndex((p) => !p1.opponents.includes(p.id));
    if (matchIdx === -1) matchIdx = 0; // Fallback if all rematches exhausted

    const p2 = unpaired.splice(matchIdx, 1)[0];

    // Balance colors based on previous White count
    const p1Whites = p1.colors.filter((c) => c === 'w').length;
    const p2Whites = p2.colors.filter((c) => c === 'w').length;
    const p1IsWhite = p1Whites <= p2Whites;

    pairings.push({
      board: board++,
      whiteId: p1IsWhite ? p1.id : p2.id,
      blackId: p1IsWhite ? p2.id : p1.id,
    });
  }

  return pairings;
}

export function simulateBotResult(whiteRating: number, blackRating: number): '1-0' | '0-1' | '1/2-1/2' {
  const expectedWhite = 1 / (1 + Math.pow(10, (blackRating - whiteRating) / 400));
  const roll = Math.random();
  if (roll < expectedWhite * 0.82) return '1-0';
  if (roll < expectedWhite * 0.82 + 0.18) return '1/2-1/2';
  return '0-1';
}

export function ratingToStockfishConfig(rating: number): { skillLevel: number; movetime: number } {
  if (rating < 1350) return { skillLevel: 3, movetime: 250 };
  if (rating < 1600) return { skillLevel: 7, movetime: 400 };
  if (rating < 1850) return { skillLevel: 12, movetime: 550 };
  if (rating < 2050) return { skillLevel: 16, movetime: 700 };
  return { skillLevel: 20, movetime: 850 };
}

export function calculatePerformanceRating(
  opponentRatings: number[],
  score: number
): number {
  if (opponentRatings.length === 0) return 0;
  const avgOpp = opponentRatings.reduce((a, b) => a + b, 0) / opponentRatings.length;
  const pct = score / opponentRatings.length;
  if (pct >= 1) return Math.round(avgOpp + 400);
  if (pct <= 0) return Math.round(avgOpp - 400);
  const dp = -400 * Math.log10(1 / pct - 1);
  return Math.round(avgOpp + dp);
}
