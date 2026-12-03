import { useState } from 'react';
import { Award, Check, Copy, Download, Lock, Share2 } from 'lucide-react';
import type { PlayerProfile } from '../types/chess';
import {
  buildShareableProfileText,
  isCapstoneMastered,
} from '../services/certificateUtils';

interface MasteryCertificateCardProps {
  playerName?: string;
  profile: PlayerProfile;
  overallRating: number;
  masteredCount: number;
  totalChapters: number;
}

export default function MasteryCertificateCard({
  playerName = 'Prathap',
  profile,
  overallRating,
  masteredCount,
  totalChapters,
}: MasteryCertificateCardProps) {
  const [copied, setCopied] = useState(false);
  const certified = isCapstoneMastered(profile);

  const handleCopyShare = async () => {
    const text = buildShareableProfileText(
      playerName,
      profile,
      overallRating,
      masteredCount,
      totalChapters
    );
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadCard = (mode: 'profile' | 'certificate') => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#21201d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer border
    ctx.strokeStyle = mode === 'certificate' ? '#f5b041' : '#81b64c';
    ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    // Inner accent border
    ctx.strokeStyle = '#3d3a36';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, canvas.width - 88, canvas.height - 88);

    // Header
    ctx.fillStyle = mode === 'certificate' ? '#f5b041' : '#81b64c';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(
      mode === 'certificate'
        ? 'CHESS LEGENDS ACADEMY · GRANDMASTER CAPSTONE CERTIFICATE'
        : 'CHESS LEGENDS · 7-DIMENSION SKILL PROFILE',
      80,
      115
    );

    // Player Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.fillText(playerName, 80, 200);

    // Subtitle
    ctx.fillStyle = '#bababa';
    ctx.font = '26px Inter, sans-serif';
    ctx.fillText(
      mode === 'certificate'
        ? 'Successfully completed the 12-Stage Curriculum & Stage 11 Grandmaster Capstone Exam'
        : `Overall Rating: ${overallRating}  ·  ${masteredCount}/${totalChapters} Chapters Mastered  ·  ${profile.xp.toLocaleString()} XP`,
      80,
      250
    );

    // Rating boxes
    const entries = Object.entries(profile.ratings);
    entries.forEach(([key, val], idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const x = 80 + col * 265;
      const y = 310 + row * 125;

      ctx.fillStyle = '#302e2b';
      ctx.fillRect(x, y, 240, 100);
      ctx.strokeStyle = '#3d3a36';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 240, 100);

      ctx.fillStyle = '#8b8987';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText(key.toUpperCase(), x + 20, y + 34);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 38px Inter, sans-serif';
      ctx.fillText(String(val), x + 20, y + 80);
    });

    // Footer date
    ctx.fillStyle = '#8b8987';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(
      `Issued ${new Date().toLocaleDateString()} · Chess Legends V2`,
      80,
      610
    );

    const link = document.createElement('a');
    link.download =
      mode === 'certificate'
        ? 'chess-legends-mastery-certificate.png'
        : 'chess-legends-skill-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div style={{ display: 'grid', gap: '18px', marginTop: '20px' }}>
      {/* Shareable Skill Profile Card */}
      <div className="stage-block">
        <div className="eyebrow">
          <Share2 size={14} /> SHAREABLE SKILL CARD
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 6px' }}>{playerName} · {overallRating} Elo</h2>
            <p className="muted">
              {masteredCount}/{totalChapters} chapters mastered · {profile.xp.toLocaleString()} XP · {profile.streak}-day streak
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              className="icon-btn"
              style={{ width: 'auto', padding: '0 14px', gap: '6px', display: 'inline-flex' }}
              onClick={handleCopyShare}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied Summary' : 'Copy Share Text'}
            </button>
            <button className="primary" onClick={() => handleDownloadCard('profile')}>
              <Download size={15} /> Download Skill Card PNG
            </button>
          </div>
        </div>
      </div>

      {/* Stage 11 Grandmaster Mastery Certificate */}
      <div
        className="stage-block"
        style={{
          borderColor: certified ? '#f5b041' : '#3d3a36',
          background: certified
            ? 'linear-gradient(145deg, rgba(245,176,65,0.12), #302e2b)'
            : '#302e2b',
        }}
      >
        <div className="eyebrow" style={{ color: certified ? '#f5b041' : '#8b8987' }}>
          {certified ? <Award size={14} /> : <Lock size={14} />} GRANDMASTER CAPSTONE CERTIFICATE
        </div>
        <h2 style={{ margin: '0 0 8px' }}>
          {certified
            ? 'Certified Chess Legends Graduate'
            : 'Complete Stage 11 Chapter 2 to Unlock'}
        </h2>
        <p className="muted" style={{ marginBottom: '14px' }}>
          {certified
            ? `Awarded to ${playerName} for mastering the Stage 11 Grandmaster Capstone Exam with 85%+ accuracy.`
            : 'Pass the Stage 11 Chapter 2 (Grandmaster Capstone Exam) with 85%+ accuracy to unlock your official downloadable Mastery Certificate.'}
        </p>

        {certified && (
          <button className="primary" onClick={() => handleDownloadCard('certificate')}>
            <Download size={15} /> Download Official Certificate PNG
          </button>
        )}
      </div>
    </div>
  );
}
