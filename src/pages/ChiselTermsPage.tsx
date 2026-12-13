import { memo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Scale, ShieldCheck } from 'lucide-react';
import { Container, RevealOnScroll } from '../design-system';

const TERMS_TOC = [
  { id: 'agreement', num: '01', label: 'Agreement' },
  { id: 'licence', num: '02', label: 'Licence to use the app' },
  { id: 'your-designs', num: '03', label: 'Your designs' },
  { id: 'free-and-pro', num: '04', label: 'Free plan and Chisel 3D Pro' },
  { id: 'printing-exports', num: '05', label: '3D printing and exports' },
  { id: 'no-warranty', num: '06', label: 'No warranty' },
  { id: 'liability', num: '07', label: 'Limitation of liability' },
  { id: 'ending-terms', num: '08', label: 'Ending these terms' },
  { id: 'governing-law', num: '09', label: 'Governing law' },
  { id: 'terms-changes', num: '10', label: 'Changes to these terms' },
  { id: 'indemnity', num: '11', label: 'Indemnity' },
  { id: 'general', num: '12', label: 'General' },
] as const;

const TERMS_PILLS = [
  { label: 'You Own Your Designs', icon: CheckCircle2, tone: 'cyan' as const },
  { label: 'Free: 5 Designs · All Features', icon: FileText, tone: 'indigo' as const },
  { label: 'Cancel Any Time in Store', icon: Scale, tone: 'violet' as const },
];

const PILL_ICON_TONES = {
  cyan: 'bg-[#22E5FF]/10 border-[#22E5FF]/25 text-[#22E5FF]',
  indigo: 'bg-[#C0C1FF]/10 border-[#C0C1FF]/25 text-[#C0C1FF]',
  violet: 'bg-[#DDB7FF]/10 border-[#DDB7FF]/25 text-[#DDB7FF]',
};

export const ChiselTermsPage = memo(function ChiselTermsPage() {
  const [activeSection, setActiveSection] = useState<string>('agreement');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = TERMS_TOC.map((item) => document.getElementById(item.id)).filter(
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
    <main id="chisel-3d-terms" className="py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-end gap-3">
          <Link
            to="/chisel3d/privacy"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3B494C]/80 bg-[#191C22]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-[#E1E2EB] transition hover:border-[#22E5FF]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#22E5FF]" aria-hidden="true" />
            View Privacy Policy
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
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-[#DDB7FF]">
                Chisel 3D • Local-First CAD
              </span>
              <h1 className="type-display-lg tracking-tight text-[#E1E2EB]">
                Chisel 3D — Terms of Use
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

          <div className="mt-6 rounded-2xl border-l-4 border-[#A855F7] bg-[#A855F7]/10 px-5 py-4 text-sm leading-relaxed text-[#E1E2EB]">
            <strong className="text-white">Summary:</strong> You own your designs. The Free plan has
            every design feature for 5 designs in total. Pro is an auto-renewing subscription sold
            through Google Play or the App Store and adds unlimited designs and saving backup files.
            Cancel any time in your store account.
          </div>

          {/* Status Pills with 44x44px Icon Containers */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
            {TERMS_PILLS.map(({ label, icon: Icon, tone }) => (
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
                <span className="font-mono text-[11px] text-[#DDB7FF]">12 Sections</span>
              </div>
              <nav aria-label="Terms of use sections" className="flex flex-col space-y-1.5">
                {TERMS_TOC.map((item) => {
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
                id="agreement"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">1. Agreement</h2>
                <p className="mt-3">
                  These terms are an agreement between you and{' '}
                  <strong className="text-white">ShubriAI</strong> (Bengaluru, India) for the Chisel
                  3D app. By installing or using Chisel 3D you accept these terms and the{' '}
                  <Link to="/chisel3d/privacy" className="text-[#22E5FF] hover:underline">
                    Privacy Policy
                  </Link>
                  . If you do not accept them, do not use the app.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="licence"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">2. Licence to use the app</h2>
                <p className="mt-3">
                  We grant you a personal, non-exclusive, non-transferable, revocable licence to
                  install and use Chisel 3D on devices you own or control, for personal or
                  commercial design work. You may not copy, resell, reverse engineer (except where
                  the law allows it), or remove notices from the app. Open-source components are
                  licensed under their own terms, listed in the app under{' '}
                  <em>About &gt; Open-source licences</em>.
                </p>
                <p className="mt-3">
                  ShubriAI keeps all rights in the app, including its code, design, names, logos and
                  branding. These terms do not give you any right to use the ShubriAI or Chisel 3D
                  names or logos.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="your-designs"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">3. Your designs</h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    You keep all rights to the designs, sketches, images and files you create or
                    import. We claim none.
                  </li>
                  <li>
                    Your designs are stored on your device. We do not receive them unless you send
                    them to us yourself.
                  </li>
                  <li>
                    You are responsible for keeping copies. Use export or Pro backup files;
                    uninstalling the app deletes local data, and a forgotten backup password cannot
                    be recovered.
                  </li>
                  <li>
                    Do not use the app to create or print anything that is illegal where you live.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="free-and-pro"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">
                  4. Free plan and Chisel 3D Pro
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-slate-100">Free:</strong> every design feature for 5
                    designs in total; deleting a design does not free a slot. Restoring a backup
                    file is free, up to the same 5-design limit.
                  </li>
                  <li>
                    <strong className="text-slate-100">Pro:</strong> unlimited designs and saving
                    password-protected backup files. Pro is sold as a monthly or yearly
                    subscription. The price for your country is shown in the app and in the store
                    before you buy.
                  </li>
                  <li>
                    <strong className="text-slate-100">Billing:</strong> payment is taken by Google
                    Play or the App Store when you confirm the purchase. The subscription renews
                    automatically at the end of each period unless you cancel at least 24 hours
                    before it renews.
                  </li>
                  <li>
                    <strong className="text-slate-100">Cancelling:</strong> manage or cancel in your
                    Google Play or App Store account (also linked from the app&apos;s{' '}
                    <em>Manage subscription</em> button). Pro stays active until the end of the
                    period you paid for.
                  </li>
                  <li>
                    <strong className="text-slate-100">Refunds:</strong> handled by Google Play or
                    Apple under their refund policies. We cannot refund store purchases ourselves.
                  </li>
                  <li>
                    <strong className="text-slate-100">Restore purchases:</strong> use{' '}
                    <em>Restore purchases</em> in the app on a new device signed in to the same
                    store account.
                  </li>
                  <li>
                    <strong className="text-slate-100">If Pro ends:</strong> nothing is deleted. You
                    can still open, edit, export and delete every design; creating more than 5
                    designs and saving backups need Pro again.
                  </li>
                  <li>
                    <strong className="text-slate-100">Changes:</strong> we may change Pro features
                    or prices. Price changes follow the store&apos;s rules and take effect only
                    after you are notified.
                  </li>
                </ul>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="printing-exports"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">5. 3D printing and exports</h2>
                <p className="mt-3">
                  Chisel 3D can export files and send prints to printers on your local network.
                  Check every design, slice and printer setting before printing. We are not
                  responsible for failed prints, wasted material, or damage to printers or property,
                  and designs made with the app are not certified for safety-critical use.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="no-warranty"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">6. No warranty</h2>
                <p className="mt-3">
                  Chisel 3D is provided &quot;as is&quot; and &quot;as available&quot;. To the
                  extent the law allows, we disclaim all warranties, including fitness for a
                  particular purpose, accuracy of geometry or measurements, and uninterrupted or
                  error-free operation. Nothing here limits rights you have under consumer law that
                  cannot be excluded.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="liability"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">7. Limitation of liability</h2>
                <p className="mt-3">
                  To the extent the law allows, ShubriAI is not liable for indirect, incidental or
                  consequential loss, or for loss of data or profits. Our total liability for any
                  claim is limited to the amount you paid for Chisel 3D in the 12 months before the
                  claim. Nothing here limits our liability for death or personal injury caused by
                  our negligence, for fraud, or for anything else that cannot be limited by law.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="ending-terms"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">8. Ending these terms</h2>
                <p className="mt-3">
                  You may stop using the app at any time by uninstalling it (cancel any subscription
                  in your store account first). We may end your licence if you break these terms.
                </p>
                <p className="mt-3">
                  We may release updates and may stop supporting older app versions or older
                  operating systems. Install updates when offered; an old version may stop working
                  correctly.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="governing-law"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">9. Governing law</h2>
                <p className="mt-3">
                  These terms are governed by the laws of India, without affecting mandatory
                  consumer protection law where you live.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="terms-changes"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">10. Changes to these terms</h2>
                <p className="mt-3">
                  We will post changes on this page and update the effective date. Continuing to use
                  the app after a change means you accept the new terms.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="indemnity"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">11. Indemnity</h2>
                <p className="mt-3">
                  To the extent the law allows, you agree to cover ShubriAI&apos;s reasonable losses
                  and legal costs from claims caused by your breach of these terms or your
                  deliberate misuse of the app. This does not apply to claims caused by our own
                  negligence, breach or violation of law, and it is limited wherever consumer law
                  restricts it.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="general"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-white">12. General</h2>
                <p className="mt-3">
                  If a court finds any part of these terms unenforceable, that part is changed only
                  as much as needed and the rest stays in effect. These terms and the{' '}
                  <Link to="/chisel3d/privacy" className="text-[#22E5FF] hover:underline">
                    Privacy Policy
                  </Link>{' '}
                  are the whole agreement between you and ShubriAI about Chisel 3D.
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
                <Link to="/chisel3d/privacy" className="font-medium text-[#22E5FF] hover:underline">
                  Read Chisel 3D Privacy Policy →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
});

ChiselTermsPage.displayName = 'ChiselTermsPage';
