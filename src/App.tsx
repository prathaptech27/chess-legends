import { useEffect, useMemo, useState } from 'react';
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
  Award,
  Home,
  GraduationCap,
  RefreshCw,
  Cloud,
  Volume2,
  VolumeX,
  Palette,
  FileText,
  Compass,
} from 'lucide-react';
import { ADVANCED_STAGES, ALL_CHAPTERS } from './data/curriculum/stages';
import { usePlayerStore } from './store/usePlayerStore';
import type { ChapterMeta, SkillRatings } from './types/chess';
import type { ChapterContent } from './types/chapterEngine';
import Arena from './components/Arena';
import PgnAnalyzer from './components/PgnAnalyzer';
import MasteryLab from './components/MasteryLab';
import DailyChallengeCard from './components/DailyChallengeCard';
import InstallAppBanner from './components/InstallAppBanner';
import { isSoundEnabled, setSoundEnabled, playChessSound } from './services/soundEffects';
import { applyBoardTheme, cycleBoardTheme, getBoardTheme, type BoardTheme } from './services/boardTheme';
import { resolveGlobalShortcut } from './services/keyboardShortcuts';
import PuzzleWorld from './components/PuzzleWorld';
import PuzzleRush from './components/PuzzleRush';
import CloudSyncModal from './components/CloudSyncModal';
import MasteryCertificateCard from './components/MasteryCertificateCard';
import LegendsLibrary from './features/game-studies/LegendsLibrary';
import AiGrandmasterCoach from './features/training-plan/AiGrandmasterCoach';
import MistakeDnaVault from './features/training-plan/MistakeDnaVault';
import OnlineArena from './features/arena/OnlineArena';
import TournamentHall from './features/tournaments/TournamentHall';
import DiagnosticAssessment from './features/assessment/DiagnosticAssessment';
import ChapterEngine from './features/academy/ChapterEngine';
import { S1_C1_CONTENT } from './data/lessons/s1-c1';
import { S1_C2_CONTENT } from './data/lessons/s1-c2';
import { S1_C3_CONTENT } from './data/lessons/s1-c3';
import { S2_C1_CONTENT } from './data/lessons/s2-c1';
import { S2_C2_CONTENT } from './data/lessons/s2-c2';
import { S3_C1_CONTENT } from './data/lessons/s3-c1';
import { S3_C2_CONTENT } from './data/lessons/s3-c2';
import { S4_C1_CONTENT } from './data/lessons/s4-c1';
import { S4_C2_CONTENT } from './data/lessons/s4-c2';
import { S5_C1_CONTENT } from './data/lessons/s5-c1';
import { S5_C2_CONTENT } from './data/lessons/s5-c2';
import { S6_C1_CONTENT } from './data/lessons/s6-c1';
import { S6_C2_CONTENT } from './data/lessons/s6-c2';
import { S7_C1_CONTENT } from './data/lessons/s7-c1';
import { S7_C2_CONTENT } from './data/lessons/s7-c2';
import { S8_C1_CONTENT } from './data/lessons/s8-c1';
import { S8_C2_CONTENT } from './data/lessons/s8-c2';

type Page =
  | 'Dashboard'
  | 'Chess Academy'
  | 'Play vs Computer'
  | 'Puzzle World'
  | 'Puzzle Rush'
  | 'Mastery Lab'
  | 'Mistake DNA'
  | 'Online Arena'
  | 'Tournaments'
  | 'AI Grandmaster'
  | 'PGN Analyzer'
  | 'Legends Library'
  | 'Skill Profile';

const CHAPTER_CONTENT_MAP: Record<string, ChapterContent> = {
  's1-c1': S1_C1_CONTENT,
  's1-c2': S1_C2_CONTENT,
  's1-c3': S1_C3_CONTENT,
  's2-c1': S2_C1_CONTENT,
  's2-c2': S2_C2_CONTENT,
  's3-c1': S3_C1_CONTENT,
  's3-c2': S3_C2_CONTENT,
  's4-c1': S4_C1_CONTENT,
  's4-c2': S4_C2_CONTENT,
  's5-c1': S5_C1_CONTENT,
  's5-c2': S5_C2_CONTENT,
  's6-c1': S6_C1_CONTENT,
  's6-c2': S6_C2_CONTENT,
  's7-c1': S7_C1_CONTENT,
  's7-c2': S7_C2_CONTENT,
  's8-c1': S8_C1_CONTENT,
  's8-c2': S8_C2_CONTENT,
};

function mapCategoryToRatingKey(category: ChapterMeta['skillCategory']): keyof SkillRatings {
  switch (category) {
    case 'calculation':
      return 'calculation';
    case 'positional':
    case 'middlegame':
      return 'positional';
    case 'openings':
    case 'preparation':
      return 'opening';
    case 'endgame':
      return 'endgame';
    case 'practical':
    case 'tournament':
      return 'practical';
    default:
      return 'tactical';
  }
}

const navItems: { name: Page; icon: React.ComponentType<{ size?: number }> }[] = [
  { name: 'Dashboard', icon: Home },
  { name: 'Chess Academy', icon: GraduationCap },
  { name: 'Puzzle World', icon: Puzzle },
  { name: 'Puzzle Rush', icon: Zap },
  { name: 'Mastery Lab', icon: Compass },
  { name: 'Mistake DNA', icon: RefreshCw },
  { name: 'Play vs Computer', icon: Cpu },
  { name: 'Online Arena', icon: Swords },
  { name: 'Tournaments', icon: Award },
  { name: 'AI Grandmaster', icon: Brain },
  { name: 'PGN Analyzer', icon: FileText },
  { name: 'Legends Library', icon: Library },
  { name: 'Skill Profile', icon: Trophy },
];

export default function App() {
  const [page, setPage] = useState<Page>('Dashboard');
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [selected, setSelected] = useState<ChapterMeta | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [boardTheme, setBoardTheme] = useState<BoardTheme>(() => getBoardTheme());

  useEffect(() => {
    applyBoardTheme(boardTheme.id);
  }, [boardTheme.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const action = resolveGlobalShortcut(e);
      if (action === "mute") {
        setSoundOn((prev) => {
          const next = !prev;
          setSoundEnabled(next);
          if (next) playChessSound("move");
          return next;
        });
      } else if (action === "theme") {
        setBoardTheme(cycleBoardTheme());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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

        <div className="profile" onClick={() => navigate('Skill Profile')}>
          <div className="avatar">P</div>
          <div>
            <b>Rating: {overallRating}</b>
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
            <Sparkles size={18} color="#81b64c" />
            <b>Cloud Sync</b>
            <p>Back up your ratings, Mistake DNA & Swiss records to Supabase.</p>
            <button onClick={() => setCloudModalOpen(true)}>
              Sync Account <ChevronRight size={14} />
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
            Chess Legends <ChevronRight size={14} /> <b>{page}</b>
          </div>
          <div className="top-actions">
            <div className="streak">
              <Flame size={16} />
              <b>{profile.streak}</b>
              <span>streak</span>
            </div>
            <button
              className="icon-btn"
              aria-label={`Board Theme: ${boardTheme.label}`}
              title={`Board Theme: ${boardTheme.label} (Click to switch)`}
              onClick={() => setBoardTheme(cycleBoardTheme())}
            >
              <Palette size={17} />
            </button>
            <button
              className="icon-btn"
              aria-label={soundOn ? "Mute Sound" : "Enable Sound"}
              title={soundOn ? "Sound On" : "Sound Muted"}
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                setSoundEnabled(next);
                if (next) playChessSound("move");
              }}
            >
              {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
            <button
              className="icon-btn"
              aria-label="Cloud Sync"
              title="Cloud Account Sync"
              onClick={() => setCloudModalOpen(true)}
            >
              <Cloud size={17} />
            </button>
            <button
              className="icon-btn"
              aria-label="Notifications"
              onClick={() => navigate('AI Grandmaster')}
            >
              <Bell size={17} />
            </button>
            <div
              className="avatar small"
              onClick={() => navigate('Skill Profile')}
              style={{ cursor: 'pointer' }}
            >
              P
            </div>
          </div>
        </header>

        {page === 'Dashboard' && (
          <div className="content">
            <InstallAppBanner />
            <div className="coach-banner">
              <div className="coach-avatar">♚</div>
              <div className="coach-bubble">
                Ready to train? Master candidate moves, drill your Mistake DNA, and test your skills against Stockfish or live opponents.
              </div>
            </div>

            <div className="quick-grid">
              <button className="quick-tile" onClick={() => navigate('Mistake DNA')}>
                <div className="tile-icon" style={{ background: 'rgba(129, 182, 76, 0.16)', color: '#81b64c' }}>
                  <RefreshCw size={22} />
                </div>
                <b>Mistake DNA</b>
                <small>Drill your blunders</small>
              </button>

              <button className="quick-tile" onClick={() => navigate('Play vs Computer')}>
                <div className="tile-icon" style={{ background: 'rgba(245, 176, 65, 0.16)', color: '#f5b041' }}>
                  <Cpu size={22} />
                </div>
                <b>Play Stockfish</b>
                <small>Engine sparring</small>
              </button>

              <button className="quick-tile" onClick={() => navigate('Tournaments')}>
                <div className="tile-icon" style={{ background: 'rgba(59, 130, 246, 0.16)', color: '#60a5fa' }}>
                  <Award size={22} />
                </div>
                <b>Swiss Hall</b>
                <small>Timed rounds</small>
              </button>

              <button className="quick-tile" onClick={() => navigate('AI Grandmaster')}>
                <div className="tile-icon" style={{ background: 'rgba(250, 140, 22, 0.16)', color: '#fa8c16' }}>
                  <Brain size={22} />
                </div>
                <b>AI Coach</b>
                <small>Weakness plan</small>
              </button>
            </div>

            <DailyChallengeCard />

            <div className="section-heading">
              <div>
                <h2>Recommended Training</h2>
                <p>Your next verified chapter on the path to mastery.</p>
              </div>
              <button className="text-button" onClick={() => navigate('Chess Academy')}>
                View All <ChevronRight size={16} />
              </button>
            </div>

            <div className="continue-card" style={{ marginBottom: '24px' }}>
              <div className="continue-icon">♟</div>
              <div className="continue-info">
                <small>TARGET RATING {nextReadyChapter.targetRating}</small>
                <h3>{nextReadyChapter.title}</h3>
                <p>{nextReadyChapter.objectives[0]}</p>
                <button className="primary" onClick={() => setSelected(nextReadyChapter)}>
                  <Play size={16} fill="currentColor" /> Next Lesson
                </button>
              </div>
              <div className="continue-art">♔</div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Your Ratings</h2>
                <p>7-dimension performance overview.</p>
              </div>
              <button className="text-button" onClick={() => navigate('Skill Profile')}>
                Full Profile <ChevronRight size={16} />
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon green"><Target size={17} /></div>
                <small>OVERALL</small>
                <strong>{overallRating}</strong>
                <p>7-dimension composite</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon blue"><BookOpen size={17} /></div>
                <small>MASTERED</small>
                <strong>
                  {masteredCount}/{ALL_CHAPTERS.length}
                </strong>
                <p>85%+ exam accuracy</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon gold"><Zap size={17} /></div>
                <small>TOTAL XP</small>
                <strong>{profile.xp.toLocaleString()}</strong>
                <p>Training points</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange"><Flame size={17} /></div>
                <small>STREAK</small>
                <strong>{profile.streak} day</strong>
                <p>Daily habit</p>
              </div>
            </div>
          </div>
        )}

        {page === 'Chess Academy' && (
          <div className="content">
            <div className="coach-banner">
              <div className="coach-avatar">🎓</div>
              <div className="coach-bubble">
                Complete each 6-phase chapter with 85%+ exam accuracy to raise your skill ratings and unlock higher stages.
              </div>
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
        {page === 'Puzzle Rush' && <PuzzleRush />}
        {page === 'Mastery Lab' && <MasteryLab />}
        {page === 'Mistake DNA' && <MistakeDnaVault />}
        {page === 'PGN Analyzer' && <PgnAnalyzer />}
        {page === 'Legends Library' && <LegendsLibrary />}
        {page === 'Online Arena' && <OnlineArena playerRating={overallRating} />}
        {page === 'Tournaments' && <TournamentHall playerRating={overallRating} />}

        {page === 'AI Grandmaster' && (
          <AiGrandmasterCoach
            profile={profile}
            overallRating={overallRating}
            onLaunchTask={(targetPage, chapterId) => {
              navigate(targetPage);
              if (chapterId) {
                const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
                if (ch) setSelected(ch);
              }
            }}
          />
        )}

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
            <MasteryCertificateCard
              profile={profile}
              overallRating={overallRating}
              masteredCount={masteredCount}
              totalChapters={ALL_CHAPTERS.length}
            />
            <div className="stats-grid" style={{ marginTop: '20px' }}>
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
      </main>

      <nav className="mobile-bottom-nav">
        <button
          className={`mobile-tab ${page === 'Dashboard' ? 'active' : ''}`}
          onClick={() => navigate('Dashboard')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>
        <button
          className={`mobile-tab ${page === 'Mistake DNA' ? 'active' : ''}`}
          onClick={() => navigate('Mistake DNA')}
        >
          <RefreshCw size={20} />
          <span>DNA</span>
        </button>
        <button
          className={`mobile-tab ${page === 'Chess Academy' ? 'active' : ''}`}
          onClick={() => navigate('Chess Academy')}
        >
          <GraduationCap size={20} />
          <span>Learn</span>
        </button>
        <button
          className={`mobile-tab ${page === 'Online Arena' ? 'active' : ''}`}
          onClick={() => navigate('Online Arena')}
        >
          <Swords size={20} />
          <span>Arena</span>
        </button>
        <button
          className={`mobile-tab ${drawerOpen ? 'active' : ''}`}
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={20} />
          <span>More</span>
        </button>
      </nav>

      {cloudModalOpen && (
        <CloudSyncModal
          profile={profile}
          overallRating={overallRating}
          onClose={() => setCloudModalOpen(false)}
        />
      )}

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
              mapCategoryToRatingKey(selected.skillCategory)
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
                  • {obj}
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
