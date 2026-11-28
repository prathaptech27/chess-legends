import { STOCKFISH_WORKER_PATH } from './enginePath';

export interface EngineEval {
  bestMove: string | null;
  scoreCp: number | null;
  mate: number | null;
  depth: number;
}

class StockfishService {
  private worker: Worker | null = null;
  private ready = false;

  init(): Promise<void> {
    if (this.worker && this.ready) return Promise.resolve();

    return new Promise((resolve) => {
      this.worker = new Worker(STOCKFISH_WORKER_PATH);

      const onMessage = (e: MessageEvent<string>) => {
        if (e.data === 'uciok') {
          this.worker?.postMessage('isready');
        } else if (e.data === 'readyok') {
          this.ready = true;
          this.worker?.removeEventListener('message', onMessage);
          resolve();
        }
      };

      this.worker.addEventListener('message', onMessage);
      this.worker.postMessage('uci');
    });
  }

  evaluatePosition(fen: string, depth = 12): Promise<EngineEval> {
    return new Promise(async (resolve) => {
      await this.init();
      if (!this.worker) return resolve({ bestMove: null, scoreCp: null, mate: null, depth: 0 });

      let scoreCp: number | null = null;
      let mate: number | null = null;
      let currentDepth = 0;

      const onMessage = (e: MessageEvent<string>) => {
        const line = String(e.data);

        if (line.startsWith('info') && line.includes('score')) {
          const depthMatch = line.match(/depth (\d+)/);
          const cpMatch = line.match(/score cp (-?\d+)/);
          const mateMatch = line.match(/score mate (-?\d+)/);

          if (depthMatch) currentDepth = Number(depthMatch[1]);
          if (cpMatch) {
            scoreCp = Number(cpMatch[1]);
            mate = null;
          } else if (mateMatch) {
            mate = Number(mateMatch[1]);
            scoreCp = null;
          }
        }

        if (line.startsWith('bestmove')) {
          const bestMove = line.split(' ')[1] ?? null;
          this.worker?.removeEventListener('message', onMessage);
          resolve({ bestMove, scoreCp, mate, depth: currentDepth });
        }
      };

      this.worker.addEventListener('message', onMessage);
      this.worker.postMessage('stop');
      this.worker.postMessage(`position fen ${fen}`);
      this.worker.postMessage(`go depth ${depth}`);
    });
  }

  terminate() {
    this.worker?.terminate();
    this.worker = null;
    this.ready = false;
  }
}

export const stockfish = new StockfishService();
