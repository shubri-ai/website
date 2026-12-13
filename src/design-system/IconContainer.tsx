import { memo, type ReactNode } from 'react';

export interface IconContainerProps {
  children: ReactNode;
  size?: 'sm' | 'md';
  tone?: 'cyan' | 'violet';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<IconContainerProps['size']>, string> = {
  sm: 'h-10 w-10 rounded-xl',
  md: 'h-12 w-12 rounded-xl',
};

const TONE_CLASSES: Record<NonNullable<IconContainerProps['tone']>, string> = {
  cyan: 'text-[#22E5FF]',
  violet: 'text-[#A855F7]',
};

/**
 * Dedicated Icon Container per DESIGN.md:
 * 40x40 (sm) or 48x48 (md), rounded-xl, surface-container-high (#272A31) fill,
 * 1px solid outline-variant (#3B494C) border, cyan or violet accent stroke.
 */
export const IconContainer = memo(function IconContainer({
  children,
  size = 'md',
  tone = 'cyan',
  className = '',
}: IconContainerProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[#3B494C] bg-[#272A31]/80 ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} ${className}`.trim()}
      data-testid="ds-icon-container"
    >
      {children}
    </span>
  );
});

IconContainer.displayName = 'IconContainer';
