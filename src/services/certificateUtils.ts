import type { PlayerProfile } from '../types/chess';

export function isCapstoneMastered(profile: PlayerProfile): boolean {
  return Boolean(profile.mastery['s11-c2']?.mastered);
}

export function buildShareableProfileText(
  playerName: string,
  profile: PlayerProfile,
  overallRating: number,
  masteredCount: number,
  totalChapters: number
): string {
  const capstoneBadge = isCapstoneMastered(profile)
    ? '🏆 Grandmaster Capstone Certified'
    : '♟️ Chess Legends Mastery Track';

  const r = profile.ratings;
  return [
    `${capstoneBadge} — ${playerName}`,
    `Overall Rating: ${overallRating} | Chapters Mastered: ${masteredCount}/${totalChapters}`,
    `XP: ${profile.xp.toLocaleString()} | Streak: ${profile.streak}d`,
    `Tactical: ${r.tactical} · Calc: ${r.calculation} · Positional: ${r.positional} · Opening: ${r.opening} · Endgame: ${r.endgame} · Practical: ${r.practical}`,
  ].join('\n');
}
