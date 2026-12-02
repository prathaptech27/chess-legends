import { useEffect, useState } from 'react';
import { Cloud, LogIn, LogOut, UserPlus, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { getArenaSupabase } from '../services/backend/matchmakingService';
import { syncProfileToCloud } from '../services/backend/mistakeDnaService';
import type { PlayerProfile } from '../types/chess';

interface CloudSyncModalProps {
  profile: PlayerProfile;
  overallRating: number;
  onClose: () => void;
}

export default function CloudSyncModal({
  profile,
  overallRating,
  onClose,
}: CloudSyncModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const sb = getArenaSupabase();
    if (!sb) {
      setStatus('Supabase environment variables are not configured.');
      return;
    }
    sb.auth.getUser().then(({ data }) => {
      if (data.user?.email) {
        setUserEmail(data.user.email);
      }
    });
  }, []);

  const handleAuth = async (mode: 'signin' | 'signup') => {
    const sb = getArenaSupabase();
    if (!sb) {
      setStatus('Supabase is not configured.');
      return;
    }
    if (!email.trim() || password.length < 6) {
      setStatus('Enter a valid email and a password of at least 6 characters.');
      return;
    }

    setBusy(true);
    setStatus('');
    try {
      const res =
        mode === 'signin'
          ? await sb.auth.signInWithPassword({ email: email.trim(), password })
          : await sb.auth.signUp({ email: email.trim(), password });

      if (res.error) {
        setStatus(res.error.message);
      } else if (res.data.user) {
        setUserEmail(res.data.user.email ?? email.trim());
        const synced = await syncProfileToCloud(profile, overallRating);
        setStatus(
          synced
            ? 'Signed in and synced your 7-dimension profile to Supabase.'
            : 'Account created! Check your email if confirmation is enabled.'
        );
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleManualSync = async () => {
    setBusy(true);
    const ok = await syncProfileToCloud(profile, overallRating);
    setBusy(false);
    setStatus(
      ok
        ? 'Cloud profile synced successfully.'
        : 'Sync failed—ensure you are signed in and Supabase tables are active.'
    );
  };

  const handleSignOut = async () => {
    const sb = getArenaSupabase();
    if (!sb) return;
    await sb.auth.signOut();
    setUserEmail(null);
    setStatus('Signed out. Local progress remains saved on this device.');
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="modal-kicker">
          <Cloud size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          SUPABASE CLOUD SYNC
        </div>
        <h2 style={{ margin: '0 0 8px' }}>
          {userEmail ? 'Cloud Profile Connected' : 'Sign In to Sync Progress'}
        </h2>
        <p className="muted" style={{ marginBottom: '16px' }}>
          Sync your {overallRating} rating, chapter mastery, Mistake DNA Vault, and Swiss Tournament history across phone and laptop.
        </p>

        {userEmail ? (
          <div>
            <div className="challenge-box">
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#81b64c' }}>
                <CheckCircle2 size={15} /> Signed in as {userEmail}
              </b>
              <p>
                Rating: <b>{overallRating}</b> · XP: <b>{profile.xp}</b> · Streak:{' '}
                <b>{profile.streak}d</b>
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <button className="primary full" disabled={busy} onClick={handleManualSync}>
                <RefreshCw size={15} /> {busy ? 'Syncing...' : 'Sync Now'}
              </button>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 14px', gap: '6px', display: 'inline-flex', color: '#e5534b' }}
                onClick={handleSignOut}
              >
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #3d3a36',
                background: '#262421',
                color: '#fff',
                fontSize: '13px',
              }}
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #3d3a36',
                background: '#262421',
                color: '#fff',
                fontSize: '13px',
              }}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
              <button
                className="primary full"
                disabled={busy}
                onClick={() => handleAuth('signin')}
              >
                <LogIn size={15} /> Sign In
              </button>
              <button
                className="icon-btn"
                disabled={busy}
                style={{
                  width: '100%',
                  height: '42px',
                  gap: '6px',
                  display: 'inline-flex',
                  color: '#fff',
                }}
                onClick={() => handleAuth('signup')}
              >
                <UserPlus size={15} /> Create Account
              </button>
            </div>
          </div>
        )}

        {status && <div className="feedback-bar">{status}</div>}
      </div>
    </div>
  );
}
