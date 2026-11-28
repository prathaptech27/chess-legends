import { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  Target,
  X,
  AlertTriangle,
  Award,
} from 'lucide-react';
import type { ChapterMeta } from '../../types/chess';
import type { ChapterContent } from '../../types/chapterEngine';
import ChessBoard from '../../components/ChessBoard';

type Phase = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

interface ChapterEngineProps {
  chapter: ChapterMeta;
  content: ChapterContent;
  onClose: () => void;
  onExamComplete: (accuracy: number) => void;
}

const PHASES: { id: Phase; label: string }[] = [
  { id: 'A', label: 'Concept' },
  { id: 'B', label: 'Demo' },
  { id: 'C', label: 'Guided' },
  { id: 'D', label: 'Challenges' },
  { id: 'E', label: 'Exam' },
  { id: 'F', label: 'Review' },
];

export default function ChapterEngine({
  chapter,
  content,
  onClose,
  onExamComplete,
}: ChapterEngineProps) {
  const [phase, setPhase] = useState<Phase>('A');

  // Phase B: Demo state
  const [demoIdx, setDemoIdx] = useState(0);

  // Phase C: Guided Analysis state
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [candidateFeedback, setCandidateFeedback] = useState<string | null>(null);
  const [guidedSolved, setGuidedSolved] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [guidedReset, setGuidedReset] = useState(0);

  // Phase D: Independent Challenges state
  const [chalIdx, setChalIdx] = useState(0);
  const [chalFeedback, setChalFeedback] = useState<string | null>(null);
  const [chalReset, setChalReset] = useState(0);

  // Phase E: Mastery Exam state
  const [examIdx, setExamIdx] = useState(0);
  const [examCorrect, setExamCorrect] = useState(0);
  const [examMistakes, setExamMistakes] = useState<string[]>([]);
  const [examLocked, setExamLocked] = useState(false);
  const [examFeedback, setExamFeedback] = useState<string | null>(null);

  const accuracy = Math.round((examCorrect / content.exam.length) * 100);
  const passed = accuracy >= 85;

  const handleCandidatePick = (uci: string) => {
    setSelectedCandidate(uci);
    const opt = content.guided.candidates.find((c) => c.uci === uci);
    if (opt) setCandidateFeedback(opt.evaluation);
  };

  const handleGuidedMove = (move: { from: string; to: string }) => {
    const played = `${move.from}${move.to}`;
    if (played === content.guided.expectedMove) {
      setGuidedSolved(true);
      setCandidateFeedback(`Correct! ${content.guided.explanation}`);
    } else {
      setCandidateFeedback('Not the strongest continuation. Try again or request a hint.');
      setTimeout(() => setGuidedReset((r) => r + 1), 800);
    }
  };

  const handleChallengeMove = (move: { from: string; to: string }) => {
    const task = content.challenges[chalIdx];
    const played = `${move.from}${move.to}`;
    if (played === task.expectedMove) {
      if (chalIdx + 1 < content.challenges.length) {
        setChalFeedback('Correct! Loading next position...');
        setTimeout(() => {
          setChalIdx((i) => i + 1);
          setChalFeedback(null);
          setChalReset(0);
        }, 850);
      } else {
        setChalFeedback('All independent challenges solved! Proceed to the Mastery Exam.');
      }
    } else {
      setChalFeedback(`Incorrect. Hint: ${task.hint}`);
      setTimeout(() => setChalReset((r) => r + 1), 900);
    }
  };

  const handleExamMove = (move: { from: string; to: string }) => {
    if (examLocked) return;
    setExamLocked(true);

    const task = content.exam[examIdx];
    const played = `${move.from}${move.to}`;
    const isRight = played === task.expectedMove;

    const nextCorrect = isRight ? examCorrect + 1 : examCorrect;
    const nextMistakes = isRight ? examMistakes : [...examMistakes, `${task.title}: ${task.misconception}`];

    setExamCorrect(nextCorrect);
    setExamMistakes(nextMistakes);
    setExamFeedback(isRight ? 'Correct move!' : 'Incorrect move recorded.');

    setTimeout(() => {
      if (examIdx + 1 < content.exam.length) {
        setExamIdx((i) => i + 1);
        setExamLocked(false);
        setExamFeedback(null);
      } else {
        const finalAcc = Math.round((nextCorrect / content.exam.length) * 100);
        onExamComplete(finalAcc);
        setPhase('F');
      }
    }, 900);
  };

  const nextReviewDate = new Date(
    Date.now() + (passed ? 3 : 1) * 24 * 60 * 60 * 1000
  ).toLocaleDateString();

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '620px' }} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="modal-kicker">
          STAGE {String(chapter.stageId).padStart(2, '0')} · TARGET RATING {chapter.targetRating}
        </div>
        <h2 style={{ marginBottom: '12px' }}>{chapter.title}</h2>

        {/* 6-Phase Stepper */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '18px' }}>
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => p.id !== 'F' && setPhase(p.id)}
              style={{
                padding: '5px 9px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 600,
                border: '1px solid #2a3830',
                background: phase === p.id ? '#d5b66d' : '#1a2620',
                color: phase === p.id ? '#17211b' : '#9aa79f',
              }}
            >
              {p.id}. {p.label}
            </button>
          ))}
        </div>

        {/* PHASE A: CONCEPT */}
        {phase === 'A' && (
          <div>
            <p className="muted" style={{ color: '#dce5df' }}>{content.concept.summary}</p>
            <div className="challenge-box">
              <b>Key Principles</b>
              {content.concept.keyPrinciples.map((p, i) => (
                <p key={i} style={{ marginTop: '6px' }}>• {p}</p>
              ))}
            </div>
            <div className="challenge-box">
              <b>Calculation Checklist</b>
              {content.concept.checklist.map((c, i) => (
                <p key={i} style={{ marginTop: '6px' }}>{i + 1}. {c}</p>
              ))}
            </div>
            <button className="primary full" onClick={() => setPhase('B')}>
              Continue to Visual Demonstration <ChevronRight size={15} />
            </button>
          </div>
        )}

        {/* PHASE B: VISUAL DEMONSTRATION */}
        {phase === 'B' && (
          <div>
            <div className="challenge-box">
              <b>{content.demo.title} — {content.demo.steps[demoIdx].moveLabel}</b>
              <p>{content.demo.steps[demoIdx].explanation}</p>
            </div>
            <ChessBoard fen={content.demo.steps[demoIdx].fen} interactive={false} />
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 12px', fontSize: '11px', display: 'inline-flex', gap: '4px' }}
                onClick={() => setDemoIdx((i) => Math.max(0, i - 1))}
                disabled={demoIdx === 0}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 12px', fontSize: '11px', display: 'inline-flex', gap: '4px' }}
                onClick={() => setDemoIdx((i) => Math.min(content.demo.steps.length - 1, i + 1))}
                disabled={demoIdx === content.demo.steps.length - 1}
              >
                Next <ChevronRight size={14} />
              </button>
              <button className="primary" style={{ marginLeft: 'auto' }} onClick={() => setPhase('C')}>
                Guided Analysis <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* PHASE C: GUIDED ANALYSIS */}
        {phase === 'C' && (
          <div>
            <div className="challenge-box">
              <b>{content.guided.title}</b>
              <p>{content.guided.prompt}</p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {content.guided.candidates.map((cand) => (
                <button
                  key={cand.uci}
                  type="button"
                  onClick={() => handleCandidatePick(cand.uci)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    border: selectedCandidate === cand.uci ? '1px solid #d5b66d' : '1px solid #2a3830',
                    background: selectedCandidate === cand.uci ? '#2b3b2f' : '#151f1a',
                    color: '#e6c879',
                  }}
                >
                  Candidate: {cand.san}
                </button>
              ))}
            </div>

            {candidateFeedback && <div className="feedback-bar">{candidateFeedback}</div>}

            <ChessBoard
              key={`guided-${guidedReset}`}
              fen={content.guided.fen}
              onMove={handleGuidedMove}
              interactive={Boolean(selectedCandidate) && !guidedSolved}
            />

            {!selectedCandidate && (
              <p className="muted" style={{ textAlign: 'center' }}>
                Select a candidate move above to unlock the board.
              </p>
            )}

            {hintLevel > 0 && !guidedSolved && (
              <div className="feedback-bar" style={{ borderColor: '#3b5949' }}>
                Hint {hintLevel}: {content.guided.hints[Math.min(hintLevel - 1, content.guided.hints.length - 1)]}
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 12px', fontSize: '11px', display: 'inline-flex', gap: '6px' }}
                onClick={() => setHintLevel((h) => Math.min(content.guided.hints.length, h + 1))}
                disabled={guidedSolved}
              >
                <Lightbulb size={14} /> Hint
              </button>
              <button
                className="primary"
                style={{ marginLeft: 'auto' }}
                onClick={() => setPhase('D')}
                disabled={!guidedSolved}
              >
                Independent Challenges <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* PHASE D: INDEPENDENT CHALLENGES */}
        {phase === 'D' && (
          <div>
            <div className="challenge-box">
              <b>
                Challenge {chalIdx + 1}/{content.challenges.length}: {content.challenges[chalIdx].title}
              </b>
              <p>{content.challenges[chalIdx].prompt}</p>
            </div>
            <ChessBoard
              key={`chal-${chalIdx}-${chalReset}`}
              fen={content.challenges[chalIdx].fen}
              onMove={handleChallengeMove}
            />
            {chalFeedback && <div className="feedback-bar">{chalFeedback}</div>}
            <button
              className="primary full"
              style={{ marginTop: '12px' }}
              onClick={() => setPhase('E')}
            >
              <Target size={15} /> Start Mastery Exam (85% Required)
            </button>
          </div>
        )}

        {/* PHASE E: MASTERY EXAM */}
        {phase === 'E' && (
          <div>
            <div className="challenge-box" style={{ borderColor: '#d5b66d' }}>
              <b>
                Mastery Exam {examIdx + 1}/{content.exam.length}: {content.exam[examIdx].title}
              </b>
              <p>{content.exam[examIdx].prompt} (No hints — first move counts.)</p>
            </div>
            <ChessBoard
              key={`exam-${examIdx}`}
              fen={content.exam[examIdx].fen}
              onMove={handleExamMove}
              interactive={!examLocked}
            />
            {examFeedback && <div className="feedback-bar">{examFeedback}</div>}
          </div>
        )}

        {/* PHASE F: REVIEW & SPACED REPETITION */}
        {phase === 'F' && (
          <div>
            <div className="challenge-box" style={{ borderColor: passed ? '#355a43' : '#e58c56' }}>
              <b style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {passed ? <Award size={16} /> : <AlertTriangle size={16} />}
                {passed ? 'Chapter Mastered!' : 'Mastery Threshold Not Met'}
              </b>
              <p style={{ marginTop: '6px' }}>
                Exam Accuracy: <strong>{accuracy}%</strong> ({examCorrect}/{content.exam.length} correct).
                {passed
                  ? ` +${chapter.xpReward} XP awarded and Tactical Rating updated.`
                  : ' 85% accuracy is required to master this chapter.'}
              </p>
              <p style={{ marginTop: '6px', color: '#d5b66d' }}>
                Spaced Repetition: Next recommended review on <strong>{nextReviewDate}</strong>.
              </p>
            </div>

            {examMistakes.length > 0 && (
              <div className="challenge-box">
                <b>Misconception Review</b>
                {examMistakes.map((m, i) => (
                  <p key={i} style={{ marginTop: '6px' }}>• {m}</p>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              {!passed && (
                <button
                  className="icon-btn"
                  style={{ width: 'auto', padding: '0 14px', fontSize: '11px', display: 'inline-flex', gap: '6px' }}
                  onClick={() => {
                    setExamIdx(0);
                    setExamCorrect(0);
                    setExamMistakes([]);
                    setExamLocked(false);
                    setExamFeedback(null);
                    setPhase('E');
                  }}
                >
                  <BookOpen size={14} /> Retake Exam
                </button>
              )}
              <button className="primary" style={{ marginLeft: 'auto' }} onClick={onClose}>
                <CheckCircle2 size={15} /> Return to Academy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
