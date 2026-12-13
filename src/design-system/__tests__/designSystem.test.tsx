import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import {
  Badge,
  Button,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SectionHeader,
  SelectField,
  TelemetryRow,
  TextArea,
  TextInput,
  TOKENS,
} from '../index';
import { DesignSystemPanel } from '../DesignSystemPanel';

describe('Obsidian Telemetry Design System', () => {
  it('exposes Obsidian Telemetry tokens aligned with DESIGN.md', () => {
    expect(TOKENS.name).toBe('Obsidian Telemetry');
    expect(TOKENS.colors.canvas).toBe('#0B0E14');
    expect(TOKENS.colors.primary).toBe('#22E5FF');
    expect(TOKENS.colors.surfaceContainerHigh).toBe('#272A31');
    expect(TOKENS.colors.outlineVariant).toBe('#3B494C');
    expect(TOKENS.fonts.display).toBe('Plus Jakarta Sans');
    expect(TOKENS.fonts.mono).toBe('JetBrains Mono');
    expect(TOKENS.breakpoints.maxContainerWidth).toBe(1280);
  });

  it('renders Container, GlassCard, IconContainer, Badge, Button, and TelemetryRow cleanly', () => {
    render(
      <Container size="default">
        <GlassCard interactive selected padding="md" data-testid="card">
          <IconContainer size="md" tone="cyan">
            <span>IC</span>
          </IconContainer>
          <IconContainer size="sm" tone="violet">
            <span>IV</span>
          </IconContainer>
          <Badge tone="cyan">Cyan Badge</Badge>
          <Badge tone="violet">Violet Badge</Badge>
          <Badge tone="neutral">Neutral Badge</Badge>
          <Button variant="primary" size="lg">
            Primary CTA
          </Button>
          <Button variant="secondary" size="sm" fullWidth>
            Secondary CTA
          </Button>
          <Button variant="ghost">Ghost CTA</Button>
          <TelemetryRow label="Latency" value="12ms" accent />
          <TelemetryRow label="Kernel" value="B-Rep" />
        </GlassCard>
      </Container>,
    );

    expect(screen.getByTestId('card').className).toContain('glass-card-hover');
    expect(screen.getByTestId('card').className).toContain('ring-1');
    expect(screen.getAllByTestId('ds-icon-container')).toHaveLength(2);
    expect(screen.getByText('Cyan Badge')).toBeInTheDocument();
    expect(screen.getByText('Primary CTA')).toBeInTheDocument();
    expect(screen.getByText('12ms')).toBeInTheDocument();
  });

  it('renders TextInput, TextArea, SelectField, and SectionHeader', () => {
    render(
      <div>
        <SectionHeader
          eyebrow="Spec"
          title="Heading"
          description="Supporting copy"
          eyebrowTone="violet"
        />
        <TextInput id="t-in" label="Email" placeholder="a@b.com" />
        <TextInput id="t-hidden" label="Hidden Label" hideLabel />
        <TextArea id="t-area" label="Notes" />
        <SelectField id="t-sel" label="Choice">
          <option value="a">Alpha</option>
        </SelectField>
      </div>,
    );

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Hidden Label')).toBeInTheDocument();
    expect(screen.getByLabelText('Notes')).toBeInTheDocument();
    expect(screen.getByLabelText('Choice')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Heading' })).toBeInTheDocument();
  });

  it('triggers RevealOnScroll via IntersectionObserver with stagger delay', () => {
    let callback: IntersectionObserverCallback | null = null;
    const disconnect = vi.fn();
    const observe = vi.fn();

    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = '';
      readonly thresholds = [0.12];
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      disconnect = disconnect;
      observe = observe;
      takeRecords = () => [];
      unobserve = () => {};
    }

    const originalIO = globalThis.IntersectionObserver;
    globalThis.IntersectionObserver = MockIntersectionObserver;

    try {
      const { container } = render(
        <RevealOnScroll delay={150}>
          <span>Animated Block</span>
        </RevealOnScroll>,
      );

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('reveal-on-scroll');
      expect(wrapper.className).not.toContain('is-visible');
      expect(wrapper.style.transitionDelay).toBe('150ms');
      expect(observe).toHaveBeenCalledTimes(1);

      act(() => {
        callback?.(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        );
      });

      expect(wrapper.className).toContain('is-visible');
      expect(disconnect).toHaveBeenCalled();
    } finally {
      globalThis.IntersectionObserver = originalIO;
    }
  });

  it('renders RevealOnScroll immediately when prefers-reduced-motion is enabled', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
    const originalIO = globalThis.IntersectionObserver;
    globalThis.IntersectionObserver = vi.fn() as unknown as typeof IntersectionObserver;

    try {
      const { container } = render(
        <RevealOnScroll>
          <span>Instant Block</span>
        </RevealOnScroll>,
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('is-visible');
    } finally {
      window.matchMedia = originalMatchMedia;
      globalThis.IntersectionObserver = originalIO;
    }
  });

  it('renders DesignSystemPanel showcase with color swatches, icons, and telemetry', () => {
    render(
      <MemoryRouter>
        <DesignSystemPanel />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('design-system-panel')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /obsidian telemetry — design system panel/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('#22E5FF')).toBeInTheDocument();
    expect(screen.getByText('Plus Jakarta Sans')).toBeInTheDocument();
  });
});
