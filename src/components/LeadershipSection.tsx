import { memo, useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { Award, ChevronDown, ChevronUp, Globe2, GraduationCap, MapPin } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import {
  LEADERSHIP_STATS,
  type LeadershipMilestone,
  type LeadershipRegion,
} from '../data/siteContent';
import {
  Badge,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SectionHeader,
  TOKENS,
} from '../design-system';

const REGION_FILTERS: Array<{ id: LeadershipRegion; label: string }> = [
  { id: 'all', label: 'All Regions' },
  { id: 'australia', label: 'Australia' },
  { id: 'europe', label: 'Europe' },
  { id: 'india', label: 'India' },
];

interface MilestoneCardProps {
  milestone: LeadershipMilestone;
  isExpanded: boolean;
  index: number;
  onToggle: (id: string) => void;
}

const MilestoneCard = memo(function MilestoneCard({
  milestone,
  isExpanded,
  index,
  onToggle,
}: MilestoneCardProps) {
  const handleToggle = useCallback(() => {
    onToggle(milestone.id);
  }, [milestone.id, onToggle]);

  const delay = TOKENS.reveal.staggerMs[index % TOKENS.reveal.staggerMs.length];

  return (
    <RevealOnScroll delay={delay}>
      <GlassCard
        as="article"
        interactive
        padding="md"
        data-testid={`milestone-${milestone.id}`}
      >
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isExpanded}
          className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="violet">{milestone.orgTag}</Badge>
              <span className="font-mono text-xs text-[#859396]">{milestone.era}</span>
            </div>
            <h3 className="mt-2.5 text-base font-semibold text-white">{milestone.role}</h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#22E5FF]" aria-hidden="true" />
              {milestone.location}
            </p>
          </div>
          <span className="mt-1 rounded-lg border border-[#3B494C] bg-[#272A31]/80 p-1.5 text-[#BAC9CC]">
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </button>

        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{milestone.summary}</p>

        {isExpanded && (
          <ul
            className="mt-4 space-y-2 border-t border-white/[0.06] pt-3 text-xs text-[#E1E2EB]"
            data-testid={`milestone-impact-${milestone.id}`}
          >
            {milestone.impact.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Award
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22E5FF]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </RevealOnScroll>
  );
});

MilestoneCard.displayName = 'MilestoneCard';

export const LeadershipSection = observer(function LeadershipSection() {
  const { profileStore } = useStores();

  const handleToggleMilestone = useCallback(
    (id: string) => {
      profileStore.toggleMilestone(id);
    },
    [profileStore],
  );

  return (
    <section id="leadership" className="scroll-mt-28 border-b border-white/[0.06] py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-5">
            <SectionHeader
              eyebrow="Engineering Pedigree"
              eyebrowIcon={<Globe2 className="h-3.5 w-3.5" aria-hidden="true" />}
              title="Led by seasoned, international builders."
              description="ShubriAI is founded and guided by principal-level engineering leadership with over 13 years of hands-on experience shipping global mobile platforms, developer SDKs, and autonomous AI infrastructure across Sydney, Salzburg, Aachen, and Bengaluru."
            />

            <div className="mt-6 flex flex-wrap gap-2">
              {['Ex-Canva', 'Ex-BILL', 'Ex-Carl Zeiss', 'Ex-LOOP', 'RWTH Aachen MSc'].map(
                (badge) => (
                  <Badge key={badge} tone="neutral">
                    {badge}
                  </Badge>
                ),
              )}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {LEADERSHIP_STATS.map((stat) => (
                <GlassCard key={stat.label} padding="sm" className="last:col-span-2">
                  <p className="text-xl font-bold text-shubri-gradient">{stat.value}</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{stat.label}</p>
                </GlassCard>
              ))}
            </div>

            <GlassCard padding="sm" className="mt-6 text-xs text-[#94A3B8]">
              <div className="flex items-center gap-3">
                <IconContainer size="sm" tone="cyan">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </IconContainer>
                <span className="font-semibold text-white">Research &amp; Academic Foundations</span>
              </div>
              <p className="mt-3 leading-relaxed">
                MSc in Media Informatics from RWTH Aachen University (Germany), with published
                research on gaze-contingent rendering and multi-modal smart-optics interaction,
                alongside a B.E. in Computer Science (Bengaluru).
              </p>
            </GlassCard>
          </RevealOnScroll>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#859396]">
                International Track Record ({profileStore.milestoneCount})
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter experience by region"
              >
                {REGION_FILTERS.map((region) => {
                  const active = profileStore.selectedRegion === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => profileStore.setRegion(region.id)}
                      className={`rounded-full px-3.5 py-1 font-mono text-xs font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#22E5FF] text-[#0B0E14] font-semibold'
                          : 'border border-white/[0.12] bg-white/[0.04] text-[#BAC9CC] hover:border-[#22E5FF]/40 hover:text-white'
                      }`}
                    >
                      {region.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {profileStore.filteredMilestones.map((milestone, index) => (
                <MilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  isExpanded={profileStore.expandedMilestoneId === milestone.id}
                  onToggle={handleToggleMilestone}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
});
