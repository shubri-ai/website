import { memo, type HTMLAttributes, type ReactNode } from 'react';

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: 'div' | 'article' | 'section' | 'aside';
  interactive?: boolean;
  selected?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES: Record<NonNullable<GlassCardProps['padding']>, string> = {
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export const GlassCard = memo(function GlassCard({
  children,
  as = 'div',
  interactive = false,
  selected = false,
  padding = 'lg',
  className = '',
  ...rest
}: GlassCardProps) {
  const Tag = as;
  const classes = [
    'glass-card rounded-2xl',
    PADDING_CLASSES[padding],
    interactive ? 'glass-card-hover' : '',
    selected ? 'border-[#22E5FF]/60 ring-1 ring-[#22E5FF]/35 shadow-[0_0_24px_rgba(34,229,255,0.14)]' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
});

GlassCard.displayName = 'GlassCard';
