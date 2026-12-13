import { memo, useCallback, type FormEvent } from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';
import {
  Box,
  Check,
  FileDown,
  FileText,
  Layers,
  Lock,
  PencilRuler,
  Printer,
  Ruler,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import {
  CHISEL_PLANS,
  EXPORT_FORMATS,
  type ChiselCapability,
  type ChiselCategory,
  type ChiselPlan,
} from '../data/siteContent';
import {
  Badge,
  Button,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SectionHeader,
  TextInput,
  TOKENS,
} from '../design-system';

const CATEGORY_TABS: Array<{ id: ChiselCategory; label: string }> = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'sketch', label: 'Sketching' },
  { id: 'modeling', label: 'Solid Modeling' },
  { id: 'print', label: 'Print & Export' },
  { id: 'privacy', label: 'Offline & Privacy' },
];

const CAPABILITY_ICONS = {
  'sketch-constraints': PencilRuler,
  'solid-modeling': Box,
  'measure-inspect': Ruler,
  'print-preview': Printer,
  'multi-export': FileDown,
  'offline-encrypted': Lock,
} as const;

interface CapabilityCardProps {
  item: ChiselCapability;
  index: number;
}

const CapabilityCard = memo(function CapabilityCard({ item, index }: CapabilityCardProps) {
  const Icon =
    CAPABILITY_ICONS[item.id as keyof typeof CAPABILITY_ICONS] ?? Layers;
  const tone = index % 2 === 1 ? 'violet' : 'cyan';
  const delay = TOKENS.reveal.staggerMs[index % TOKENS.reveal.staggerMs.length];

  return (
    <RevealOnScroll delay={delay} className="h-full">
      <GlassCard
        as="article"
        interactive
        padding="md"
        className="flex h-full flex-col"
        data-testid={`capability-${item.id}`}
      >
        <div className="flex items-center justify-between gap-3">
          <IconContainer size="sm" tone={tone}>
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </IconContainer>
          <Badge tone={tone}>{item.badge}</Badge>
        </div>
        <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.description}</p>
      </GlassCard>
    </RevealOnScroll>
  );
});

CapabilityCard.displayName = 'CapabilityCard';

interface PlanCardProps {
  plan: ChiselPlan;
  isSelected: boolean;
  onSelect: (tier: 'free' | 'pro') => void;
}

const PlanCard = memo(function PlanCard({ plan, isSelected, onSelect }: PlanCardProps) {
  const handleClick = useCallback(() => {
    onSelect(plan.id);
  }, [onSelect, plan.id]);

  return (
    <GlassCard
      selected={isSelected}
      interactive
      onClick={handleClick}
      className="flex flex-col cursor-pointer"
      data-testid={`plan-card-${plan.id}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        {plan.highlighted && (
          <Badge tone="violet">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Unlimited
          </Badge>
        )}
      </div>
      <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.04em] text-[#22E5FF]">
        {plan.priceLabel}
      </p>
      <p className="mt-2 text-sm text-[#94A3B8]">{plan.subtitle}</p>
      <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-[#E1E2EB]">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22E5FF]" aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
});

PlanCard.displayName = 'PlanCard';

export const ChiselShowcaseSection = observer(function ChiselShowcaseSection() {
  const { chiselStore } = useStores();

  const handleWaitlistSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      chiselStore.submitWaitlist();
    },
    [chiselStore],
  );

  const handleSelectTier = useCallback(
    (tier: 'free' | 'pro') => {
      chiselStore.setTier(tier);
    },
    [chiselStore],
  );

  return (
    <section id="chisel-3d" className="scroll-mt-28 border-b border-white/[0.06] py-16 sm:py-24">
      <Container>
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <img
                src="/chisel-3d-app-icon.svg"
                alt="Chisel 3D App Icon"
                className="h-16 w-16 shrink-0 rounded-2xl border border-[#3B494C]/50 shadow-xl shadow-black/40 sm:h-20 sm:w-20"
              />
              <SectionHeader
                eyebrow="Flagship Product"
                eyebrowTone="violet"
                eyebrowIcon={<Box className="h-3.5 w-3.5" aria-hidden="true" />}
                title="Chisel 3D — Precise 3D CAD for tablets & phones."
                description="Built for the S Pen and touch. Sketch with constraints and live dimensions, then turn sketches into solid, 3D-printable parts with extrude, revolve, fillet, shell, holes, threads, fasteners and more. Measure your parts, preview the print layer by layer, and export cleanly—completely offline, with no account and no ads."
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#22E5FF]/30 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-[#22E5FF]">
                <Tablet className="h-4 w-4" aria-hidden="true" />
                <span>Releasing on Google Play</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/30 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-[#E4C5FF]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Coming to App Store</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Interactive Capability Filter */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Chisel 3D feature categories"
        >
          {CATEGORY_TABS.map((tab) => {
            const selected = chiselStore.selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => chiselStore.setCategory(tab.id)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition cursor-pointer ${
                  selected
                    ? 'bg-gradient-to-r from-[#22E5FF] to-[#6366F1] text-[#0B0E14] font-semibold'
                    : 'border border-white/[0.12] bg-white/[0.04] text-[#BAC9CC] hover:border-[#22E5FF]/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {chiselStore.filteredCapabilities.map((item, index) => (
            <CapabilityCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Interactive Export Formats Inspector */}
        <RevealOnScroll delay={75}>
          <GlassCard className="mt-10 sm:p-7">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <IconContainer size="md" tone="cyan">
                  <FileDown className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </IconContainer>
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#22E5FF]">
                    Interoperable CAD Exports
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    Inspect all 7 native export formats
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Export formats">
                {EXPORT_FORMATS.map((fmt) => {
                  const isSelected = chiselStore.selectedExportFormat === fmt.code;
                  return (
                    <button
                      key={fmt.code}
                      type="button"
                      onClick={() => chiselStore.setExportFormat(fmt.code)}
                      aria-pressed={isSelected}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#22E5FF] text-[#0B0E14] shadow-sm shadow-[#22E5FF]/30'
                          : 'border border-white/[0.12] bg-white/[0.04] text-[#BAC9CC] hover:border-[#22E5FF]/40 hover:text-white'
                      }`}
                    >
                      .{fmt.code}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="mt-5 rounded-xl border border-white/[0.08] bg-[#0B0E14]/80 p-4 sm:flex sm:items-center sm:justify-between sm:gap-6"
              data-testid="export-format-detail"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  {chiselStore.activeExportSpec.code} — {chiselStore.activeExportSpec.name}
                </p>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {chiselStore.activeExportSpec.detail}
                </p>
              </div>
              <Badge tone="violet" className="mt-3 shrink-0 sm:mt-0">
                {chiselStore.activeExportSpec.bestFor}
              </Badge>
            </div>
          </GlassCard>
        </RevealOnScroll>

        {/* Free vs Pro Pricing + Release Notification */}
        <RevealOnScroll delay={150}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {CHISEL_PLANS.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  isSelected={chiselStore.selectedTier === plan.id}
                  onSelect={handleSelectTier}
                />
              ))}
            </div>

            <GlassCard className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <IconContainer size="sm" tone="cyan">
                    <Lock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </IconContainer>
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#22E5FF]">
                      Release Notification
                    </p>
                    <h3 className="text-lg font-semibold text-white">
                      Get notified on launch day
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm text-[#94A3B8]">
                  Leave your email to hear when Chisel 3D goes live on Google Play and the App
                  Store. No spam—just the release link.
                </p>

                <div className="mt-4 inline-flex rounded-lg border border-white/[0.1] bg-[#0B0E14]/80 p-1">
                  <button
                    type="button"
                    onClick={() => chiselStore.setWaitlistPlatform('android')}
                    className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition cursor-pointer ${
                      chiselStore.waitlistPlatform === 'android'
                        ? 'bg-[#22E5FF] text-[#0B0E14] font-semibold'
                        : 'text-[#BAC9CC] hover:text-white'
                    }`}
                  >
                    Google Play (Android)
                  </button>
                  <button
                    type="button"
                    onClick={() => chiselStore.setWaitlistPlatform('ios')}
                    className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition cursor-pointer ${
                      chiselStore.waitlistPlatform === 'ios'
                        ? 'bg-[#A855F7] text-[#0B0E14] font-semibold'
                        : 'text-[#BAC9CC] hover:text-white'
                    }`}
                  >
                    App Store (iOS)
                  </button>
                </div>

                <form onSubmit={handleWaitlistSubmit} className="mt-4 space-y-3" noValidate>
                  <TextInput
                    id="chisel-waitlist-email"
                    label="Email address for Chisel 3D launch alert"
                    hideLabel
                    type="email"
                    value={chiselStore.waitlistEmail}
                    onChange={(e) => chiselStore.setWaitlistEmail(e.target.value)}
                    placeholder="you@domain.com"
                  />
                  <Button type="submit" variant="primary" fullWidth>
                    Notify Me on Release
                  </Button>
                </form>

                {chiselStore.waitlistStatus === 'error' && chiselStore.waitlistError && (
                  <p role="alert" className="mt-2.5 text-xs text-[#FFB4AB]">
                    {chiselStore.waitlistError}
                  </p>
                )}
                {chiselStore.waitlistStatus === 'submitted' && (
                  <p role="status" className="mt-2.5 text-xs text-emerald-400">
                    You&apos;re on the list! We&apos;ll send a single note when Chisel 3D launches.
                  </p>
                )}
              </div>

              <div
                data-testid="chisel-legal"
                className="mt-6 border-t border-white/[0.06] pt-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#859396]">Legal</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/chisel3d/privacy"
                    className="group flex items-start gap-3 rounded-lg border border-[#22E5FF]/30 bg-[#0B0E14] p-3 transition-colors hover:border-[#22E5FF]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#22E5FF]" aria-hidden="true" />
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-white group-hover:text-[#22E5FF]">
                        Privacy Policy
                      </span>
                      <span className="text-xs text-[#94A3B8]">How Chisel 3D handles your data</span>
                    </span>
                  </Link>
                  <Link
                    to="/chisel3d/terms"
                    className="group flex items-start gap-3 rounded-lg border border-[#A855F7]/35 bg-[#0B0E14] p-3 transition-colors hover:border-[#A855F7]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#E4C5FF]" aria-hidden="true" />
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-white group-hover:text-[#E4C5FF]">
                        Terms of Use
                      </span>
                      <span className="text-xs text-[#94A3B8]">Licence, subscriptions and your rights</span>
                    </span>
                  </Link>
                </div>
                <p className="mt-3 text-xs text-[#94A3B8]">
                  Questions:{' '}
                  <a href="mailto:support@shubri.ai" className="text-[#22E5FF] hover:underline">
                    support@shubri.ai
                  </a>
                </p>
              </div>
            </GlassCard>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
});
