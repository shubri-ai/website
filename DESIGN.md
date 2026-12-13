---
name: Obsidian Telemetry
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#bac9cc'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#859396'
  outline-variant: '#3b494c'
  surface-tint: '#00daf4'
  primary: '#c6f5ff'
  on-primary: '#00363e'
  primary-container: '#22e5ff'
  on-primary-container: '#00636f'
  inverse-primary: '#006875'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#f7e8ff'
  on-tertiary: '#490080'
  tertiary-container: '#e4c5ff'
  on-tertiary-container: '#7e23cd'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#9defff'
  primary-fixed-dim: '#00daf4'
  on-primary-fixed: '#001f24'
  on-primary-fixed-variant: '#004f59'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb7ff'
  on-tertiary-fixed: '#2c0051'
  on-tertiary-fixed-variant: '#6900b3'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is built for developers, technical founders, and machine learning teams who value precision, speed, and architectural clarity. The interface evokes the feeling of a high-performance engineering instrument—focused, authoritative, and quietly futuristic.

The design system blends **Glassmorphism** with **Precision Minimalism**. Dark obsidian surfaces, subtle architectural grid backgrounds, and translucent glassmorphic cards create depth without visual clutter. Glowing neon cyan, electric indigo, and vivid violet accents are used sparingly to highlight active states, telemetry, and key actions, maintaining high contrast and an unmistakable technical aesthetic.

## Colors

The palette is anchored in deep obsidian (`#0B0E14`) as the primary canvas, paired with crisp white (`#FFFFFF`) for primary headings and muted slate-gray (`#94A3B8`) for body copy and secondary metadata.

- **Primary (`#22E5FF`):** Neon cyan reserved for primary CTAs, active focus rings, live telemetry indicators, and subtle edge glows.
- **Secondary (`#6366F1`):** Electric indigo used for interactive hover states, secondary accents, and gradient transitions.
- **Tertiary (`#A855F7`):** Vivid violet paired with electric indigo and cyan to form signature multi-stop gradients on featured badges, hero highlights, and active data visualizations.
- **Neutral (`#0B0E14`):** Deep obsidian base. Elevated surfaces use semi-transparent dark layers (`rgba(15, 20, 30, 0.65)`) with `rgba(255, 255, 255, 0.08)` hairline borders.

## Typography

The typographic system pairs **Plus Jakarta Sans** for geometric, high-impact headings with **Inter** for clean, legible body copy and **JetBrains Mono** for technical badges, API keys, metrics, and status labels.

## Layout & Spacing

- **Mobile (`< 640px`):** Single-column stacking (`grid-cols-1`) with `1rem` (`16px`) gutters and `1.5rem` (`24px`) outer margins.
- **Tablet (`md`, `>= 768px`):** 8-column grid with `1.5rem` (`24px`) gutters; feature cards reflow into 2-column grids (`md:grid-cols-2`).
- **Desktop (`lg` / `xl`, `>= 1024px`):** 12-column grid with `1.5rem` (`24px`) gutters and `space-xl` (`2.5rem`) section padding; feature grids expand to 3-column layouts (`lg:grid-cols-3`).
- **Widescreen (`2xl+`, `>= 1536px`):** Content is anchored within a `max-w-7xl` (`1280px`) centered container while the obsidian architectural grid extends edge-to-edge.

## Elevation, Motion & Components

- **Glassmorphic Surfaces:** `rgba(15, 20, 30, 0.65)` with `backdrop-filter: blur(16px)` and `1px solid rgba(255, 255, 255, 0.08)` border.
- **Scroll-Triggered Animations:** `.reveal-on-scroll` + `.is-visible` via `IntersectionObserver` (`0.12–0.15` threshold), staggered delays (`75ms`, `150ms`, `225ms`), and `@media (prefers-reduced-motion: reduce)` override.
- **Dedicated Icon Containers:** `40px × 40px` (`w-10 h-10`) or `48px × 48px` (`w-12 h-12`), `rounded-xl`, `#272A31` (`surface-container-high`) background with `1px solid #3B494C` (`outline-variant`) border, neon cyan (`#22E5FF`) or vivid violet (`#A855F7`) strokes.
