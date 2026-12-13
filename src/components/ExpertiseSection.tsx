import { memo } from 'react';
import { BrainCircuit, CheckCircle2, LayoutGrid, Smartphone } from 'lucide-react';
import { EXPERTISE_AREAS, type ExpertiseArea } from '../data/siteContent';
import {
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SectionHeader,
  TOKENS,
} from '../design-system';

const ICONS = [BrainCircuit, Smartphone, LayoutGrid];

interface ExpertiseCardProps {
  area: ExpertiseArea;
  index: number;
}

const ExpertiseCard = memo(function ExpertiseCard({ area, index }: ExpertiseCardProps) {
  const Icon = ICONS[index % ICONS.length];
  const tone = index === 1 ? 'violet' : 'cyan';
  const delay = TOKENS.reveal.staggerMs[index % TOKENS.reveal.staggerMs.length];

  return (
    <RevealOnScroll delay={delay} className="h-full">
      <GlassCard as="article" interactive className="flex h-full flex-col">
        <IconContainer size="md" tone={tone}>
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </IconContainer>

        <h3 className="mt-5 text-lg font-semibold text-white">{area.title}</h3>
        <p className="mt-1 font-mono text-xs font-medium text-[#22E5FF]/90">{area.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{area.description}</p>

        <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-[#BAC9CC]">
          {area.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22E5FF]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </RevealOnScroll>
  );
});

ExpertiseCard.displayName = 'ExpertiseCard';

export const ExpertiseSection = memo(function ExpertiseSection() {
  return (
    <section id="expertise" className="scroll-mt-28 border-b border-white/[0.06] py-16 sm:py-24">
      <Container>
        <RevealOnScroll>
          <SectionHeader
            eyebrow="What We Do"
            title="Quiet craft across AI, mobile, and frontend engineering."
            description="We prefer measured engineering over hype—combining practical language-model research with years of shipping reliable mobile and web software."
          />
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_AREAS.map((area, index) => (
            <ExpertiseCard key={area.id} area={area} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
});

ExpertiseSection.displayName = 'ExpertiseSection';
