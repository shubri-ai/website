import type { FormEvent } from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';
import {
  Box,
  Check,
  FileDown,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import {
  CHISEL_PLANS,
  EXPORT_FORMATS,
  type ChiselCategory,
} from '../data/siteContent';

const CATEGORY_TABS: Array<{ id: ChiselCategory; label: string }> = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'sketch', label: 'Sketching' },
  { id: 'modeling', label: 'Solid Modeling' },
  { id: 'print', label: 'Print & Export' },
  { id: 'privacy', label: 'Offline & Privacy' },
];

export const ChiselShowcaseSection = observer(function ChiselShowcaseSection() {
  const { chiselStore } = useStores();

  const handleWaitlistSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    chiselStore.submitWaitlist();
  };

  return (
    <section id="chisel3d" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-purple-200">
              <Box className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              Flagship Product
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Chisel 3D — Precise 3D CAD for tablets &amp; phones.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Built for the S Pen and touch. Sketch with constraints and live dimensions, then turn
              sketches into solid, 3D-printable parts with extrude, revolve, fillet, shell, holes,
              threads, fasteners and more. Measure your parts, preview the print layer by layer,
              and export cleanly—completely offline, with no account and no ads.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/80 px-4 py-2.5 text-xs font-medium text-cyan-200">
              <Tablet className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Releasing on Google Play</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-purple-400/30 bg-slate-900/80 px-4 py-2.5 text-xs font-medium text-purple-200">
              <Smartphone className="h-4 w-4 text-purple-300" aria-hidden="true" />
              <span>Coming to App Store</span>
            </div>
          </div>
        </div>

        {/* Interactive Capability Filter */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Chisel 3D feature categories">
          {CATEGORY_TABS.map((tab) => {
            const selected = chiselStore.selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => chiselStore.setCategory(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selected
                    ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold'
                    : 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chiselStore.filteredCapabilities.map((item) => (
            <article
              key={item.id}
              className="glass-card glass-card-hover rounded-2xl p-5"
              data-testid={`capability-${item.id}`}
            >
              <span className="inline-block rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                {item.badge}
              </span>
              <h3 className="mt-3 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>

        {/* Interactive Export Formats Inspector */}
        <div className="glass-card mt-10 rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Interoperable CAD Exports
              </div>
              <h3 className="mt-1 text-lg font-semibold text-white">
                Inspect all 7 native export formats
              </h3>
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
                        ? 'bg-cyan-400 text-slate-950 shadow-sm shadow-cyan-400/30'
                        : 'border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    .{fmt.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="mt-5 rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:flex sm:items-center sm:justify-between sm:gap-6"
            data-testid="export-format-detail"
          >
            <div>
              <p className="text-sm font-semibold text-white">
                {chiselStore.activeExportSpec.code} — {chiselStore.activeExportSpec.name}
              </p>
              <p className="mt-1 text-sm text-slate-300">{chiselStore.activeExportSpec.detail}</p>
            </div>
            <span className="mt-3 inline-block shrink-0 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200 sm:mt-0">
              {chiselStore.activeExportSpec.bestFor}
            </span>
          </div>
        </div>

        {/* Free vs Pro Pricing + Release Notification */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {CHISEL_PLANS.map((plan) => {
              const isSelected = chiselStore.selectedTier === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => chiselStore.setTier(plan.id)}
                  className={`glass-card flex flex-col rounded-2xl p-6 transition cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400/60 ring-1 ring-cyan-400/35'
                      : 'hover:border-slate-600'
                  }`}
                  data-testid={`plan-card-${plan.id}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Unlimited
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {plan.priceLabel}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{plan.subtitle}</p>
                  <ul className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs text-slate-200">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Release Notification
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Get notified on launch day
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Leave your email to hear when Chisel 3D goes live on Google Play and the App Store.
                No spam—just the release link.
              </p>

              <div className="mt-4 inline-flex rounded-lg border border-slate-800 bg-slate-950/70 p-1">
                <button
                  type="button"
                  onClick={() => chiselStore.setWaitlistPlatform('android')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    chiselStore.waitlistPlatform === 'android'
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Google Play (Android)
                </button>
                <button
                  type="button"
                  onClick={() => chiselStore.setWaitlistPlatform('ios')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    chiselStore.waitlistPlatform === 'ios'
                      ? 'bg-purple-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  App Store (iOS)
                </button>
              </div>

              <form onSubmit={handleWaitlistSubmit} className="mt-4 space-y-3" noValidate>
                <label htmlFor="chisel-waitlist-email" className="sr-only">
                  Email address for Chisel 3D launch alert
                </label>
                <input
                  id="chisel-waitlist-email"
                  type="email"
                  value={chiselStore.waitlistEmail}
                  onChange={(e) => chiselStore.setWaitlistEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer"
                >
                  Notify Me on Release
                </button>
              </form>

              {chiselStore.waitlistStatus === 'error' && chiselStore.waitlistError && (
                <p role="alert" className="mt-2.5 text-xs text-rose-400">
                  {chiselStore.waitlistError}
                </p>
              )}
              {chiselStore.waitlistStatus === 'submitted' && (
                <p role="status" className="mt-2.5 text-xs text-emerald-400">
                  You&apos;re on the list! We&apos;ll send a single note when Chisel 3D launches.
                </p>
              )}
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4">
              <Link
                to="/chisel3d/privacy"
                className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 hover:text-cyan-200"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Read the Chisel 3D Privacy Policy (/chisel3d/privacy)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
