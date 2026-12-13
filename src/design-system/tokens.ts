/**
 * Obsidian Telemetry Design System Tokens
 * Source of truth: DESIGN.md (Stitch Obsidian Telemetry v1)
 */
export const TOKENS = {
  name: 'Obsidian Telemetry',
  colors: {
    canvas: '#0B0E14',
    surface: '#10131A',
    surfaceLow: '#191C22',
    surfaceContainer: '#1D2026',
    surfaceContainerHigh: '#272A31',
    surfaceContainerHighest: '#32353C',
    onSurface: '#E1E2EB',
    onSurfaceVariant: '#BAC9CC',
    bodyMuted: '#94A3B8',
    outline: '#859396',
    outlineVariant: '#3B494C',
    primary: '#22E5FF',
    primaryLight: '#C6F5FF',
    secondary: '#6366F1',
    tertiary: '#A855F7',
    error: '#FFB4AB',
  },
  fonts: {
    display: 'Plus Jakarta Sans',
    body: 'Inter',
    mono: 'JetBrains Mono',
  },
  radii: {
    sm: '0.25rem',
    default: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2.5rem',
    gutter: '1.5rem',
    margin: '1.5rem',
  },
  breakpoints: {
    mobileMax: 639,
    tablet: 768,
    desktop: 1024,
    widescreen: 1536,
    maxContainerWidth: 1280,
  },
  reveal: {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px',
    staggerMs: [0, 75, 150, 225] as const,
  },
} as const;

export type StaggerDelay = (typeof TOKENS.reveal.staggerMs)[number];
