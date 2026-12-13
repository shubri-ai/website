import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, Lock, ShieldCheck, WifiOff } from 'lucide-react';

const PRIVACY_TOC = [
  { id: 'who-we-are', label: '1. Who we are' },
  { id: 'encrypted-designs', label: '2. Your designs stay encrypted on your device' },
  { id: 'optional-analytics', label: '3. Optional usage analytics & crash reports' },
  { id: 'subscriptions', label: '4. Subscriptions & purchases' },
  { id: 'pro-backups', label: '5. Optional Pro backup files' },
  { id: 'lan-printing', label: '6. Local-network (LAN) 3D printing' },
  { id: 'no-ads-children', label: "7. No ads, no Advertising ID & children's privacy" },
  { id: 'retention-rights', label: '8. Data retention, deletion & your rights' },
  { id: 'policy-changes', label: '9. Changes to this policy' },
];

const PRIVACY_PILLS = [
  { label: 'Offline-First CAD', icon: WifiOff },
  { label: 'Android Keystore Encryption', icon: Lock },
  { label: 'Consent-Only Diagnostics', icon: ShieldCheck },
  { label: 'No Ads · No AD_ID', icon: CheckCircle2 },
];

export const ChiselPrivacyPage = memo(function ChiselPrivacyPage() {
  return (
    <main className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to ShubriAI
          </Link>
          <Link
            to="/chisel3d/terms"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
            View Terms of Use
          </Link>
        </div>

        <header className="mt-6 border-b border-slate-800/80 pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            /chisel3d/privacy
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chisel 3D Privacy Policy
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
            <strong className="text-slate-200">Effective date:</strong> 13 December 2026 &middot;{' '}
            <strong className="text-slate-200">App:</strong> Chisel 3D (
            <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
              com.chisel3d.cad
            </code>
            ) &middot; <strong className="text-slate-200">Publisher:</strong> ShubriAI &middot;{' '}
            <strong className="text-slate-200">Contact:</strong>{' '}
            <a href="mailto:support@shubri.com" className="text-cyan-300 hover:underline">
              support@shubri.com
            </a>
          </p>

          <div className="mt-6 rounded-2xl border-l-4 border-cyan-400 bg-cyan-500/10 px-5 py-4 text-sm leading-relaxed text-slate-200">
            <strong className="text-white">Summary:</strong> Chisel 3D is an offline-first 3D CAD
            app. Your designs stay encrypted on your device, LAN 3D printing communicates only with
            printers on your local network, and optional usage analytics or crash reports are sent
            only after your explicit consent.
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {PRIVACY_PILLS.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="glass-card sticky top-24 rounded-2xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Contents
              </p>
              <nav aria-label="Privacy policy sections" className="mt-3 flex flex-col gap-1.5">
                {PRIVACY_TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-slate-300 transition hover:bg-slate-800/70 hover:text-cyan-200"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="space-y-6 text-sm leading-relaxed text-slate-300 lg:col-span-8">
            <section id="who-we-are" className="glass-card rounded-2xl p-6">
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
                  className="text-cyan-300 hover:underline"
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
                  <a href="mailto:support@shubri.com" className="text-cyan-300 hover:underline">
                    support@shubri.com
                  </a>
                </li>
              </ul>
            </section>

            <section id="encrypted-designs" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">
                2. Your designs stay encrypted on your device
              </h2>
              <p className="mt-3">
                Chisel 3D models parts locally on your tablet or phone without requiring an account
                or sign-in.
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">Encrypted on-device storage:</strong> Your
                  projects, sketches, part names, dimensions, variables, macros, reference images,
                  and local exports are stored in app-private storage on your device and encrypted
                  at rest using a key protected by the Android Keystore.
                </li>
                <li>
                  <strong className="text-slate-100">No automatic OS cloud backup:</strong> Android
                  cloud backup and device-to-device transfer are disabled for Chisel 3D project
                  files and printer secrets, so your local designs do not leave your device
                  automatically.
                </li>
                <li>
                  <strong className="text-slate-100">Manual export and sharing:</strong> Files leave
                  your device only when you explicitly export or share them through the Android
                  Share Sheet to an app or location you choose.
                </li>
              </ul>
            </section>

            <section id="optional-analytics" className="glass-card rounded-2xl p-6">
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
                  <strong className="text-slate-100">What is never sent:</strong> Chisel 3D strictly
                  forbids sending your 3D models, sketches, geometry, dimensions, project names,
                  file paths, typed text, or printer details in analytics or crash payloads.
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
                  <strong className="text-slate-100">Builds without providers:</strong> If a release
                  build does not have analytics or crash reporting enabled, no usage or crash data
                  leaves the device, and the Settings screen states that the version sends nothing.
                </li>
              </ul>
            </section>

            <section id="subscriptions" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">
                4. Subscriptions and purchases (Google Play &amp; RevenueCat)
              </h2>
              <p className="mt-3">
                Chisel 3D&apos;s Free plan includes every modeling, sketching, export, and print
                feature for up to 5 designs. Optional Chisel 3D Pro upgrades (unlimited designs and
                saving password-protected backup files) are billed through{' '}
                <strong className="text-slate-100">Google Play</strong>.
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">Payment handling:</strong> Google Play
                  processes your payment. ShubriAI never sees or stores your payment card or billing
                  details.
                </li>
                <li>
                  <strong className="text-slate-100">Subscription management:</strong> When Pro
                  subscriptions are active, <strong className="text-slate-100">RevenueCat</strong>{' '}
                  verifies your Google Play purchase receipt and manages your Pro entitlement using
                  an <strong className="text-slate-100">anonymous app user ID</strong> (no account
                  login, name, or email is required).
                </li>
              </ul>
            </section>

            <section id="pro-backups" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">5. Optional Pro backup files</h2>
              <p className="mt-3">
                Pro users can save a backup of their projects to a location they choose with
                Android&apos;s file picker, for example their own Google Drive. The file is
                encrypted with a password you set. We never receive the file or the password, and a
                forgotten password cannot be recovered. Restoring a backup file is free on every
                plan (the free plan restores up to its 5-design limit). You can delete a backup file
                wherever you saved it.
              </p>
            </section>

            <section id="lan-printing" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">
                6. Local-network (LAN) 3D printing
              </h2>
              <p className="mt-3">
                When you discover or pair a 3D printer (such as Bambu Lab in LAN mode or
                Klipper/Moonraker), Chisel 3D communicates{' '}
                <strong className="text-slate-100">only on your local network</strong> (private RFC
                1918, link-local, or local IPv6 ranges).
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">Local only:</strong> Discovery packets, printer
                  status checks, and print file uploads go directly from your device to your printer
                  on the same LAN. Public internet hosts are blocked for printer connections.
                </li>
                <li>
                  <strong className="text-slate-100">Credentials on device:</strong> Printer IP
                  addresses, certificate pins, and printer access codes stay on your device. Access
                  codes are encrypted using the Android Keystore and excluded from system backups.
                </li>
              </ul>
            </section>

            <section id="no-ads-children" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">
                7. No ads, no Advertising ID, and children&apos;s privacy
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">No advertising:</strong> Chisel 3D contains no
                  third-party ads, does not declare or access the Android Advertising ID (
                  <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                    AD_ID
                  </code>
                  ), and never sells or shares data for advertising.
                </li>
                <li>
                  <strong className="text-slate-100">Children:</strong> Chisel 3D is a precision 3D
                  CAD tool intended for general audiences aged 13 and older and is not directed at
                  children under 13. We do not knowingly collect personal data from children under
                  13.
                </li>
              </ul>
            </section>

            <section id="retention-rights" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">
                8. Data retention, deletion, and your rights
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">Local designs &amp; printer settings:</strong>{' '}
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
                  <a href="mailto:support@shubri.com" className="text-cyan-300 hover:underline">
                    support@shubri.com
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-slate-100">Regional rights:</strong> Depending on where
                  you live (including the EEA, UK, or similar jurisdictions), you may have rights to
                  access, rectify, export, restrict, object to processing, withdraw consent, or
                  request erasure of data processed under our instructions, as well as the right to
                  lodge a complaint with your local data protection authority.
                </li>
              </ul>
            </section>

            <section id="policy-changes" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">9. Changes to this policy</h2>
              <p className="mt-3">
                We will update this page and the bundled policy inside the app whenever Chisel
                3D&apos;s data practices change, and update the effective date above.
              </p>
            </section>

            <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 text-xs text-slate-400">
              <span>
                <strong className="text-slate-200">ShubriAI</strong> &middot; Bengaluru, India
                &middot;{' '}
                <a href="mailto:support@shubri.com" className="text-cyan-300 hover:underline">
                  support@shubri.com
                </a>
              </span>
              <Link to="/chisel3d/terms" className="font-medium text-cyan-300 hover:underline">
                Read Chisel 3D Terms of Use →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
});

ChiselPrivacyPage.displayName = 'ChiselPrivacyPage';
