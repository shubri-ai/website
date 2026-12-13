import { memo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Ban,
  Box,
  EyeOff,
  Info,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  ShieldOff,
} from 'lucide-react';
import { Container, GlassCard, RevealOnScroll } from '../design-system';
import { ShubriLogo } from '../components/ShubriLogo';

const SHUBRI_PRIVACY_TOC = [
  { id: 'section-1', num: '01', label: 'Overview & Scope' },
  { id: 'section-2', num: '02', label: 'Information We Collect' },
  { id: 'section-3', num: '03', label: 'Cookies & Analytics' },
  { id: 'section-4', num: '04', label: 'Product Policies (Chisel 3D)' },
  { id: 'section-5', num: '05', label: 'Your Rights & Contact' },
] as const;

const STATUS_PILLS = [
  { label: 'Minimal Data', icon: ShieldCheck, tone: 'cyan' as const },
  { label: 'No Data Selling', icon: Ban, tone: 'indigo' as const },
  { label: 'Zero Ad Trackers', icon: EyeOff, tone: 'violet' as const },
  { label: 'No Accounts Required', icon: Lock, tone: 'cyan' as const },
];

const PILL_ICON_TONES = {
  cyan: 'bg-[#22E5FF]/10 border-[#22E5FF]/25 text-[#22E5FF]',
  indigo: 'bg-[#C0C1FF]/10 border-[#C0C1FF]/25 text-[#C0C1FF]',
  violet: 'bg-[#DDB7FF]/10 border-[#DDB7FF]/25 text-[#DDB7FF]',
};

export const ShubriPrivacyPage = memo(function ShubriPrivacyPage() {
  const [activeSection, setActiveSection] = useState<string>('section-1');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = SHUBRI_PRIVACY_TOC.map((item) => document.getElementById(item.id)).filter(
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
    <main id="privacy" className="flex-1 py-12 md:py-16">
      <Container>
        {/* Hero Header (immediately visible on load, no raw URL pathway pill) */}
        <section className="mb-14 max-w-4xl md:mb-16">
          <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#3B494C]/50 bg-[#191C22] shadow-xl shadow-black/40 sm:h-20 sm:w-20">
              <ShubriLogo variant="mark" className="h-10 w-10 sm:h-12 sm:w-12" />
            </div>
            <div>
              <h1 className="type-display-lg tracking-tight text-[#E1E2EB]">
                ShubriAI — Privacy Policy
              </h1>
            </div>
          </div>

          <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#BAC9CC] sm:text-lg">
            How ShubriAI handles information on our website and in direct company communications.
            Built on minimal data collection, zero ad tracking, and transparent privacy practices.
          </p>

          {/* Four Status Pills with 44x44px Icon Containers */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
            {STATUS_PILLS.map(({ label, icon: Icon, tone }) => (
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
        </section>

        {/* Two-Column Scannable Legal Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <GlassCard className="p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#3B494C]/30 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BAC9CC]">
                  Contents
                </span>
                <span className="font-mono text-[11px] text-[#22E5FF]">5 Sections</span>
              </div>
              <nav aria-label="Table of Contents" className="flex flex-col space-y-1.5">
                {SHUBRI_PRIVACY_TOC.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                        isActive
                          ? 'border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]'
                          : 'border-transparent text-[#BAC9CC] hover:bg-[#272A31]/40 hover:text-white'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs ${
                          isActive ? 'text-[#22E5FF]' : 'text-[#BAC9CC]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </GlassCard>
          </aside>

          {/* Right Column: Section Cards */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <RevealOnScroll>
              <section
                id="section-1"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]">
                    <Info className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#22E5FF]">
                      SECTION 01
                    </span>
                    <h2 className="text-2xl font-semibold text-[#E1E2EB]">Overview &amp; Scope</h2>
                  </div>
                </div>
                <p className="mb-4 text-base leading-relaxed text-[#BAC9CC]">
                  This Privacy Policy applies to the ShubriAI website (shubri.ai) and general
                  company communications, support emails, and business inquiries handled by
                  ShubriAI.
                </p>
                <p className="text-base leading-relaxed text-[#BAC9CC]">
                  Individual ShubriAI applications—such as Chisel 3D—also maintain dedicated product
                  privacy policies detailing how local device storage, file exports, and app store
                  billing operate.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="section-2"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C0C1FF]/25 bg-[#C0C1FF]/10 text-[#C0C1FF]">
                    <Mail className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#C0C1FF]">
                      SECTION 02
                    </span>
                    <h2 className="text-2xl font-semibold text-[#E1E2EB]">
                      Information We Collect
                    </h2>
                  </div>
                </div>
                <p className="mb-4 text-base leading-relaxed text-[#BAC9CC]">
                  ShubriAI does not require website visitors to create an account, and we never
                  sell, rent, or trade personal information.
                </p>
                <p className="text-base leading-relaxed text-[#BAC9CC]">
                  When you email us at support@shubri.ai, we receive your email address and the
                  contents of your message solely to respond to your inquiry or provide technical
                  support. Standard, transient web server logs (such as request timestamps and error
                  diagnostics) may be retained briefly for security and uptime reliability.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <section
                id="section-3"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DDB7FF]/25 bg-[#DDB7FF]/10 text-[#DDB7FF]">
                    <ShieldOff className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#DDB7FF]">
                      SECTION 03
                    </span>
                    <h2 className="text-2xl font-semibold text-[#E1E2EB]">
                      Cookies &amp; Analytics
                    </h2>
                  </div>
                </div>
                <p className="mb-4 text-base leading-relaxed text-[#BAC9CC]">
                  We do not run third-party advertising networks, behavioral profiling scripts, or
                  cross-site tracking cookies on our website.
                </p>
                <p className="text-base leading-relaxed text-[#BAC9CC]">
                  If strictly necessary session or preference state is used (such as remembering
                  your theme or navigation state), it stays local to your browser.
                </p>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={75}>
              <section
                id="section-4"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]">
                    <Box className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#22E5FF]">
                      SECTION 04
                    </span>
                    <h2 className="text-2xl font-semibold text-[#E1E2EB]">
                      Product Policies &amp; Chisel 3D
                    </h2>
                  </div>
                </div>
                <p className="mb-4 text-base leading-relaxed text-[#BAC9CC]">
                  Our flagship CAD application, Chisel 3D, operates offline-first with local
                  encrypted storage and optional password-protected backups—your 3D models and
                  geometry never touch ShubriAI servers.
                </p>
                <p className="mb-4 text-base leading-relaxed text-[#BAC9CC]">
                  For full details on in-app data handling, local encryption, and Google Play / App
                  Store billing, please refer to the dedicated Chisel 3D Privacy Policy.
                </p>
                <Link
                  to="/chisel3d/privacy"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#22E5FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
                >
                  <span>Read Chisel 3D — Privacy Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </section>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <section
                id="section-5"
                className="glass-card scroll-mt-28 rounded-xl border border-[#3B494C]/40 p-6 transition-all duration-300 hover:border-[#22E5FF]/35 sm:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C0C1FF]/25 bg-[#C0C1FF]/10 text-[#C0C1FF]">
                    <Phone className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#C0C1FF]">
                      SECTION 05
                    </span>
                    <h2 className="text-2xl font-semibold text-[#E1E2EB]">
                      Your Rights &amp; Contact
                    </h2>
                  </div>
                </div>
                <p className="mb-6 text-base leading-relaxed text-[#BAC9CC]">
                  You may request access to, correction of, or deletion of any email correspondence
                  you have sent to ShubriAI at any time by contacting our team directly.
                </p>
                <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#3B494C]/40 bg-[#0B0E14]/90 p-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="mb-1 block font-mono text-[11px] text-[#BAC9CC]">
                      PRIVACY &amp; SUPPORT INQUIRIES
                    </span>
                    <a
                      href="mailto:support@shubri.ai"
                      className="font-mono text-sm text-[#22E5FF] hover:underline"
                    >
                      support@shubri.ai
                    </a>
                  </div>
                  <a
                    href="mailto:support@shubri.ai"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#22E5FF] px-4 py-2.5 font-mono text-xs font-semibold text-[#001F24] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
                  >
                    <span>Email Privacy Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </section>
            </RevealOnScroll>
          </div>
        </div>
      </Container>
    </main>
  );
});

ShubriPrivacyPage.displayName = 'ShubriPrivacyPage';
