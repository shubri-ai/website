import { memo, type ReactNode } from 'react';

export interface ContainerProps {
  children: ReactNode;
  size?: 'default' | 'narrow' | 'legal';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  default: 'max-w-7xl',
  legal: 'max-w-5xl',
  narrow: 'max-w-4xl',
};

export const Container = memo(function Container({
  children,
  size = 'default',
  className = '',
}: ContainerProps) {
  return (
    <div className={`mx-auto w-full ${SIZE_CLASSES[size]} px-6 ${className}`.trim()}>
      {children}
    </div>
  );
});

Container.displayName = 'Container';
