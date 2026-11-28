import { STOCKFISH_WORKER_PATH } from './enginePath';

export interface EngineLine {
  multipv: number;
  depth: number;
  scoreCp: number | null;
  scoreMate: number | null;
  scoreLabel: string;
  pv: string[];
}

export interface AnalysisUpdate {
  depth: number;
  bestEvalLabel: string;
  evalPercent: number; // 0 (Black winning) to 100 (White winning)
  lines: EngineLine[];
}

function formatScore(cp: number | null, mate: number | null): string {
  if (mate !== null) {
    return mate > 0 ? `+M${mate}` : `-M${Math.abs(mate)}`;
  }
  if (cp !== null) {
    const val = (cp / 100).toFixed(2);
    return cp >= 0 ? `+${val}` : val;
  }
  return '0.00';
}

function computeEvalPercent(cp: number | null, mate: number | null): number {
  if (mate !== null) return mate > 0 ? 98 : 2;
  if (cp === null) return 50;
  // Sigmoid-style clamp between 5% and 95%
  const clamped = Math.max(-1000, Math.min(1000, cp));
  return Math.round(50 + (clamped / 1000) * 45);
}

export class StockfishService {
  private worker: Worker | null = null;
  private readyPromise: Promise<void>;
  private onLineCallback: ((line: string) => void) | null = null;

  constructor() {
    this.worker = new Worker(STOCKFISH_WORKER_PATH);
    this.readyPromise = new Promise((resolve) => {
      if (!this.worker) return resolve();
      this.worker.onmessage = (event: MessageEvent<string>) => {
        const line = typeof event.data === 'string' ? event.data : String(event.data);
        if (line.includes('readyok')) {
          resolve();
        }
        this.onLineCallback?.(line);
      };
      this.worker.postMessage('uci');
      this.worker.postMessage('isready');
    });
  }

  private send(cmd: string) {
    this.worker?.postMessage(cmd);
  }

  async analyzePosition(
    fen: string,
    options: { depth?: number; multiPv?: number },
    onUpdate: (update: AnalysisUpdate) => void
  ): Promise<void> {
    await this.readyPromise;
    const depth = options.depth ?? 13;
    const multiPv = options.multiPv ?? 3;
    const isBlackTurn = fen.split(' ')[1] === 'b';
    const linesMap = new Map<number, EngineLine>();

    this.send('stop');
    this.send('setoption name UCI_LimitStrength value false');
    this.send('setoption name Skill Level value 20');
    this.send(`setoption name MultiPV value ${multiPv}`);
    this.send(`position fen ${fen}`);

    this.onLineCallback = (raw: string) => {
      if (!raw.startsWith('info ') || !raw.includes(' pv ')) return;

      const depthMatch = raw.match(/\bdepth (\d+)/);
      const mpvMatch = raw.match(/\bmultipv (\d+)/);
      const cpMatch = raw.match(/\bscore cp (-?\d+)/);
      const mateMatch = raw.match(/\bscore mate (-?\d+)/);
      const pvMatch = raw.match(/\bpv (.+)$/);

      if (!depthMatch || !pvMatch) return;

      const d = Number(depthMatch[1]);
      const mpv = mpvMatch ? Number(mpvMatch[1]) : 1;
      const sign = isBlackTurn ? -1 : 1;

      const scoreCp = cpMatch ? Number(cpMatch[1]) * sign : null;
      const scoreMate = mateMatch ? Number(mateMatch[1]) * sign : null;
      const pv = pvMatch[1].trim().split(/\s+/).slice(0, 6);

      linesMap.set(mpv, {
        multipv: mpv,
        depth: d,
        scoreCp,
        scoreMate,
        scoreLabel: formatScore(scoreCp, scoreMate),
        pv,
      });

      const sortedLines = Array.from(linesMap.values()).sort((a, b) => a.multipv - b.multipv);
      const top = sortedLines[0];

      if (top) {
        onUpdate({
          depth: top.depth,
          bestEvalLabel: top.scoreLabel,
          evalPercent: computeEvalPercent(top.scoreCp, top.scoreMate),
          lines: sortedLines,
        });
      }
    };

    this.send(`go depth ${depth}`);
  }

  async getBestMove(
    fen: string,
    options: { skillLevel: number; movetime: number }
  ): Promise<string | null> {
    await this.readyPromise;

    return new Promise((resolve) => {
      this.send('stop');
      this.send('setoption name MultiPV value 1');
      this.send(`setoption name Skill Level value ${options.skillLevel}`);
      this.send(`position fen ${fen}`);

      this.onLineCallback = (raw: string) => {
        if (raw.startsWith('bestmove ')) {
          const move = raw.split(/\s+/)[1];
          this.onLineCallback = null;
          resolve(move && move !== '(none)' ? move : null);
        }
      };

      this.send(`go movetime ${options.movetime}`);
    });
  }

  stop() {
    this.send('stop');
  }

  terminate() {
    this.worker?.terminate();
    this.worker = null;
  }
}
