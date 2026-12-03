import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import { S1_C1_CONTENT } from '../data/lessons/s1-c1';
import { MASTER_GAMES } from '../data/games/masterGames';

function assertValidUciMove(fen: string, uci: string) {
  const chess = new Chess(fen);
  const from = uci.slice(0, 2);
  const to = uci.slice(2, 4);
  const promotion = uci[4] || 'q';
  const result = chess.move({ from, to, promotion });
  expect(result, `Expected legal move ${uci} in FEN: ${fen}`).not.toBeNull();
}

describe('Stage 1 Chapter 1 — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S1_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S1_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);

    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge FENs and solutions', () => {
    for (const task of S1_C1_CONTENT.challenges) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });

  it('validates all mastery exam FENs and solutions', () => {
    for (const task of S1_C1_CONTENT.exam) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

describe('Master Game Library — Legal SAN & Critical Moments', () => {
  for (const game of MASTER_GAMES) {
    it(`replays ${game.title} (${game.year}) legally and verifies critical moments`, () => {
      const chess = new Chess();

      game.moves.forEach((san, ply) => {
        const critical = game.criticalMoments.find((m) => m.ply === ply);
        if (critical) {
          expect(san).toBe(critical.masterSan);
          assertValidUciMove(chess.fen(), critical.masterUci);
        }

        const move = chess.move(san);
        expect(move, `Illegal SAN "${san}" at ply ${ply} in ${game.title}`).not.toBeNull();
      });
    });
  }
});

import { S1_C2_CONTENT } from '../data/lessons/s1-c2';

describe('Stage 1 Chapter 2 (Zwischenzug) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S1_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S1_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S1_C2_CONTENT.challenges, ...S1_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S2_C1_CONTENT } from '../data/lessons/s2-c1';

describe('Stage 2 Chapter 1 (Candidate Move Generation) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S2_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S2_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S2_C1_CONTENT.challenges, ...S2_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S4_C1_CONTENT } from '../data/lessons/s4-c1';

describe('Stage 4 Chapter 1 (Prophylaxis & Worst Piece) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S4_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S4_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S4_C1_CONTENT.challenges, ...S4_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S6_C1_CONTENT } from '../data/lessons/s6-c1';

describe('Stage 6 Chapter 1 (Triangulation, Zugzwang & Key Squares) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S6_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S6_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S6_C1_CONTENT.challenges, ...S6_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S3_C1_CONTENT } from '../data/lessons/s3-c1';

describe('Stage 3 Chapter 1 (Pawn Structures & Typical Plans) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S3_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S3_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S3_C1_CONTENT.challenges, ...S3_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S5_C1_CONTENT } from '../data/lessons/s5-c1';

describe('Stage 5 Chapter 1 (Dynamic Compensation & Exchange Sacrifices) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S5_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S5_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S5_C1_CONTENT.challenges, ...S5_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S7_C1_CONTENT } from '../data/lessons/s7-c1';

describe('Stage 7 Chapter 1 (Practical Chances Under Time Pressure) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S7_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S7_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S7_C1_CONTENT.challenges, ...S7_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S1_C3_CONTENT } from '../data/lessons/s1-c3';

describe('Stage 1 Chapter 3 (Deflection, Attraction & Interference) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S1_C3_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S1_C3_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S1_C3_CONTENT.challenges, ...S1_C3_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S2_C2_CONTENT } from '../data/lessons/s2-c2';

describe('Stage 2 Chapter 2 (Quiet Moves & Defensive Calculation) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S2_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S2_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S2_C2_CONTENT.challenges, ...S2_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S4_C2_CONTENT } from '../data/lessons/s4-c2';

describe('Stage 4 Chapter 2 (Weak Squares & Good vs. Bad Bishops) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S4_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S4_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S4_C2_CONTENT.challenges, ...S4_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S6_C2_CONTENT } from '../data/lessons/s6-c2';

describe('Stage 6 Chapter 2 (Lucena & Philidor Rook Endgames) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S6_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S6_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S6_C2_CONTENT.challenges, ...S6_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S5_C2_CONTENT } from '../data/lessons/s5-c2';

describe('Stage 5 Chapter 2 (Pawn Breaks & Open Files) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S5_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S5_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S5_C2_CONTENT.challenges, ...S5_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S3_C2_CONTENT } from '../data/lessons/s3-c2';

describe('Stage 3 Chapter 2 (Opening Traps & Practical Repertoire) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S3_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S3_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S3_C2_CONTENT.challenges, ...S3_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S7_C2_CONTENT } from '../data/lessons/s7-c2';

describe('Stage 7 Chapter 2 (Converting Winning Positions & Practical Technique) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S7_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S7_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S7_C2_CONTENT.challenges, ...S7_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S8_C1_CONTENT } from '../data/lessons/s8-c1';

describe('Stage 8 Chapter 1 (Attacking the Castled King) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S8_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S8_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S8_C1_CONTENT.challenges, ...S8_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S8_C2_CONTENT } from '../data/lessons/s8-c2';

describe('Stage 8 Chapter 2 (Sacrifices & King Hunts) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S8_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S8_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S8_C2_CONTENT.challenges, ...S8_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S9_C2_CONTENT } from '../data/lessons/s9-c2';

describe('Stage 9 Chapter 2 (Overprotection & Piece Activity) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S9_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S9_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S9_C2_CONTENT.challenges, ...S9_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S10_C1_CONTENT } from '../data/lessons/s10-c1';

describe('Stage 10 Chapter 1 (Endgame Initiative & Pawn Majorities) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S10_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S10_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S10_C1_CONTENT.challenges, ...S10_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S10_C2_CONTENT } from '../data/lessons/s10-c2';

describe('Stage 10 Chapter 2 (Opposite-Colored Bishops & Fortresses) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S10_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S10_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S10_C2_CONTENT.challenges, ...S10_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S11_C1_CONTENT } from '../data/lessons/s11-c1';

describe('Stage 11 Chapter 1 (Tournament Preparation & Game Review) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S11_C1_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S11_C1_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S11_C1_CONTENT.challenges, ...S11_C1_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});

import { S11_C2_CONTENT } from '../data/lessons/s11-c2';

describe('Stage 11 Chapter 2 (Grandmaster Capstone Exam) — FEN & Move Validation', () => {
  it('validates all visual demo FENs', () => {
    for (const step of S11_C2_CONTENT.demo.steps) {
      expect(() => new Chess(step.fen)).not.toThrow();
    }
  });

  it('validates guided analysis FEN, expected move, and all candidate moves', () => {
    const { fen, expectedMove, candidates } = S11_C2_CONTENT.guided;
    expect(() => new Chess(fen)).not.toThrow();
    assertValidUciMove(fen, expectedMove);
    for (const candidate of candidates) {
      assertValidUciMove(fen, candidate.uci);
    }
  });

  it('validates all independent challenge and exam FENs and solutions', () => {
    for (const task of [...S11_C2_CONTENT.challenges, ...S11_C2_CONTENT.exam]) {
      expect(() => new Chess(task.fen)).not.toThrow();
      assertValidUciMove(task.fen, task.expectedMove);
    }
  });
});
