import type { ScrapbookFlower } from '../data/scrapbook';

interface BotanicalAccentProps {
  variant?: ScrapbookFlower;
  className?: string;
}

/**
 * Delicate inline SVG pressed botanical accents for scrapbook frames & spreads.
 */
export function BotanicalAccent({
  variant = 'rose',
  className = '',
}: BotanicalAccentProps) {
  if (variant === 'lavender') {
    return (
      <svg
        viewBox="0 0 60 60"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M30 52 C29 36, 30 22, 32 8"
          stroke="#B76E79"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <ellipse cx="26" cy="18" rx="4.5" ry="2.2" transform="rotate(-24 26 18)" fill="#D9C4DC" />
        <ellipse cx="35" cy="16" rx="4.5" ry="2.2" transform="rotate(24 35 16)" fill="#EADFF2" />
        <ellipse cx="25" cy="27" rx="5" ry="2.5" transform="rotate(-20 25 27)" fill="#D9C4DC" />
        <ellipse cx="35" cy="25" rx="5" ry="2.5" transform="rotate(22 35 25)" fill="#EADFF2" />
        <ellipse cx="25" cy="36" rx="4.2" ry="2.2" transform="rotate(-18 25 36)" fill="#D9C4DC" />
        <ellipse cx="34" cy="34" rx="4.2" ry="2.2" transform="rotate(18 34 34)" fill="#EADFF2" />
      </svg>
    );
  }

  if (variant === 'cosmos') {
    return (
      <svg
        viewBox="0 0 60 60"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <g transform="translate(30 28)">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-12"
              rx="5.5"
              ry="10"
              transform={`rotate(${angle})`}
              fill="#F7E3E6"
              stroke="#B76E79"
              strokeWidth="0.7"
            />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#E0AD9A" />
        </g>
        <path d="M30 40 C29 46, 26 52, 24 56" stroke="#B76E79" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'leaf') {
    return (
      <svg
        viewBox="0 0 60 60"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M14 50 C20 34, 34 22, 48 10"
          stroke="#B76E79"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path d="M22 36 C16 30, 16 22, 24 22 C26 28, 25 32, 22 36 Z" fill="#F0CDD4" fillOpacity="0.72" />
        <path d="M30 30 C36 32, 42 29, 44 22 C37 22, 33 25, 30 30 Z" fill="#EADFF2" fillOpacity="0.88" />
        <path d="M36 20 C31 14, 32 8, 39 9 C40 14, 39 17, 36 20 Z" fill="#F7E3E6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="30" cy="26" r="14" fill="#F7E3E6" stroke="#B76E79" strokeWidth="0.7" />
      <path
        d="M30 16 C35 19, 36 27, 30 33 C24 27, 25 19, 30 16 Z"
        fill="#F0CDD4"
        stroke="#8C2F4B"
        strokeWidth="0.65"
        strokeOpacity="0.45"
      />
      <circle cx="30" cy="26" r="4" fill="#E0AD9A" />
      <path d="M30 40 C30 46, 32 52, 34 56" stroke="#B76E79" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
