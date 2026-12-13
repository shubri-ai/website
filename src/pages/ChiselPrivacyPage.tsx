import { memo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Lock, ShieldCheck, WifiOff } from 'lucide-react';
import { Container, RevealOnScroll } from '../design-system';

const PRIVACY_TOC = [
  { id: 'who-we-are', num: '01', label: 'Who we are' },
  { id: 'encrypted-designs', num: '02', label: 'Your designs stay encrypted on your device' },
  { id: 'optional-analytics', num: '03', label: 'Optional usage analytics & crash reports' },
  { id: 'subscriptions', num: '04', label: 'Subscriptions & purchases' },
  { id: 'pro-backups', num: '05', label: 'Optional Pro backup files' },
  { id: 'lan-printing', num: '06', label: 'Local-network (LAN) 3D printing' },
  { id: 'no-ads-children', num: '07', label: "No ads, no Advertising ID & children's privacy" },
  { id: 'retention-rights', num: '08', label: 'Data retention, deletion & your rights' },
  { id: 'policy-changes', num: '09', label: 'Changes to this policy' },
] as const;

const PRIVACY_PILLS = [
  { label: 'Offline-First CAD', icon: WifiOff, tone: 'cyan' as const },
  { label: 'Android Keystore Encryption', icon: Lock, tone: 'indigo' as const },
  { label: 'Consent-Only Diagnostics', icon: ShieldCheck, tone: 'violet' as const },
  { label: 'No Ads · No AD_ID', icon: CheckCircle2, tone: 'cyan' as const },
];

const PILL_ICON_TONES = {
  cyan: 'bg-[#22E5FF]/10 border-[#22E5FF]/25 text-[#22E5FF]',
  indigo: 'bg-[#C0C1FF]/10 border-[#C0C1FF]/25 text-[#C0C1FF]',
  violet: 'bg-[#DDB7FF]/10 border-[#DDB7FF]/25 text-[#DDB7FF]',
};

export const ChiselPrivacyPage = memo(function ChiselPrivacyPage() {
  const [activeSection, setActiveSection] = useState<string>('who-we-are');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = PRIVACY_TOC.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.1 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="chisel-3d-privacy" className="py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-end gap-3">
          <Link
            to="/chisel3d/terms"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3B494C]/80 bg-[#191C22]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-[#E1E2EB] transition hover:border-[#22E5FF]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
          >
            <FileText className="h-3.5 w-3.5 text-[#DDB7FF]" aria-hidden="true" />
            View Terms of Use
          </Link>
        </div>

        {/* Hero Header with Official Chisel 3D App Icon (no raw URL pathway pill) */}
        <header className="mb-12 border-b border-white/[0.08] pb-10">
          <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              src="/chisel-3d-app-icon.svg"
              alt="Chisel 3D App Icon"
              className="h-16 w-16 shrink-0 rounded-2xl border border-[#3B494C]/50 shadow-xl shadow-black/40 sm:h-20 sm:w-20"
            />
            <div>
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-[#22E5FF]">
                Chisel 3D • Local-First CAD
              </span>
              <h1 className="type-display-lg tracking-tight text-[#E1E2EB]">
                Chisel 3D — Privacy Policy
              </h1>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
            <strong className="text-slate-200">Effective date:</strong> 13 December 2026 &middot;{' '}
            <strong className="text-slate-200">App:</strong> Chisel 3D (
            <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
              com.chisel3d.cad
            </code>
            ) &middot; <strong className="text-slate-200">Publisher:</strong> ShubriAI &middot;{' '}
            <strong className="text-slate-200">Contact:</strong>{' '}
            <a href="mailto:support@shubri.com" className="text-[#22E5FF] hover:underline">
              support@shubri.com
            </a>
          </p>

          <div className="mt-6 rounded-2xl border-l-4 border-[#22E5FF] bg-[#22E5FF]/10 px-5 py-4 text-sm leading-relaxed text-[#E1E2EB]">
            <strong className="text-white">Summary:</strong> Chisel 3D is an offline-first 3D CAD
            app. Your designs stay encrypted on your device, LAN 3D printing communicates only with
            printers on your local network, and optional usage analytics or crash reports are sent
            only after your explicit consent.
          </div>

          {/* Four Status Pills with 44x44px Icon Containers */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
            {PRIVACY_PILLS.map(({ label, icon: Icon, tone }) => (
              <div
                key={label}
                className="inline-flex items-center gap-3 rounded-xl border border-[#3B494C]/50 bg-[#191C22]/90 p-1.5 pr-4"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${PILL_ICON_TONES[tone]}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#E1E2EB]">{label}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="glass-card rounded-xl border border-[#3B494C]/40 p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#3B494C]/30 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BAC9CC]">
                  Contents
                </span>
                <span className="font-mono text-[11px] text-[#22E5FF]">9 Sections</span>
              </div>
              <nav aria-label="Privacy policy sections" className="flex flex-col space-y-1.5">
                {PRIVACY_TOC.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                        isActive
                          ? 'border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]'
                          : 'border-transparent text-[#BAC9CC] hover:bg-[#272A31]/40 hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-[11px] shrink-0">{item.num}</span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <div className="space-y-6 text-sm leading-relaxed text-slate-300 lg:col-span-8">
            <RevealOnScroll>
              <section
                id="who-we-are"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">1. Who we are</h2>
                <p className="mt-3">
                  Chisel 3D is published by <strong className="text-white">ShubriAI</strong>. This
                  policy applies to the Chisel 3D Android application (
                  <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                    com.chisel3d.cad
                  </code>
                  ) and is hosted at{' '}
                  <a
                    href="https://shubri.ai/chisel3d/privacy"
                    className="text-[#22E5FF] hover:underline"
                  >
                    https://shubri.ai/chisel3d/privacy
                  </a>
                  .
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-slate-100">Publisher:</strong> ShubriAI
                  </li>
                  <li>
                    <strong className="text-slate-100">Legal entity address:</strong> Bengaluru,
                    Karnataka, India
                  </li>
                  <li>
                    <strong className="text-slate-100">Country:</strong> India
                  </li>
                  <li>
                    <strong className="text-slate-100">Privacy &amp; support email:</strong>{' '}
                    <a href="mailto:support@shubri.com" className="text-[#22E5FF] hover:underline">
                      support@shubri.com
                    </a>
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="encrypted-designs"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  2. Your designs stay encrypted on your device
                </h2>
                <p className="mt-3">
                  Chisel 3D models parts locally on your tablet or phone without requiring an
                  account or sign-in.
                </p>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">Encrypted on-device storage:</strong> Your
                    projects, sketches, part names, dimensions, variables, macros, reference images,
                    and local exports are stored in app-private storage on your device and encrypted
                    at rest using a key protected by the Android Keystore.
                  </li>
                  <li>
                    <strong className="text-slate-100">No automatic OS cloud backup:</strong>{' '}
                    Android cloud backup and device-to-device transfer are disabled for Chisel 3D
                    project files and printer secrets, so your local designs do not leave your
                    device automatically.
                  </li>
                  <li>
                    <strong className="text-slate-100">Manual export and sharing:</strong> Files
                    leave your device only when you explicitly export or share them through the
                    Android Share Sheet to an app or location you choose.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="optional-analytics"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  3. Optional usage analytics and crash reports (consent required)
                </h2>
                <p className="mt-3">
                  Chisel 3D never collects usage analytics or crash reports before you give consent.
                  On first launch (in builds where diagnostic providers are enabled), the app asks
                  whether you want to share anonymous usage data and crash reports. Dismissing the
                  prompt or choosing <em>Not now</em> keeps telemetry off.
                </p>
                <p className="mt-3">
                  If you opt in, Chisel 3D uses the following EU-hosted service providers acting
                  strictly as data processors on our behalf:
                </p>

                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/90 text-slate-200">
                        <th className="px-3.5 py-3 font-semibold">Service &amp; Region</th>
                        <th className="px-3.5 py-3 font-semibold">Purpose</th>
                        <th className="px-3.5 py-3 font-semibold">Data processed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 bg-slate-950/50">
                      <tr>
                        <td className="px-3.5 py-3 align-top text-slate-100">
                          <strong>PostHog</strong> (EU Cloud,{' '}
                          <code className="font-mono text-[11px] text-cyan-200">
                            eu.i.posthog.com
                          </code>
                          )
                        </td>
                        <td className="px-3.5 py-3 align-top">
                          Anonymous product usage analytics, feature diagnostics and crash reports
                        </td>
                        <td className="px-3.5 py-3 align-top">
                          Typed event names and enum/bucket properties only (for example: tool used,
                          export format and success, design count bucket, device form factor, frame
                          jank summary) under an anonymous install ID. Client IP addresses are
                          discarded at ingestion so approximate location is not retained. Crash
                          reports contain the error type and stack frames only; error messages and
                          file paths are removed on the device.
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-3 align-top text-slate-100">
                          <strong>Sentry</strong> (EU)
                        </td>
                        <td className="px-3.5 py-3 align-top">Crash and ANR diagnostics</td>
                        <td className="px-3.5 py-3 align-top">
                          Crash stack traces, device/OS metadata, and an anonymous install ID.
                          Non-fatal error messages are scrubbed so file paths and local project
                          strings are removed before transmission.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">What is never sent:</strong> Chisel 3D
                    strictly forbids sending your 3D models, sketches, geometry, dimensions, project
                    names, file paths, typed text, or printer details in analytics or crash
                    payloads.
                  </li>
                  <li>
                    <strong className="text-slate-100">Opt out anytime:</strong> You can turn off
                    usage data and crash reporting at any time in{' '}
                    <strong className="text-slate-100">
                      Settings &gt; Privacy &gt; Share usage data
                    </strong>
                    . Turning it off immediately stops provider activity and further transmissions.
                  </li>
                  <li>
                    <strong className="text-slate-100">Builds without providers:</strong> If a
                    release build does not have analytics or crash reporting enabled, no usage or
                    crash data leaves the device, and the Settings screen states that the version
                    sends nothing.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="subscriptions"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  4. Subscriptions and purchases (Google Play &amp; RevenueCat)
                </h2>
                <p className="mt-3">
                  Chisel 3D&apos;s Free plan includes every modeling, sketching, export, and print
                  feature for up to 5 designs. Optional Chisel 3D Pro upgrades (unlimited designs
                  and saving password-protected backup files) are billed through{' '}
                  <strong className="text-slate-100">Google Play</strong>.
                </p>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">Payment handling:</strong> Google Play
                    processes your payment. ShubriAI never sees or stores your payment card or
                    billing details.
                  </li>
                  <li>
                    <strong className="text-slate-100">Subscription management:</strong> When Pro
                    subscriptions are active, <strong className="text-slate-100">RevenueCat</strong>{' '}
                    verifies your Google Play purchase receipt and manages your Pro entitlement
                    using an <strong className="text-slate-100">anonymous app user ID</strong> (no
                    account login, name, or email is required).
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="pro-backups"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">5. Optional Pro backup files</h2>
                <p className="mt-3">
                  Pro users can save a backup of their projects to a location they choose with
                  Android&apos;s file picker, for example their own Google Drive. The file is
                  encrypted with a password you set. We never receive the file or the password, and
                  a forgotten password cannot be recovered. Restoring a backup file is free on every
                  plan (the free plan restores up to its 5-design limit). You can delete a backup
                  file wherever you saved it.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="lan-printing"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  6. Local-network (LAN) 3D printing
                </h2>
                <p className="mt-3">
                  When you discover or pair a 3D printer (such as Bambu Lab in LAN mode or
                  Klipper/Moonraker), Chisel 3D communicates{' '}
                  <strong className="text-slate-100">only on your local network</strong> (private
                  RFC 1918, link-local, or local IPv6 ranges).
                </p>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">Local only:</strong> Discovery packets,
                    printer status checks, and print file uploads go directly from your device to
                    your printer on the same LAN. Public internet hosts are blocked for printer
                    connections.
                  </li>
                  <li>
                    <strong className="text-slate-100">Credentials on device:</strong> Printer IP
                    addresses, certificate pins, and printer access codes stay on your device.
                    Access codes are encrypted using the Android Keystore and excluded from system
                    backups.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="no-ads-children"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  7. No ads, no Advertising ID, and children&apos;s privacy
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">No advertising:</strong> Chisel 3D contains
                    no third-party ads, does not declare or access the Android Advertising ID (
                    <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                      AD_ID
                    </code>
                    ), and never sells or shares data for advertising.
                  </li>
                  <li>
                    <strong className="text-slate-100">Children:</strong> Chisel 3D is a precision
                    3D CAD tool intended for general audiences aged 13 and older and is not directed
                    at children under 13. We do not knowingly collect personal data from children
                    under 13.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="retention-rights"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  8. Data retention, deletion, and your rights
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">
                      Local designs &amp; printer settings:
                    </strong>{' '}
                    Delete individual projects inside the Start hub, forget paired printers in
                    Printers settings, or uninstall Chisel 3D to remove all local data permanently.
                  </li>
                  <li>
                    <strong className="text-slate-100">Backup files:</strong> delete them from the
                    location where you saved them.
                  </li>
                  <li>
                    <strong className="text-slate-100">
                      Analytics, crash &amp; purchase records:
                    </strong>{' '}
                    You can disable analytics and crash reporting at any time in{' '}
                    <strong className="text-slate-100">Settings &gt; Privacy</strong>. To request
                    access to or deletion of any records tied to your anonymous app ID in PostHog,
                    Sentry, or RevenueCat, email{' '}
                    <a href="mailto:support@shubri.com" className="text-[#22E5FF] hover:underline">
                      support@shubri.com
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-slate-100">Regional rights:</strong> Depending on where
                    you live (including the EEA, UK, or similar jurisdictions), you may have rights
                    to access, rectify, export, restrict, object to processing, withdraw consent, or
                    request erasure of data processed under our instructions, as well as the right
                    to lodge a complaint with your local data protection authority.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="policy-changes"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">9. Changes to this policy</h2>
                <p className="mt-3">
                  We will update this page and the bundled policy inside the app whenever Chisel
                  3D&apos;s data practices change, and update the effective date above.
                </p>
              </section>
            </RevealOnScroll>

            <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#3B494C]/40 p-5 text-xs text-[#94A3B8]">
              <span>
                <strong className="text-slate-200">ShubriAI</strong> &middot; Bengaluru, India
                &middot;{' '}
                <a href="mailto:support@shubri.com" className="text-[#22E5FF] hover:underline">
                  support@shubri.com
                </a>
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/privacy" className="font-medium text-[#BAC9CC] hover:text-[#22E5FF]">
                  ShubriAI Privacy Policy
                </Link>
                <Link to="/chisel3d/terms" className="font-medium text-[#22E5FF] hover:underline">
                  Read Chisel 3D Terms of Use →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
});

ChiselPrivacyPage.displayName = 'ChiselPrivacyPage';
