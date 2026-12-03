import type { Color, PieceSymbol } from 'chess.js';

interface ChessPieceSvgProps {
  color: Color;
  type: PieceSymbol;
}

export default function ChessPieceSvg({ color, type }: ChessPieceSvgProps) {
  const isWhite = color === 'w';
  const fill = isWhite ? '#ffffff' : '#4b4847';
  const stroke = isWhite ? '#2b2927' : '#1e1c1a';
  const accent = isWhite ? '#d8d8d8' : '#6c6865';

  return (
    <svg
      viewBox="0 0 45 45"
      style={{
        width: '86%',
        height: '86%',
        display: 'block',
        filter: 'drop-shadow(0 1.5px 1.2px rgba(0, 0, 0, 0.28))',
        pointerEvents: 'none',
      }}
      aria-label={`${isWhite ? 'White' : 'Black'} ${type}`}
    >
      {type === 'p' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.5 9.5c-2.6 0-4.7 2.1-4.7 4.7 0 1.5.7 2.9 1.8 3.7-2.4 1.2-4 3.7-4 6.6 0 2 .8 3.8 2.1 5.1-3.1 1.4-5.7 4.4-6.2 8.4h22c-.5-4-3.1-7-6.2-8.4 1.3-1.3 2.1-3.1 2.1-5.1 0-2.9-1.6-5.4-4-6.6 1.1-.8 1.8-2.2 1.8-3.7 0-2.6-2.1-4.7-4.7-4.7z" />
          <path d="M13 38h19" stroke={accent} strokeWidth="1.5" />
        </g>
      )}

      {type === 'r' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 39h23v-4H11v4zM13 35l2-3h15l2 3H13zM15 32V18h15v14H15zM15 18l-3-3h21l-3 3H15zM12 15V9h5v3h3.5V9h4v3H28V9h5v6H12z" />
          <path d="M16 32h13" stroke={accent} strokeWidth="1.4" />
        </g>
      )}

      {type === 'n' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 39h22v-3.5c0-2-2.2-3.5-4.5-3.5 1.8-4.5 2.5-10.5.5-16-1.8-4.8-6-7-10.5-7l-2.5-3-1.5 3.5c-3.5 1.5-6 5.2-6.5 9.2l3.8 1.8 3.2-2.5c1.5-.8 3.2-.5 4.2.5-3 2.5-6.5 6-7.8 12-.4 1.8-.4 3.5-.4 5v3.5z" />
          <circle cx="17.5" cy="15.5" r="1.2" fill={stroke} stroke="none" />
          <path d="M14 35.5h18" stroke={accent} strokeWidth="1.4" />
        </g>
      )}

      {type === 'b' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="22.5" cy="8.5" r="2.6" />
          <path d="M22.5 11.5c-5.5 3.5-8.5 9-7.5 15.5 1 2.2 3 3.5 4.5 4.5h6c1.5-1 3.5-2.3 4.5-4.5 1-6.5-2-12-7.5-15.5z" />
          <path d="M14 35c3-1.5 14-1.5 17 0l2 4H12l2-4z" />
          <path d="M22.5 17.5v6M19.5 20.5h6" stroke={stroke} strokeWidth="1.8" />
        </g>
      )}

      {type === 'q' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="13" r="2.2" />
          <circle cx="15" cy="9.5" r="2.2" />
          <circle cx="22.5" cy="8" r="2.2" />
          <circle cx="30" cy="9.5" r="2.2" />
          <circle cx="37" cy="13" r="2.2" />
          <path d="M9.5 15.5L13 31h19l3.5-15.5-6.5 7-6.5-12-6.5 12-6.5-7z" />
          <path d="M12 31h21l1.5 4.5H10.5L12 31zM11 39h23v-3.5H11V39z" />
          <path d="M13.5 35.5h18" stroke={accent} strokeWidth="1.4" />
        </g>
      )}

      {type === 'k' && (
        <g fill={fill} stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.5 6v6M19.5 9h6" strokeWidth="2.4" />
          <path d="M22.5 13c-2.5 0-4.5 1.8-4.5 4.5 0 2 1 3.8 2 5h5c1-1.2 2-3 2-5 0-2.7-2-4.5-4.5-4.5z" />
          <path d="M12 31c-2.5-3.5-3.5-9 1-12 3.5-2.2 7.5-.5 9.5 3 2-3.5 6-5.2 9.5-3 4.5 3 3.5 8.5 1 12H12z" />
          <path d="M12 31h21l1 4.5H11L12 31zM11 39h23v-3.5H11V39z" />
          <path d="M13.5 35.5h18" stroke={accent} strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}
