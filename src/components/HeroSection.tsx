import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import {
  Badge,
  Button,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  TelemetryRow,
} from '../design-system';
import { ShubriLogo } from './ShubriLogo';

export const HeroSection = observer(function HeroSection() {
  const { navigationStore } = useStores();

  const handleExploreChisel = useCallback(() => {
    navigationStore.navigateToSection('chisel3d');
  }, [navigationStore]);

  const handleExploreCapabilities = useCallback(() => {
    navigationStore.navigateToSection('expertise');
  }, [navigationStore]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22E5FF]/15 via-[#6366F1]/15 to-[#A855F7]/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealOnScroll className="lg:col-span-7">
            <Badge tone="cyan">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Universal Intelligence
            </Badge>

            <h1 className="type-display-lg mt-6 text-white">
              Focused AI software &amp;{' '}
              <span className="text-shubri-gradient">tailored language models.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              ShubriAI is an independent engineering startup building practical AI-driven
              applications and custom Small &amp; Large Language Models (SLMs &amp; LLMs) shaped
              around real domain needs. We combine deep craft across AI systems, native mobile
              engineering, and modern frontend architecture—shipping tools that respect both
              precision and user privacy.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button variant="primary" size="lg" onClick={handleExploreChisel}>
                Explore Chisel 3D
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" onClick={handleExploreCapabilities}>
                Our Capabilities
              </Button>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#859396]">
                  Models
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Custom SLMs &amp; LLMs</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#859396]">
                  Flagship App
                </p>
                <p className="mt-1 text-sm font-semibold text-[#22E5FF]">Chisel 3D CAD</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#859396]">
                  Ethos
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Offline &amp; Private</p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={150} className="lg:col-span-5">
            <GlassCard className="relative overflow-hidden sm:p-8">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#A855F7]/20 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#22E5FF]/20 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex flex-col items-center text-center">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090C12] p-3">
                  <img
                    src="/shubri-logo-original.png"
                    alt="ShubriAI Universal Intelligence brand emblem"
                    className="h-48 w-48 rounded-xl object-cover sm:h-56 sm:w-56"
                  />
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#191C22]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#BAC9CC]">
                  <ShubriLogo variant="mark" className="scale-50 -my-3 -mx-2" />
                  <span>Vector Identity · Obsidian Telemetry</span>
                </div>

                <div className="mt-5 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14]/70 p-3.5">
                    <IconContainer size="sm" tone="cyan">
                      <Cpu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </IconContainer>
                    <p className="mt-3 text-xs font-semibold text-white">Tailored AI</p>
                    <p className="mt-1 text-[11px] text-[#94A3B8]">
                      SLM &amp; LLM pipelines tuned to domain constraints
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14]/70 p-3.5">
                    <IconContainer size="sm" tone="violet">
                      <Layers className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </IconContainer>
                    <p className="mt-3 text-xs font-semibold text-white">Chisel 3D</p>
                    <p className="mt-1 text-[11px] text-[#94A3B8]">
                      Offline B-rep CAD for S Pen &amp; touch
                    </p>
                  </div>
                </div>

                <div className="mt-5 w-full border-t border-white/[0.06] pt-2 text-left">
                  <TelemetryRow label="Architecture" value="OFFLINE-FIRST · E2EE" accent />
                  <TelemetryRow label="Target Platforms" value="PLAY STORE · APP STORE" />
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
});
