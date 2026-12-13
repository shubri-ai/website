---
name: 'ShubriAI'
description: 'Visual design tokens, aesthetic guidelines, component index, and full UI navigation maps for ShubriAI and Chisel 3D.'
title: 'ShubriAI'
version: 1.0.0
colors:
  primary: '#22e5ff'
  on-primary: '#000000'
  primary-hover: '#1dc3d9'
  secondary: '#c0c1ff'
  accent: '#22e5ff'
  neutral: '#10131a'
  surface: '#1e293b'
  on-surface: '#f8fafc'
  on-surface-variant: '#94a3b8'
  surface-dim: '#0f172a'
  surface-container: '#334155'
  background: '#0f172a'
  text-primary: '#f8fafc'
  text-secondary: '#94a3b8'
  text-muted: '#64748b'
  border: '#334155'
  outline: '#334155'
  border-subtle: '#1e293b'
  error: '#ef4444'
  success: '#10b981'
typography:
  display-lg:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.2
  display-lg-mobile:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.25
  headline-lg:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  headline-md:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
  headline-sm:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
  title-lg:
    fontFamily: 'Plus Jakarta Sans'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-md:
    fontFamily: 'Inter'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: 'Inter'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: 'Inter'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  fast:
    duration: 150ms
    timingFunction: ease-out
  standard:
    duration: 250ms
    timingFunction: ease-in-out
---

# Design System Specification

## Overview
Design system specification, component index, and full UI navigation maps for **ShubriAI** and its flagship product **Chisel 3D**. Built on a dark-first, high-contrast glassmorphism aesthetic with electric cyan (`#22e5ff`) primary accents and indigo/violet (`#c0c1ff`) secondary highlights.

## Motion & Micro-interaction
- **Fast (`150ms ease-out`)**: Button hover states, focus rings, and toggle switches.
- **Standard (`250ms ease-in-out`)**: Drawer transitions, modal entrances, and tab switches.
- **Smooth Anchor Scrolling**: All pages enable `scroll-smooth` on `<html>` with `scroll-mt-28` on anchored sections so sticky-header navigation never clips section headings.
- **Scroll-Triggered Section Reveals (`.reveal-on-scroll`)**:
  - **Initial State**: `opacity: 0; transform: translateY(18px);`
  - **Visible State (`.is-visible`)**: `opacity: 1; transform: translateY(0);`
  - **Timing**: `0.6s cubic-bezier(0.16, 1, 0.3, 1)` for both `opacity` and `transform`, with staggered `transition-delay` (`75ms`–`225ms`) across multi-card grids.
  - **Observer**: `IntersectionObserver` (`threshold: 0.08`, `rootMargin: '0px 0px -40px 0px'`) triggers `.is-visible` once as each section enters the viewport and unobserves after reveal.
  - **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables transforms and transitions so content renders immediately at `opacity: 1`.

## User Experience (UX) Requirements
- **Mobile-First Hardened Support (`390px`+)**: Every production screen renders cleanly at `390px` mobile, `768px` tablet, and `1280px`+ desktop with zero horizontal overflow, single-column stacking on mobile, and a dedicated mobile navigation drawer (`#mobile-menu-btn`).
- **Grouped Products Navigation**: Group product items (`Chisel 3D`, `Chisel 3D — Privacy`, `Chisel 3D — Terms`) inside a `Products` dropdown menu (`#products-menu-btn` / `#products-menu`, hover + click/keyboard accessible).
- **Accessibility & Contrast**: Maintain WCAG AA (`≥ 4.5:1`) contrast on all CTAs and text, `44×44px` (`w-11 h-11`) minimum touch/icon containers, and `focus-visible:ring-2 focus-visible:ring-[#22E5FF]` keyboard focus rings on all interactive buttons and links.
- **Scroll-Driven Clarity & Pacing**: Hero content is immediately visible on load; subsequent sections animate smoothly into view on scroll, and long-form legal pages use a sticky Table of Contents with active-section scroll tracking.
- **Clean Branding & Support**: Keep hero headers free of raw URL pathway pills, use `© 2026 ShubriAI. All rights reserved.` in footers, and direct company privacy/support inquiries to `support@shubri.ai`.

## Navigation Maps

### 1. Global Site Architecture & Cross-Screen Flow
```text
[ShubriAI Landing Page (Desktop / Mobile)]
  ├── Header Brand / "About" ──────────────► #about (Hero & Company Overview)
  ├── Header / Hero "Our Capabilities" ────► #expertise (AI & 3D Engineering)
  ├── Header "Products" Dropdown / Hero CTA
  │     ├── "Chisel 3D" ───────────────────► #chisel-3d (Flagship Product Card)
  │     ├── "Chisel 3D — Privacy" ─────────► /chisel3d/privacy (Chisel 3D Privacy Policy)
  │     └── "Chisel 3D — Terms" ───────────► /chisel3d/terms (Chisel 3D Terms of Use)
  ├── Header "Leadership" ─────────────────► #leadership (Anonymous Engineering Pedigree)
  ├── Header "Contact" ────────────────────► #contact (Contact & Footer)
  ├── Footer "Chisel 3D Privacy Policy" ───► /chisel3d/privacy
  └── Footer "Privacy Policy" ─────────────► /privacy (ShubriAI Privacy Policy)

[Chisel 3D — Privacy Policy (/chisel3d/privacy)]
  ├── Header Brand / "Back to Home" ───────► / (ShubriAI Landing Page)
  ├── Sticky TOC (01–09) ──────────────────► #who-we-are .. #policy-changes
  └── Footer "Privacy Policy" ─────────────► /privacy (ShubriAI Privacy Policy)

[ShubriAI — Privacy Policy (/privacy)]
  ├── Header Brand / "Back to Home" ───────► / (ShubriAI Landing Page)
  ├── Header "Products" -> "Chisel 3D — Privacy" ► /chisel3d/privacy
  ├── Sticky TOC (01–05) ──────────────────► #section-1 .. #section-5
  ├── Contact CTA / Email Link ────────────► mailto:support@shubri.ai
  └── Footer "Privacy Policy" ─────────────► /privacy
```
