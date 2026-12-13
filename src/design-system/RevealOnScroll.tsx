import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { TOKENS, type StaggerDelay } from './tokens';

export interface RevealOnScrollProps {
  children: ReactNode;
  delay?: StaggerDelay;
  className?: string;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scroll-triggered reveal wrapper per DESIGN.md:
 * Uses IntersectionObserver (0.12 threshold), staggered transition-delay,
 * and immediately renders visible when reduced-motion is enabled or IO is unavailable.
 */
export const RevealOnScroll = memo(function RevealOnScroll({
  children,
  delay = 0,
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(
    () => typeof IntersectionObserver === 'undefined' || prefersReducedMotion(),
  );

  useEffect(() => {
    if (visible || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: TOKENS.reveal.threshold, rootMargin: TOKENS.reveal.rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-on-scroll ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
});

RevealOnScroll.displayName = 'RevealOnScroll';
