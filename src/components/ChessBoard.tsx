import { useState, useEffect } from 'react';
import { Chess, type Square } from 'chess.js';
import NeoChessBoard from './NeoChessBoard';
import { playMoveSound } from '../services/soundEffects';

interface ChessBoardProps {
  fen?: string;
  onMove?: (move: { from: string; to: string; san: string; fen: string }) => void;
  interactive?: boolean;
}

export default function ChessBoard({
  fen = 'start',
  onMove,
  interactive = true,
}: ChessBoardProps) {
  const [game, setGame] = useState(() => new Chess(fen === 'start' ? undefined : fen));
  const [selected, setSelected] = useState<Square | null>(null);

  useEffect(() => {
    setGame(new Chess(fen === 'start' ? undefined : fen));
    setSelected(null);
  }, [fen]);

  const handleSquareClick = (sq: string) => {
    if (!interactive) return;
    const square = sq as Square;

    if (selected) {
      if (selected === square) {
        setSelected(null);
        return;
      }

      const nextGame = new Chess(game.fen());
      try {
        const result = nextGame.move({ from: selected, to: square, promotion: 'q' });
        if (result) {
          playMoveSound(result.san);
          setGame(nextGame);
          setSelected(null);
          onMove?.({
            from: result.from,
            to: result.to,
            san: result.san,
            fen: nextGame.fen(),
          });
          return;
        }
      } catch {
        // Not a legal destination; fall through to piece selection
      }
    }

    const piece = game.get(square);
    if (piece && piece.color === game.turn()) {
      setSelected(square);
    } else {
      setSelected(null);
    }
  };

  return (
    <div
      className="chessboard-wrap"
      style={{ width: '100%', maxWidth: '460px', margin: '0 auto' }}
    >
      <NeoChessBoard
        fen={game.fen()}
        selectedSq={selected}
        onSquareClick={handleSquareClick}
        interactive={interactive}
      />
      <div
        className="board-status"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '10px',
          fontSize: '13px',
          color: '#bababa',
        }}
      >
        <span>
          Turn: <b>{game.turn() === 'w' ? 'White' : 'Black'}</b>
        </span>
        {game.isCheckmate() && <span className="badge-alert">Checkmate!</span>}
        {game.isCheck() && !game.isCheckmate() && (
          <span className="badge-alert">Check</span>
        )}
        {game.isStalemate() && <span className="badge-alert">Stalemate</span>}
      </div>
    </div>
  );
}
