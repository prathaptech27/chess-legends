export interface DemoStep {
  fen: string;
  moveLabel: string;
  explanation: string;
}

export interface CandidateOption {
  san: string;
  uci: string;
  isBest: boolean;
  evaluation: string;
}

export interface GuidedPosition {
  title: string;
  fen: string;
  prompt: string;
  candidates: CandidateOption[];
  expectedMove: string;
  hints: string[];
  explanation: string;
}

export interface TacticalTask {
  id: string;
  title: string;
  fen: string;
  prompt: string;
  expectedMove: string;
  hint: string;
  misconception: string;
}

export interface ChapterContent {
  chapterId: string;
  concept: {
    summary: string;
    keyPrinciples: string[];
    checklist: string[];
  };
  demo: {
    title: string;
    steps: DemoStep[];
  };
  guided: GuidedPosition;
  challenges: TacticalTask[];
  exam: TacticalTask[];
}
