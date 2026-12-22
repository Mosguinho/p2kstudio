import React from 'react';

interface P2kLogoProps {
  size?: number;
  className?: string;
}

/**
 * Faithful vector recreation of the authentic @p2kstudio circular avatar logo:
 * - Warm amber-coral -> rose-magenta -> studio-violet gradient border ring
 * - Pure white inner disc
 * - Heavy bold italic "p2k" with slanted descending "p" stem locking beside upright "Studio"
 */
export const P2kBadgeMark: React.FC<P2kLogoProps> = ({ size = 44, className = '' }) => {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `p2kRing-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59342" />
          <stop offset="52%" stopColor="#E84A7F" />
          <stop offset="100%" stopColor="#8F26C8" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${gradId})`} />
      <circle cx="60" cy="60" r="52.5" fill="#FFFFFF" />
      <g transform="translate(0, 1)">
        {/* Italic bold p2k with long descender on p */}
        <text
          x="59"
          y="63"
          textAnchor="middle"
          fill="#09060E"
          fontFamily="'Plus Jakarta Sans', 'Syne', Arial, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="41"
          letterSpacing="-2.2"
        >
          p2k
        </text>
        {/* Upright Studio tucked under 2k */}
        <text
          x="67"
          y="85"
          textAnchor="middle"
          fill="#09060E"
          fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
          fontWeight="500"
          fontSize="21.5"
          letterSpacing="-0.5"
        >
          Studio
        </text>
      </g>
    </svg>
  );
};

interface WordmarkProps {
  theme?: 'dark' | 'light';
  showSubtitle?: boolean;
  subtitle?: string;
}

export const P2kWordmark: React.FC<WordmarkProps> = ({
  theme = 'dark',
  showSubtitle = true,
  subtitle = 'STORY & VIDEO MAKER',
}) => {
  const mainInk = theme === 'dark' ? 'text-[#FAF8FC]' : 'text-[#120B1E]';
  const subInk = theme === 'dark' ? 'text-[#C4BCD2]' : 'text-[#4E465E]';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <P2kBadgeMark size={40} className="shrink-0 drop-shadow-[0_4px_14px_rgba(240,77,130,0.28)]" />
      <span className="flex flex-col leading-none text-left">
        <span className={`text-[19px] sm:text-[21px] tracking-tight ${mainInk}`}>
          <strong className="font-extrabold italic tracking-[-0.04em]">p2k</strong>
          <span className="font-medium tracking-[-0.01em]">Studio</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.2em] ${subInk}`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
};

interface ArcUnderlineProps {
  className?: string;
  variant?: 'gradient' | 'light' | 'dark';
}

export const BrandArcUnderline: React.FC<ArcUnderlineProps> = ({
  className = 'w-36 sm:w-48 h-3',
  variant = 'gradient',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `arcGrad-${uid}`;

  return (
    <svg
      viewBox="0 0 220 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59342" />
          <stop offset="50%" stopColor="#F04D82" />
          <stop offset="100%" stopColor="#8F26C8" />
        </linearGradient>
      </defs>
      <path
        d="M4 12.5C64 3.5 156 2.5 216 11.5"
        stroke={
          variant === 'gradient'
            ? `url(#${gradId})`
            : variant === 'light'
              ? 'rgba(250,248,252,0.55)'
              : 'rgba(18,11,30,0.35)'
        }
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};
