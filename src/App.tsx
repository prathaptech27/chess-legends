import { useMemo, useState } from 'react';
import {
  BookOpen,
  Cpu,
  Swords,
  Puzzle,
  Brain,
  Library,
  Trophy,
  Search,
  Bell,
  Flame,
  Star,
  ChevronRight,
  Lock,
  CheckCircle2,
  Play,
  Menu,
  X,
  Target,
  Zap,
  Clock3,
  Sparkles,
} from 'lucide-react';
import { ADVANCED_STAGES, ALL_CHAPTERS } from './data/curriculum/stages';
import { usePlayerStore } from './store/usePlayerStore';
import type { ChapterMeta, SkillCategory, SkillRatings } from './types/chess';
import { S1_C1_CONTENT } from './data/lessons/s1-c1';
import { S1_C2_CONTENT } from './data/lessons/s1-c2';
import type { ChapterContent } from './types/chapterEngine';
import ChapterEngine from './features/academy/ChapterEngine';
import DiagnosticAssessment from './features/assessment/DiagnosticAssessment';
import TournamentHall from './features/tournaments/TournamentHall';
import Arena from './components/Arena';
import PuzzleWorld from './components/PuzzleWorld';
import LegendsLibrary from './features/game-studies/LegendsLibrary';

const CHAPTER_CONTENT_MAP: Record<string, ChapterContent> = {
  's1-c1': S1_C1_CONTENT,
  's1-c2': S1_C2_CONTENT,
};

type Page =
  | 'Dashboard'
  | 'Chess Academy'
  | 'Play vs Computer'
  | 'Puzzle World'
  | 'Tournaments'
  | 'Online Arena'
  | 'AI Grandmaster'
  | 'Legends Library'
  | 'Skill Profile';

const navItems: { name: Page; icon: React.ComponentType<{ size?: number }> }[] = [
  { name: 'Dashboard', icon: Star },
  { name: 'Chess Academy', icon: BookOpen },
  { name: 'Puzzle World', icon: Puzzle },
  { name: 'Play vs Computer', icon: Cpu },
  { name: 'Tournaments', icon: Trophy },
  { name: 'Online Arena', icon: Swords },
  { name: 'AI Grandmaster', icon: Brain },
  { name: 'Legends Library', icon: Library },
  { name: 'Skill Profile', icon: Trophy },
];

function categoryToRatingKey(category: SkillCategory): keyof SkillRatings {
  switch (category) {
    case 'tactics':
      return 'tactical';
    case 'calculation':
      return 'calculation';
    case 'openings':
    case 'preparation':
      return 'opening';
    case 'positional':
    case 'middlegame':
    case 'master_games':
      return 'positional';
    case 'endgame':
      return 'endgame';
    default:
      return 'practical';
  }
}

export default function App() {
  const [page, setPage] = useState<Page>('Dashboard');
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [selected, setSelected] = useState<ChapterMeta | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    profile,
    overallRating,
    masteredCount,
    recordChapterResult,
    applyDiagnosticRatings,
  } = usePlayerStore();

  const isUnlocked = (chapter: ChapterMeta) =>
    chapter.prerequisites.every((reqId) => profile.mastery[reqId]?.mastered);

  const nextReadyChapter =
    ALL_CHAPTERS.find((c) => c.status === 'ready' && !profile.mastery[c.id]?.mastered) ??
    ALL_CHAPTERS[1];

  const filteredStages = useMemo(
    () =>
      ADVANCED_STAGES.map((s) => ({
        ...s,
        chapters: s.chapters.filter(
          (c) =>
            (stageFilter === 'all' || String(s.id) === stageFilter) &&
            c.title.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter((s) => s.chapters.length > 0),
    [search, stageFilter]
  );

  const navigate = (target: Page) => {
    setPage(target);
    setDrawerOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${drawerOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">♞</div>
          <div>
            <strong>
              CHESS <span>LEGENDS</span>
            </strong>
            <small>LEARN · CALCULATE · CONQUER</small>
          </div>
        </div>

        <div className="profile">
          <div className="avatar">P</div>
          <div>
            <b>Training Rating: {overallRating}</b>
            <small>{masteredCount} Chapters Mastered</small>
          </div>
          <ChevronRight size={15} />
        </div>

        <div className="nav-label">TRAINING LABORATORY</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? 'active' : ''}`}
              onClick={() => navigate(item.name)}
            >
              <Icon size={18} />
              <span>{item.name}</span>
              {item.name === 'Chess Academy' && <small>{ALL_CHAPTERS.length}</small>}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={18} />
            <b>Chess Legends Lab</b>
            <p>Diagnostic calibration, 6-phase engine, Stockfish 19 & Tournaments.</p>
            <button onClick={() => navigate('Chess Academy')}>
              Open Academy <ChevronRight size={14} />
            </button>
          </div>
          <small className="version">CHESS LEGENDS · V2</small>
        </div>
      </aside>

      {drawerOpen && <div className="scrim" onClick={() => setDrawerOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setDrawerOpen(!drawerOpen)}>
            <Menu size={19} />
          </button>
          <div className="breadcrumb">
            Laboratory <ChevronRight size={14} /> <b>{page}</b>
          </div>
          <div className="top-actions">
            <div className="streak">
              <Flame size={17} />
              <b>{profile.streak}</b>
              <span>day streak</span>
            </div>
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="avatar small">P</div>
          </div>
        </header>

        {page === 'Dashboard' && (
          <div className="content">
            <div className="welcome-row">
              <div>
                <div className="eyebrow">
                  <Sparkles size={14} /> ADVANCED CHESS ACADEMY
                </div>
                <h1>
                  Think deeper.
                  <br />
                  Calculate <em>precisely.</em>
                </h1>
                <p className="muted">
                  Structured training for players progressing from club level toward mastery.
                </p>
              </div>
              <div className="hero-piece">♞</div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue"><Target size={17} /></div>
                <small>TRAINING RATING</small>
                <strong>{overallRating}</strong>
                <p>7-dimension composite</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><Trophy size={17} /></div>
                <small>MASTERED</small>
                <strong>
                  {masteredCount}/{ALL_CHAPTERS.length}
                </strong>
                <p>85%+ accuracy required</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon gold"><Zap size={17} /></div>
                <small>TOTAL XP</small>
                <strong>{profile.xp.toLocaleString()}</strong>
                <p>Supplementary progress</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange"><Flame size={17} /></div>
                <small>STREAK</small>
                <strong>{profile.streak} day</strong>
                <p>Daily calculation habit</p>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Recommended Training</h2>
                <p>Next available chapter in your mastery path.</p>
              </div>
              <button className="text-button" onClick={() => navigate('Chess Academy')}>
                Full curriculum <ChevronRight size={16} />
              </button>
            </div>

            <div className="continue-card">
              <div className="continue-icon">♟</div>
              <div className="continue-info">
                <small>TARGET RATING {nextReadyChapter.targetRating}</small>
                <h3>{nextReadyChapter.title}</h3>
                <p>{nextReadyChapter.objectives[0]}</p>
                <button className="primary" onClick={() => setSelected(nextReadyChapter)}>
                  <Play size={16} fill="currentColor" /> Start Chapter
                </button>
              </div>
              <div className="continue-art">♔</div>
            </div>
          </div>
        )}

        {page === 'Chess Academy' && (
          <div className="content">
            <div className="page-head">
              <div className="eyebrow">
                <BookOpen size={14} /> 12-STAGE MASTER CURRICULUM
              </div>
              <h1>
                Master the <em>64 squares.</em>
              </h1>
              <p className="muted">
                Stages 0–11 assume full knowledge of chess rules. Mastery requires verified accuracy,
                not button clicks.
              </p>
            </div>

            <div className="filter-row">
              <div className="search-box">
                <Search size={17} />
                <input
                  placeholder="Search chapters or themes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
                <option value="all">All stages (0–11)</option>
                {ADVANCED_STAGES.map((s) => (
                  <option value={String(s.id)} key={s.id}>
                    {s.code}: {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="stage-list">
              {filteredStages.map((s) => {
                const masteredInStage = s.chapters.filter(
                  (c) => profile.mastery[c.id]?.mastered
                ).length;
                const pct = Math.round((masteredInStage / s.chapters.length) * 100);
                return (
                  <section className="stage-block" key={s.id}>
                    <div className="stage-head">
                      <div className="stage-badge">{String(s.id).padStart(2, '0')}</div>
                      <div className="stage-title">
                        <small>{s.code}</small>
                        <h2>{s.title}</h2>
                        <p>{s.subtitle}</p>
                      </div>
                      <div className="stage-progress">
                        <div className="progress-track">
                          <div style={{ width: `${pct}%` }} />
                        </div>
                        <small>{pct}% mastered</small>
                      </div>
                    </div>

                    <div className="chapter-grid">
                      {s.chapters.map((c) => {
                        const mastered = Boolean(profile.mastery[c.id]?.mastered);
                        const unlocked = isUnlocked(c);
                        return (
                          <button
                            key={c.id}
                            className={`chapter-card ${!unlocked ? 'locked' : ''} ${
                              mastered ? 'complete' : ''
                            }`}
                            onClick={() => setSelected(c)}
                          >
                            <div className="chapter-top">
                              <span>
                                {c.status === 'ready' ? 'READY' : 'PLANNED'} · {c.targetRating}
                              </span>
                              {mastered ? (
                                <CheckCircle2 size={17} />
                              ) : !unlocked ? (
                                <Lock size={15} />
                              ) : (
                                <ChevronRight size={16} />
                              )}
                            </div>
                            <b>{c.title}</b>
                            <div className="chapter-bottom">
                              <span>
                                <Clock3 size={13} /> {c.estimatedMinutes}m
                              </span>
                              <span>
                                <Zap size={13} /> {c.xpReward} XP
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {page === 'Play vs Computer' && <Arena />}
        {page === 'Puzzle World' && <PuzzleWorld />}
        {page === 'Legends Library' && <LegendsLibrary />}
        {page === 'Tournaments' && <TournamentHall playerRating={overallRating} />}

        {page === 'Skill Profile' && (
          <div className="content">
            <div className="page-head">
              <div className="eyebrow">
                <Trophy size={14} /> 7-DIMENSION SKILL PROFILE
              </div>
              <h1>
                Overall Rating: <em>{overallRating}</em>
              </h1>
              <p className="muted">
                Ratings update from verified chapter exams, calculation labs, and engine-checked
                puzzles.
              </p>
            </div>
            <div className="stats-grid">
              {Object.entries(profile.ratings).map(([key, val]) => (
                <div className="stat-card" key={key}>
                  <small>{key.toUpperCase()} RATING</small>
                  <strong>{val}</strong>
                  <p>Performance-based</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === 'Online Arena' && (
          <div className="content placeholder">
            <div className="eyebrow">PLANNED MILESTONE</div>
            <h1>Online Arena</h1>
            <p className="muted">
              Authoritative real-time multiplayer (server clocks, matchmaking, and move validation)
              is scheduled for Milestone 7. Use &quot;Play vs Computer&quot; for local bot practice.
            </p>
            <button className="primary" onClick={() => navigate('Chess Academy')}>
              Return to Chess Academy <ChevronRight size={16} />
            </button>
          </div>
        )}
      </main>

      {selected && selected.id === 's0-c1' && (
        <DiagnosticAssessment
          onClose={() => setSelected(null)}
          onComplete={(ratings) => applyDiagnosticRatings(ratings, selected.xpReward)}
        />
      )}

      {selected && CHAPTER_CONTENT_MAP[selected.id] && (
        <ChapterEngine
          chapter={selected}
          content={CHAPTER_CONTENT_MAP[selected.id]}
          onClose={() => setSelected(null)}
          onExamComplete={(acc) =>
            recordChapterResult(
              selected.id,
              acc,
              selected.xpReward,
              categoryToRatingKey(selected.skillCategory)
            )
          }
        />
      )}

      {selected && selected.id !== 's0-c1' && !CHAPTER_CONTENT_MAP[selected.id] && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn close" onClick={() => setSelected(null)}>
              <X size={18} />
            </button>
            <div className="modal-kicker">
              STAGE {String(selected.stageId).padStart(2, '0')} · TARGET {selected.targetRating}
            </div>
            <h2>{selected.title}</h2>
            <p className="muted">
              Scheduled chapter. Content will be added only after FEN, solution, and engine
              validation.
            </p>
            <div className="challenge-box">
              <b>Skill Objectives</b>
              {selected.objectives.map((obj, i) => (
                <p key={i} style={{ marginTop: '4px' }}>
                  - {obj}
                </p>
              ))}
            </div>
            <div className="modal-stats">
              <div><Clock3 /><strong>{selected.estimatedMinutes} min</strong></div>
              <div><Target /><strong>85% to master</strong></div>
              <div><Zap /><strong>{selected.xpReward} XP</strong></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
