export interface ArenaMoveRecord {
  ply: number;
  san: string;
  fen: string;
  evalCp: number;
}

export function formatEvalCp(evalCp: number): string {
  if (Math.abs(evalCp) >= 9000) {
    return evalCp > 0 ? '+M' : '-M';
  }
  return `${evalCp >= 0 ? '+' : ''}${(evalCp / 100).toFixed(2)}`;
}

export function formatPgnFromHistory(
  moves: ArenaMoveRecord[],
  result: string = '*'
): string {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
  const headers = [
    '[Event "Chess Legends Stockfish Arena"]',
    '[Site "Chess Legends"]',
    `[Date "${today}"]`,
    '[White "Player"]',
    '[Black "Stockfish WASM"]',
    `[Result "${result}"]`,
  ].join('\n');

  const moveTokens: string[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    const moveNum = Math.floor(i / 2) + 1;
    const whiteSan = moves[i]?.san ?? '';
    const blackSan = moves[i + 1]?.san;
    moveTokens.push(
      blackSan ? `${moveNum}. ${whiteSan} ${blackSan}` : `${moveNum}. ${whiteSan}`
    );
  }

  const body = moveTokens.length > 0 ? `${moveTokens.join(' ')} ${result}` : result;
  return `${headers}\n\n${body}`;
}

export function getReviewFen(
  moves: ArenaMoveRecord[],
  reviewIndex: number | null,
  liveFen: string,
  startFen: string
): string {
  if (reviewIndex === null) return liveFen;
  if (reviewIndex < 0 || moves.length === 0) return startFen;
  const clamped = Math.min(reviewIndex, moves.length - 1);
  return moves[clamped].fen;
}
