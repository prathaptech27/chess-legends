import { useState, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import { Cpu, RotateCcw, Activity } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { stockfish } from '../services/stockfish/stockfishService';

type Difficulty = 'club' | 'expert' | 'master';

const DIFFICULTY_DEPTH: Record<Difficulty, { label: string; depth: number }> = {
  club: { label: 'Club (~1200)', depth: 4 },
  expert: { label: 'Expert (~1600)', depth: 8 },
  master: { label: 'Master (2000+)', depth: 14 },
};

export default function Arena() {
  const gameRef = useRef(new Chess());
  const [fen, setFen] = useState(gameRef.current.fen());
  const [difficulty, setDifficulty] = useState<Difficulty>('club');
  const [thinking, setThinking] = useState(false);
  const [evalText, setEvalText] = useState('0.00');
  const [status, setStatus] = useState('Your turn (White)');

  useEffect(() => {
    stockfish.init();
    return () => stockfish.terminate();
  }, []);

  const updateGameStatus = (game: Chess) => {
    if (game.isCheckmate()) {
      setStatus(game.turn() === 'w' ? 'Checkmate — Stockfish wins!' : 'Checkmate — You win!');
      return true;
    }
    if (game.isDraw() || game.isStalemate()) {
      setStatus('Game Over — Draw');
      return true;
    }
    setStatus(game.turn() === 'w' ? 'Your turn (White)' : 'Stockfish is thinking...');
    return false;
  };

  const handlePlayerMove = async (move: { from: string; to: string }) => {
    if (thinking) return;
    const game = gameRef.current;

    try {
      const result = game.move({ from: move.from, to: move.to, promotion: 'q' });
      if (!result) return;
    } catch {
      return;
    }

    setFen(game.fen());
    if (updateGameStatus(game)) return;

    setThinking(true);
    const { bestMove, scoreCp, mate } = await stockfish.evaluatePosition(
      game.fen(),
      DIFFICULTY_DEPTH[difficulty].depth
    );

    if (mate !== null) {
      setEvalText(`M${Math.abs(mate)}`);
    } else if (scoreCp !== null) {
      const pawns = (-scoreCp / 100).toFixed(2);
      setEvalText(Number(pawns) > 0 ? `+${pawns}` : pawns);
    }

    if (bestMove && bestMove !== '(none)') {
      const from = bestMove.slice(0, 2);
      const to = bestMove.slice(2, 4);
      const promotion = bestMove[4] || 'q';
      game.move({ from, to, promotion });
      setFen(game.fen());
    }

    setThinking(false);
    updateGameStatus(game);
  };

  const resetGame = () => {
    gameRef.current = new Chess();
    setFen(gameRef.current.fen());
    setThinking(false);
    setEvalText('0.00');
    setStatus('Your turn (White)');
  };

  const isGameOver = gameRef.current.isGameOver();

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Cpu size={14} /> STOCKFISH 19 WASM ENGINE
        </div>
        <h1>
          Play vs <em>Computer</em>
        </h1>
        <p className="muted">Local Web Worker engine — zero server latency.</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          disabled={thinking}
        >
          {Object.entries(DIFFICULTY_DEPTH).map(([key, cfg]) => (
            <option key={key} value={key}>
              {cfg.label}
            </option>
          ))}
        </select>

        <div className="streak" style={{ padding: '6px 12px' }}>
          <Activity size={15} />
          <b>Eval: {evalText}</b>
        </div>

        <button className="icon-btn" style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex' }} onClick={resetGame}>
          <RotateCcw size={15} /> New Game
        </button>
      </div>

      <div className="feedback-bar" style={{ marginBottom: '14px' }}>
        {status}
      </div>

      <div style={{ maxWidth: '520px' }}>
        <ChessBoard
          fen={fen}
          onMove={handlePlayerMove}
          interactive={!thinking && !isGameOver}
        />
      </div>
    </div>
  );
}
