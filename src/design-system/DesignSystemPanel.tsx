import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cpu, Layers, Palette, ShieldCheck, Sparkles } from 'lucide-react';
import {
  Badge,
  Button,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SectionHeader,
  TelemetryRow,
  TextInput,
  TOKENS,
} from './index';
import { ShubriLogo } from '../components/ShubriLogo';

const COLOR_SWATCHES = [
  { name: 'Obsidian Canvas', token: 'surface-container-lowest', hex: TOKENS.colors.canvas },
  { name: 'Surface', token: 'surface', hex: TOKENS.colors.surface },
  { name: 'Surface High', token: 'surface-container-high', hex: TOKENS.colors.surfaceContainerHigh },
  { name: 'Outline Variant', token: 'outline-variant', hex: TOKENS.colors.outlineVariant },
  { name: 'Neon Cyan', token: 'primary-container', hex: TOKENS.colors.primary },
  { name: 'Electric Indigo', token: 'secondary', hex: TOKENS.colors.secondary },
  { name: 'Vivid Violet', token: 'tertiary', hex: TOKENS.colors.tertiary },
  { name: 'On Surface', token: 'on-surface', hex: TOKENS.colors.onSurface },
];

/**
 * Dev-Only Obsidian Telemetry Design System Panel.
 * Mounted ONLY when import.meta.env.DEV (or isDev) is true — stays off in production.
 */
export const DesignSystemPanel = memo(function DesignSystemPanel() {
  return (
    <main className="py-16 sm:py-20" data-testid="design-system-panel">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#22E5FF] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to ShubriAI
          </Link>
          <Badge tone="violet">
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            Dev Mode Only · Hidden in Production
          </Badge>
        </div>

        <RevealOnScroll className="mt-8">
          <SectionHeader
            eyebrow={TOKENS.name}
            eyebrowIcon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
            title="Obsidian Telemetry — Design System Panel"
            description="Live component & token reference generated from DESIGN.md. Strictly excluded from production builds."
          />
        </RevealOnScroll>

        {/* Color Tokens */}
        <RevealOnScroll delay={75} className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#859396]">
            Color Tokens
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLOR_SWATCHES.map((swatch) => (
              <GlassCard key={swatch.token} padding="sm">
                <div
                  className="h-14 w-full rounded-lg border border-white/10"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-3 text-xs font-semibold text-white">{swatch.name}</p>
                <p className="font-mono text-[11px] text-[#94A3B8]">{swatch.hex}</p>
              </GlassCard>
            ))}
          </div>
        </RevealOnScroll>

        {/* Vector Logo Lockups & Icon Containers */}
        <RevealOnScroll delay={150} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#22E5FF]">
              Vector Brand Lockups
            </p>
            <div className="mt-6 flex flex-col items-start gap-6">
              <ShubriLogo variant="horizontal" showTagline />
              <div className="flex items-center gap-6">
                <ShubriLogo variant="mark" />
                <ShubriLogo variant="stacked" showTagline />
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#22E5FF]">
              Dedicated Icon Containers (40px &amp; 48px)
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <IconContainer size="md" tone="cyan">
                <Cpu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </IconContainer>
              <IconContainer size="md" tone="violet">
                <Layers className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </IconContainer>
              <IconContainer size="sm" tone="cyan">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </IconContainer>
              <IconContainer size="sm" tone="violet">
                <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </IconContainer>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="cyan">JetBrains Mono · Cyan</Badge>
              <Badge tone="violet">JetBrains Mono · Violet</Badge>
              <Badge tone="neutral">Neutral Chip</Badge>
            </div>
          </GlassCard>
        </RevealOnScroll>

        {/* Controls & Telemetry */}
        <RevealOnScroll delay={225} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#22E5FF]">
              Buttons &amp; Inputs
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="mt-5">
              <TextInput
                id="ds-sample-input"
                label="Obsidian Input Preview"
                placeholder="Focus to preview #22E5FF ring"
              />
            </div>
          </GlassCard>

          <GlassCard>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#22E5FF]">
              Responsive Grid &amp; Telemetry Spec
            </p>
            <div className="mt-4">
              <TelemetryRow label="Headline Font" value={TOKENS.fonts.display} accent />
              <TelemetryRow label="Body Font" value={TOKENS.fonts.body} />
              <TelemetryRow label="Label Font" value={TOKENS.fonts.mono} />
              <TelemetryRow
                label="Widescreen Max Width"
                value={`${TOKENS.breakpoints.maxContainerWidth}px (max-w-7xl)`}
              />
              <TelemetryRow label="Reveal Threshold" value={`${TOKENS.reveal.threshold}`} accent />
            </div>
          </GlassCard>
        </RevealOnScroll>
      </Container>
    </main>
  );
});

DesignSystemPanel.displayName = 'DesignSystemPanel';
