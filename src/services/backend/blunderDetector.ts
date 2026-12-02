import { saveBlunderToVault } from './mistakeDnaService';
import type { BlunderEntry } from '../../types/backend';

export interface BlunderCheckInput {
  /** FEN immediately before the player's move */
  fenBeforeMove: string;
  /** UCI move played by the user (e.g., "e2e4") */
  playedUci: string;
  /** Engine's recommended best UCI move before the user moved */
  bestUci: string;
  /** Engine evaluation in centipawns (from White's perspective) BEFORE the move */
  evalBeforeCp: number;
  /** Engine evaluation in centipawns (from White's perspective) AFTER the move */
  evalAfterCp: number;
  /** Color of the player who just moved */
  playerColor: 'w' | 'b';
  /** Where the game was played */
  source: 'arena' | 'tournament' | 'online';
}

/**
 * Computes centipawn loss from the moving player's perspective.
 * Positive return value = player lost advantage.
 */
export function computePlayerCpLoss(
  evalBeforeCp: number,
  evalAfterCp: number,
  playerColor: 'w' | 'b'
): number {
  const rawDrop =
    playerColor === 'w'
      ? evalBeforeCp - evalAfterCp
      : evalAfterCp - evalBeforeCp;
  return Math.max(0, Math.round(rawDrop));
}

/**
 * Checks whether a move qualifies as an inaccuracy (40+ cp), mistake (80+ cp),
 * or blunder (150+ cp) and automatically logs it to the Mistake DNA Vault.
 */
export function detectAndLogBlunder(input: BlunderCheckInput): BlunderEntry | null {
  if (!input.playedUci || !input.bestUci) return null;
  if (input.playedUci.slice(0, 4) === input.bestUci.slice(0, 4)) return null;

  const cpLoss = computePlayerCpLoss(
    input.evalBeforeCp,
    input.evalAfterCp,
    input.playerColor
  );

  if (cpLoss < 40) return null;

  return saveBlunderToVault({
    fen: input.fenBeforeMove,
    playedUci: input.playedUci,
    bestUci: input.bestUci,
    cpLoss,
    source: input.source,
  });
}
