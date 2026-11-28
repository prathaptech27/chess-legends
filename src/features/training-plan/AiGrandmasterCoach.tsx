import { Brain, AlertTriangle, TrendingUp, CalendarClock, Play, CheckCircle2 } from 'lucide-react';
import type { PlayerProfile } from '../../types/chess';
import { generateAdaptiveReport } from '../../services/adaptive/trainingEngine';

interface AiGrandmasterCoachProps {
  profile: PlayerProfile;
  overallRating: number;
  onLaunchTask: (
    page: 'Chess Academy' | 'Puzzle World' | 'Play vs Computer' | 'Legends Library',
    chapterId?: string
  ) => void;
}

export default function AiGrandmasterCoach({
  profile,
  overallRating,
  onLaunchTask,
}: AiGrandmasterCoachProps) {
  const report = generateAdaptiveReport(profile);

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Brain size={14} /> ADAPTIVE TRAINING ENGINE
        </div>
        <h1>
          AI Grandmaster <em>Coach.</em>
        </h1>
        <p className="muted">
          Personalized weakness detection, spaced-repetition scheduling, and daily training
          prescriptions based on your verified performance.
        </p>
      </div>

      {/* Top Diagnostic Summary */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-icon orange"><AlertTriangle size={17} /></div>
          <small>PRIMARY WEAKNESS</small>
          <strong>{report.weakest.label}</strong>
          <p>Rating: {report.weakest.rating} — prioritized today</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><TrendingUp size={17} /></div>
          <small>STRONGEST DIMENSION</small>
          <strong>{report.strongest.label}</strong>
          <p>Rating: {report.strongest.rating}</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><CalendarClock size={17} /></div>
          <small>REVIEWS DUE</small>
          <strong>{report.dueReviews.filter((r) => r.isOverdue).length}</strong>
          <p>Overall rating: {overallRating}</p>
        </div>
      </div>

      {/* Today's Adaptive Plan */}
      <div className="section-heading">
        <div>
          <h2>Today’s Adaptive Training Plan</h2>
          <p>Generated from your lowest skill dimension and spaced-repetition queue.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '26px' }}>
        {report.dailyPlan.map((task, idx) => (
          <div
            key={task.id}
            className="stage-block"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}
          >
            <div>
              <small style={{ color: '#d5b66d', fontWeight: 700 }}>
                SESSION {idx + 1} · {task.durationMinutes} MIN
              </small>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>{task.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{task.reason}</p>
            </div>
            <button
              className="primary"
              onClick={() => onLaunchTask(task.targetPage, task.chapterId)}
            >
              <Play size={14} fill="currentColor" /> Launch
            </button>
          </div>
        ))}
      </div>

      {/* Spaced Repetition Queue */}
      <div className="section-heading">
        <div>
          <h2>Spaced Repetition Queue</h2>
          <p>Chapters scheduled for retention testing or mastery remediation.</p>
        </div>
      </div>

      <div className="stage-block">
        {report.dueReviews.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            No chapters practiced yet. Complete the Stage 1 Chapter 1 mastery exam to activate your
            spaced-repetition schedule.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {report.dueReviews.map((item) => (
              <div
                key={item.chapter.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: '#151f1a',
                  border: item.isOverdue ? '1px solid #d5b66d' : '1px solid #26342d',
                }}
              >
                <div>
                  <b style={{ fontSize: '13px' }}>{item.chapter.title}</b>
                  <p className="muted" style={{ margin: '2px 0 0', fontSize: '11px' }}>
                    {item.dueLabel} · Best accuracy: {item.accuracy}%
                  </p>
                </div>
                <button
                  className="primary"
                  onClick={() => onLaunchTask('Chess Academy', item.chapter.id)}
                >
                  <CheckCircle2 size={14} /> Review
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
