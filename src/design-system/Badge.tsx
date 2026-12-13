import { memo, type ReactNode } from 'react';

export type BadgeTone = 'cyan' | 'violet' | 'neutral';

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  cyan: 'border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]',
  violet: 'border-[#A855F7]/30 bg-[#A855F7]/12 text-[#E4C5FF]',
  neutral: 'border-white/12 bg-white/[0.04] text-[#BAC9CC]',
};

export const Badge = memo(function Badge({
  children,
  tone = 'cyan',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
