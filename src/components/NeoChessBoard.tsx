import { useMemo } from 'react';
import { Chess } from 'chess.js';
import ChessPieceSvg from './ChessPieceSvg';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function getLegalTargetsForSquare(fen: string, square: string | null): Set<string> {
  if (!square) return new Set();
  try {
    const chess = new Chess(fen);
    const moves = chess.moves({ square: square as never, verbose: true });
    return new Set(moves.map((m) => m.to));
  } catch {
    return new Set();
  }
}

interface NeoChessBoardProps {
  fen: string;
  selectedSq?: string | null;
  onSquareClick?: (sq: string) => void;
  interactive?: boolean;
  dimmed?: boolean;
  showCoordinates?: boolean;
}

export default function NeoChessBoard({
  fen,
  selectedSq = null,
  onSquareClick,
  interactive = true,
  dimmed = false,
  showCoordinates = true,
}: NeoChessBoardProps) {
  const game = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  const legalTargets = useMemo(
    () => (interactive ? getLegalTargetsForSquare(fen, selectedSq) : new Set<string>()),
    [fen, selectedSq, interactive]
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
        gridTemplateRows: 'repeat(8, minmax(0, 1fr))',
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: '6px',
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.42)',
        opacity: dimmed ? 0.72 : 1,
        userSelect: 'none',
      }}
    >
      {RANKS.map((rank, rIdx) =>
        FILES.map((file, fIdx) => {
          const sq = `${file}${rank}`;
          const isLight = (rIdx + fIdx) % 2 === 0;
          const piece = game.get(sq as never);
          const isSelected = interactive && selectedSq === sq;
          const isLegalTarget = legalTargets.has(sq);
          const coordColor = isLight
            ? 'var(--board-dark, #769656)'
            : 'var(--board-light, #eeeed2)';

          return (
            <button
              key={sq}
              type="button"
              onClick={() => onSquareClick?.(sq)}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minWidth: 0,
                minHeight: 0,
                overflow: 'hidden',
                boxSizing: 'border-box',
                background: isSelected
                  ? 'var(--board-highlight, #f6f669)'
                  : isLight
                    ? 'var(--board-light, #eeeed2)'
                    : 'var(--board-dark, #769656)',
                border: 'none',
                borderRadius: 0,
                padding: 0,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: interactive && onSquareClick ? 'pointer' : 'default',
              }}
            >
              {showCoordinates && fIdx === 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: '3px',
                    fontSize: '10px',
                    fontWeight: 700,
                    lineHeight: 1,
                    color: coordColor,
                    pointerEvents: 'none',
                  }}
                >
                  {rank}
                </span>
              )}

              {showCoordinates && rIdx === 7 && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '3px',
                    fontSize: '10px',
                    fontWeight: 700,
                    lineHeight: 1,
                    color: coordColor,
                    pointerEvents: 'none',
                  }}
                >
                  {file}
                </span>
              )}

              {piece && <ChessPieceSvg color={piece.color} type={piece.type} />}

              {isLegalTarget && !piece && (
                <span
                  style={{
                    position: 'absolute',
                    width: '28%',
                    height: '28%',
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.2)',
                    pointerEvents: 'none',
                  }}
                />
              )}

              {isLegalTarget && piece && (
                <span
                  style={{
                    position: 'absolute',
                    inset: '6%',
                    borderRadius: '50%',
                    border: '4px solid rgba(0, 0, 0, 0.2)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </button>
          );
        })
      )}
    </div>
  );
}
