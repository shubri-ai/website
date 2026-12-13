import { memo, useId } from 'react';

export interface ShubriLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  showTagline?: boolean;
  className?: string;
}

export const ShubriLogo = memo(function ShubriLogo({
  variant = 'horizontal',
  showTagline = false,
  className = '',
}: ShubriLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradMain = `shubri-main-${uid}`;
  const gradRing = `shubri-ring-${uid}`;
  const gradNode = `shubri-node-${uid}`;
  const glowId = `shubri-glow-${uid}`;

  const markSize =
    variant === 'stacked' ? 'h-20 w-20' : variant === 'mark' ? 'h-12 w-12' : 'h-10 w-10';

  const emblem = (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      className={`${markSize} shrink-0`}
      role="img"
      aria-label="ShubriAI logo mark"
    >
      <defs>
        <linearGradient id={gradMain} x1="36" y1="40" x2="220" y2="216" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22E5FF" />
          <stop offset="48%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id={gradRing} x1="128" y1="24" x2="128" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22E5FF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#6366F1" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id={gradNode} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#22E5FF" stopOpacity="0" />
        </radialGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g opacity="0.34" stroke={`url(#${gradRing})`} strokeWidth="1.4">
        <ellipse cx="128" cy="128" rx="58" ry="96" />
        <ellipse cx="128" cy="128" rx="34" ry="94" />
        <ellipse cx="128" cy="128" rx="12" ry="92" />
        <ellipse cx="128" cy="128" rx="58" ry="22" />
        <ellipse cx="128" cy="94" rx="50" ry="14" />
        <ellipse cx="128" cy="162" rx="50" ry="14" />
      </g>

      <ellipse
        cx="128"
        cy="128"
        rx="60"
        ry="96"
        stroke={`url(#${gradRing})`}
        strokeWidth="4"
        filter={`url(#${glowId})`}
      />

      <path
        d="M128 32 C84 32, 76 74, 102 106 C126 134, 152 146, 168 176 C182 204, 162 224, 128 224"
        stroke={`url(#${gradMain})`}
        strokeWidth="14"
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />
      <path
        d="M52 152 C28 188, 66 210, 98 178 C132 144, 148 104, 182 82 C214 60, 236 106, 208 144 C196 160, 178 164, 166 158"
        stroke={`url(#${gradMain})`}
        strokeWidth="14"
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />

      <path
        d="M128 32 C84 32, 76 74, 102 106 C126 134, 152 146, 168 176 C182 204, 162 224, 128 224"
        stroke="#E0F7FF"
        strokeOpacity="0.7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M52 152 C28 188, 66 210, 98 178 C132 144, 148 104, 182 82 C214 60, 236 106, 208 144 C196 160, 178 164, 166 158"
        stroke="#F5E8FF"
        strokeOpacity="0.65"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <circle cx="132" cy="76" r="14" fill={`url(#${gradNode})`} />
      <circle cx="132" cy="76" r="4.5" fill="#FFFFFF" />
      <circle cx="122" cy="180" r="14" fill={`url(#${gradNode})`} />
      <circle cx="122" cy="180" r="4.5" fill="#FFFFFF" />
    </svg>
  );

  if (variant === 'mark') {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  return (
    <span
      className={`inline-flex ${
        variant === 'stacked' ? 'flex-col items-center gap-3 text-center' : 'items-center gap-2.5'
      } ${className}`}
    >
      {emblem}
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight ${
            variant === 'stacked' ? 'text-3xl' : 'text-xl'
          }`}
        >
          <span className="text-white">Shubri</span>
          <span className="text-shubri-gradient">AI</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-mono font-medium uppercase text-[#94A3B8] ${
              variant === 'stacked' ? 'text-xs tracking-[0.3em]' : 'text-[9px] tracking-[0.22em]'
            }`}
          >
            Universal Intelligence
          </span>
        )}
      </span>
    </span>
  );
});

ShubriLogo.displayName = 'ShubriLogo';
