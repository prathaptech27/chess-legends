import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { BlunderEntry, MistakeSeverity, TournamentCloudRecord } from '../../types/backend';
import type { PlayerProfile } from '../../types/chess';

const LOCAL_VAULT_KEY = 'chess_legends_blunder_vault_v2';
const LOCAL_TOURNEY_KEY = 'chess_legends_tournament_records_v2';

let cachedClient: SupabaseClient | null | undefined;

function getSupabase(): SupabaseClient | null {
  if (cachedClient !== undefined) return cachedClient;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  cachedClient = url && key ? createClient(url, key) : null;
  return cachedClient;
}

/** Classifies centipawn drop into Chess Legends severity tiers. */
export function classifyCentipawnLoss(cpLoss: number): MistakeSeverity | null {
  if (cpLoss >= 150) return 'blunder';
  if (cpLoss >= 80) return 'mistake';
  if (cpLoss >= 40) return 'inaccuracy';
  return null;
}

/** FIDE-style Elo rating delta calculation. */
export function calculateEloDelta(
  playerRating: number,
  opponentRating: number,
  score: 0 | 0.5 | 1,
  kFactor = 24
): number {
  const expected = 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));
  return Math.round(kFactor * (score - expected));
}

/** Computes next spaced-repetition review schedule after a Mistake DNA drill. */
export function scheduleNextBlunderReview(
  entry: BlunderEntry,
  solvedCleanly: boolean,
  now = new Date()
): BlunderEntry {
  const nextReps = solvedCleanly ? entry.repetitions + 1 : 0;
  const nextInterval = !solvedCleanly
    ? 1
    : nextReps === 1
      ? 1
      : nextReps === 2
        ? 3
        : nextReps === 3
          ? 7
          : 14;

  const nextDate = new Date(now.getTime() + nextInterval * 24 * 60 * 60 * 1000);

  return {
    ...entry,
    repetitions: nextReps,
    intervalDays: nextInterval,
    nextReviewAt: nextDate.toISOString(),
    mastered: nextReps >= 4,
  };
}

/** Local storage helpers for offline-first resilience. */
export function loadLocalBlunderVault(): BlunderEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_VAULT_KEY);
    return raw ? (JSON.parse(raw) as BlunderEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveBlunderToVault(
  params: {
    fen: string;
    playedUci: string;
    bestUci: string;
    cpLoss: number;
    source: 'arena' | 'tournament' | 'online';
  }
): BlunderEntry | null {
  const severity = classifyCentipawnLoss(params.cpLoss);
  if (!severity) return null;

  const nowIso = new Date().toISOString();
  const entry: BlunderEntry = {
    id: `dna_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    fen: params.fen,
    playedUci: params.playedUci,
    bestUci: params.bestUci,
    cpLoss: params.cpLoss,
    severity,
    source: params.source,
    repetitions: 0,
    intervalDays: 1,
    nextReviewAt: nowIso,
    mastered: false,
    createdAt: nowIso,
  };

  const current = loadLocalBlunderVault();
  localStorage.setItem(LOCAL_VAULT_KEY, JSON.stringify([entry, ...current].slice(0, 200)));

  // Best-effort cloud sync if user is authenticated
  const sb = getSupabase();
  if (sb) {
    sb.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      sb.from('blunder_vault').insert({
        user_id: data.user.id,
        fen: entry.fen,
        played_uci: entry.playedUci,
        best_uci: entry.bestUci,
        cp_loss: entry.cpLoss,
        severity: entry.severity,
        source: entry.source,
        next_review_at: entry.nextReviewAt,
      });
    });
  }

  return entry;
}

export function getDueBlunders(now = new Date()): BlunderEntry[] {
  return loadLocalBlunderVault().filter(
    (b) => !b.mastered && new Date(b.nextReviewAt).getTime() <= now.getTime()
  );
}

export function recordBlunderDrillResult(id: string, solvedCleanly: boolean): BlunderEntry[] {
  const updated = loadLocalBlunderVault().map((item) =>
    item.id === id ? scheduleNextBlunderReview(item, solvedCleanly) : item
  );
  localStorage.setItem(LOCAL_VAULT_KEY, JSON.stringify(updated));
  return updated;
}

export function saveTournamentCloudRecord(record: Omit<TournamentCloudRecord, 'id' | 'createdAt'>): TournamentCloudRecord {
  const full: TournamentCloudRecord = {
    ...record,
    id: `tr_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(LOCAL_TOURNEY_KEY);
    const list = raw ? (JSON.parse(raw) as TournamentCloudRecord[]) : [];
    localStorage.setItem(LOCAL_TOURNEY_KEY, JSON.stringify([full, ...list].slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }

  const sb = getSupabase();
  if (sb) {
    sb.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      sb.from('tournament_records').insert({
        user_id: data.user.id,
        tournament_name: full.tournamentName,
        tier: full.tier,
        time_control: full.timeControl,
        rounds: full.rounds,
        score: full.score,
        performance_rating: full.performanceRating,
        pgn_bundle: full.pgnBundle,
      });
    });
  }

  return full;
}

export async function syncProfileToCloud(profile: PlayerProfile, overallRating: number): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;

  const { data } = await sb.auth.getUser();
  if (!data.user) return false;

  const { error } = await sb.from('player_profiles').upsert({
    user_id: data.user.id,
    overall_rating: overallRating,
    ratings: profile.ratings,
    mastery: profile.mastery,
    xp: profile.xp,
    streak: profile.streak,
    diagnostic_completed: profile.diagnosticCompleted,
    updated_at: new Date().toISOString(),
  });

  return !error;
}
