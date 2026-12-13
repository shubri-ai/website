import { memo, type ReactNode } from 'react';
import { Badge, type BadgeTone } from './Badge';

export interface SectionHeaderProps {
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  eyebrowTone?: BadgeTone;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeader = memo(function SectionHeader({
  eyebrow,
  eyebrowIcon,
  eyebrowTone = 'cyan',
  title,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`max-w-2xl ${className}`.trim()}>
      <Badge tone={eyebrowTone}>
        {eyebrowIcon}
        {eyebrow}
      </Badge>
      <h2 className="type-headline-lg mt-4 text-white">{title}</h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">{description}</p>
      )}
    </div>
  );
});

SectionHeader.displayName = 'SectionHeader';
