import { useState } from 'react';
import { Target, CheckCircle2, X, Award, ChevronRight } from 'lucide-react';
import ChessBoard from '../../components/ChessBoard';
import { DIAGNOSTIC_QUESTIONS } from '../../data/assessment/diagnosticQuestions';
import type { SkillRatings } from '../../types/chess';

interface DiagnosticAssessmentProps {
  onClose: () => void;
  onComplete: (ratings: SkillRatings) => void;
}

interface QuestionResult {
  skillKey: keyof SkillRatings;
  skillLabel: string;
  correct: boolean;
  seconds: number;
  explanation: string;
}

export default function DiagnosticAssessment({
  onClose,
  onComplete,
}: DiagnosticAssessmentProps) {
  const [idx, setIdx] = useState(0);
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finishedRatings, setFinishedRatings] = useState<SkillRatings | null>(null);

  const current = DIAGNOSTIC_QUESTIONS[idx];

  const handleMove = (move: { from: string; to: string }) => {
    if (locked || finishedRatings) return;
    setLocked(true);

    const uci = `${move.from}${move.to}`;
    const seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const correct = current.acceptableMoves.includes(uci);

    const entry: QuestionResult = {
      skillKey: current.skillKey,
      skillLabel: current.skillLabel,
      correct,
      seconds,
      explanation: current.explanation,
    };

    const nextResults = [...results, entry];
    setResults(nextResults);
    setFeedback(
      correct
        ? `Correct (${seconds}s)! ${current.explanation}`
        : `Missed. ${current.explanation}`
    );

    setTimeout(() => {
      if (idx + 1 < DIAGNOSTIC_QUESTIONS.length) {
        setIdx((i) => i + 1);
        setStartedAt(Date.now());
        setLocked(false);
        setFeedback(null);
      } else {
        const calibrated: SkillRatings = {
          tactical: 1200,
          calculation: 1200,
          positional: 1200,
          opening: 1200,
          endgame: 1200,
          defensive: 1200,
          practical: 1200,
        };

        for (const r of nextResults) {
          if (r.correct) {
            calibrated[r.skillKey] = r.seconds <= 12 ? 1500 : 1380;
          } else {
            calibrated[r.skillKey] = 1080;
          }
        }

        setFinishedRatings(calibrated);
        onComplete(calibrated);
      }
    }, 1100);
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="modal-kicker">STAGE 00 · PLAYER DIAGNOSTIC ASSESSMENT</div>
        <h2 style={{ marginBottom: '10px' }}>
          {finishedRatings ? '7-Dimension Calibration Complete' : current.skillLabel}
        </h2>

        {!finishedRatings ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#9aa79f', marginBottom: '8px' }}>
              <span>
                Position {idx + 1} of {DIAGNOSTIC_QUESTIONS.length}
              </span>
              <span>First move counts</span>
            </div>

            <div className="challenge-box" style={{ marginTop: 0 }}>
              <b style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Target size={14} /> {current.title}
              </b>
              <p>{current.prompt}</p>
            </div>

            <ChessBoard
              key={current.id}
              fen={current.fen}
              onMove={handleMove}
              interactive={!locked}
            />

            {feedback && <div className="feedback-bar">{feedback}</div>}
          </>
        ) : (
          <div>
            <div className="challenge-box" style={{ borderColor: '#355a43' }}>
              <b style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} /> Your Calibrated Skill Profile
              </b>
              <p style={{ marginTop: '6px' }}>
                Your 7 ratings have been saved and your AI Grandmaster daily plan is now tailored to
                your lowest-scoring dimension.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
              {results.map((r) => (
                <div
                  key={r.skillKey}
                  style={{
                    padding: '10px',
                    borderRadius: '8px',
                    background: '#151f1a',
                    border: r.correct ? '1px solid #355a43' : '1px solid #5a3535',
                    fontSize: '12px',
                  }}
                >
                  <div style={{ color: '#9aa79f', fontSize: '10px' }}>{r.skillLabel.toUpperCase()}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                    <b style={{ color: '#e6c879' }}>{finishedRatings[r.skillKey]}</b>
                    <span>{r.correct ? `✓ ${r.seconds}s` : '✗ Missed'}</span>
                  </div>
                </div>
              ))}
            </div>

            <button className="primary full" onClick={onClose}>
              <CheckCircle2 size={15} /> View Updated Skill Profile <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
