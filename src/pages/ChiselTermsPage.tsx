import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, Scale, ShieldCheck } from 'lucide-react';

const TERMS_TOC = [
  { id: 'agreement', label: '1. Agreement' },
  { id: 'licence', label: '2. Licence to use the app' },
  { id: 'your-designs', label: '3. Your designs' },
  { id: 'free-and-pro', label: '4. Free plan and Chisel 3D Pro' },
  { id: 'printing-exports', label: '5. 3D printing and exports' },
  { id: 'no-warranty', label: '6. No warranty' },
  { id: 'liability', label: '7. Limitation of liability' },
  { id: 'ending-terms', label: '8. Ending these terms' },
  { id: 'governing-law', label: '9. Governing law' },
  { id: 'terms-changes', label: '10. Changes to these terms' },
  { id: 'indemnity', label: '11. Indemnity' },
  { id: 'general', label: '12. General' },
];

const TERMS_PILLS = [
  { label: 'You Own Your Designs', icon: CheckCircle2 },
  { label: 'Free: 5 Designs · All Features', icon: FileText },
  { label: 'Cancel Any Time in Store', icon: Scale },
];

export const ChiselTermsPage = memo(function ChiselTermsPage() {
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
            to="/chisel3d/privacy"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            View Privacy Policy
          </Link>
        </div>

        <header className="mt-6 border-b border-slate-800/80 pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">
            /chisel3d/terms
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chisel 3D Terms of Use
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

          <div className="mt-6 rounded-2xl border-l-4 border-purple-400 bg-purple-500/10 px-5 py-4 text-sm leading-relaxed text-slate-200">
            <strong className="text-white">Summary:</strong> You own your designs. The Free plan has
            every design feature for 5 designs in total. Pro is an auto-renewing subscription sold
            through Google Play or the App Store and adds unlimited designs and saving backup files.
            Cancel any time in your store account.
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {TERMS_PILLS.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-200"
              >
                <Icon className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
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
              <nav aria-label="Terms of use sections" className="mt-3 flex flex-col gap-1.5">
                {TERMS_TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-slate-300 transition hover:bg-slate-800/70 hover:text-purple-200"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="space-y-6 text-sm leading-relaxed text-slate-300 lg:col-span-8">
            <section id="agreement" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">1. Agreement</h2>
              <p className="mt-3">
                These terms are an agreement between you and{' '}
                <strong className="text-white">ShubriAI</strong> (Bengaluru, India) for the Chisel
                3D app. By installing or using Chisel 3D you accept these terms and the{' '}
                <Link to="/chisel3d/privacy" className="text-cyan-300 hover:underline">
                  Privacy Policy
                </Link>
                . If you do not accept them, do not use the app.
              </p>
            </section>

            <section id="licence" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">2. Licence to use the app</h2>
              <p className="mt-3">
                We grant you a personal, non-exclusive, non-transferable, revocable licence to
                install and use Chisel 3D on devices you own or control, for personal or commercial
                design work. You may not copy, resell, reverse engineer (except where the law allows
                it), or remove notices from the app. Open-source components are licensed under their
                own terms, listed in the app under <em>About &gt; Open-source licences</em>.
              </p>
              <p className="mt-3">
                ShubriAI keeps all rights in the app, including its code, design, names, logos and
                branding. These terms do not give you any right to use the ShubriAI or Chisel 3D
                names or logos.
              </p>
            </section>

            <section id="your-designs" className="glass-card rounded-2xl p-6">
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
                  uninstalling the app deletes local data, and a forgotten backup password cannot be
                  recovered.
                </li>
                <li>
                  Do not use the app to create or print anything that is illegal where you live.
                </li>
              </ul>
            </section>

            <section id="free-and-pro" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">4. Free plan and Chisel 3D Pro</h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-slate-100">Free:</strong> every design feature for 5
                  designs in total; deleting a design does not free a slot. Restoring a backup file
                  is free, up to the same 5-design limit.
                </li>
                <li>
                  <strong className="text-slate-100">Pro:</strong> unlimited designs and saving
                  password-protected backup files. Pro is sold as a monthly or yearly subscription.
                  The price for your country is shown in the app and in the store before you buy.
                </li>
                <li>
                  <strong className="text-slate-100">Billing:</strong> payment is taken by Google
                  Play or the App Store when you confirm the purchase. The subscription renews
                  automatically at the end of each period unless you cancel at least 24 hours before
                  it renews.
                </li>
                <li>
                  <strong className="text-slate-100">Cancelling:</strong> manage or cancel in your
                  Google Play or App Store account (also linked from the app&apos;s{' '}
                  <em>Manage subscription</em> button). Pro stays active until the end of the period
                  you paid for.
                </li>
                <li>
                  <strong className="text-slate-100">Refunds:</strong> handled by Google Play or
                  Apple under their refund policies. We cannot refund store purchases ourselves.
                </li>
                <li>
                  <strong className="text-slate-100">Restore purchases:</strong> use{' '}
                  <em>Restore purchases</em> in the app on a new device signed in to the same store
                  account.
                </li>
                <li>
                  <strong className="text-slate-100">If Pro ends:</strong> nothing is deleted. You
                  can still open, edit, export and delete every design; creating more than 5 designs
                  and saving backups need Pro again.
                </li>
                <li>
                  <strong className="text-slate-100">Changes:</strong> we may change Pro features or
                  prices. Price changes follow the store&apos;s rules and take effect only after you
                  are notified.
                </li>
              </ul>
            </section>

            <section id="printing-exports" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">5. 3D printing and exports</h2>
              <p className="mt-3">
                Chisel 3D can export files and send prints to printers on your local network. Check
                every design, slice and printer setting before printing. We are not responsible for
                failed prints, wasted material, or damage to printers or property, and designs made
                with the app are not certified for safety-critical use.
              </p>
            </section>

            <section id="no-warranty" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">6. No warranty</h2>
              <p className="mt-3">
                Chisel 3D is provided &quot;as is&quot; and &quot;as available&quot;. To the extent
                the law allows, we disclaim all warranties, including fitness for a particular
                purpose, accuracy of geometry or measurements, and uninterrupted or error-free
                operation. Nothing here limits rights you have under consumer law that cannot be
                excluded.
              </p>
            </section>

            <section id="liability" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">7. Limitation of liability</h2>
              <p className="mt-3">
                To the extent the law allows, ShubriAI is not liable for indirect, incidental or
                consequential loss, or for loss of data or profits. Our total liability for any
                claim is limited to the amount you paid for Chisel 3D in the 12 months before the
                claim. Nothing here limits our liability for death or personal injury caused by our
                negligence, for fraud, or for anything else that cannot be limited by law.
              </p>
            </section>

            <section id="ending-terms" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">8. Ending these terms</h2>
              <p className="mt-3">
                You may stop using the app at any time by uninstalling it (cancel any subscription
                in your store account first). We may end your licence if you break these terms.
              </p>
              <p className="mt-3">
                We may release updates and may stop supporting older app versions or older operating
                systems. Install updates when offered; an old version may stop working correctly.
              </p>
            </section>

            <section id="governing-law" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">9. Governing law</h2>
              <p className="mt-3">
                These terms are governed by the laws of India, without affecting mandatory consumer
                protection law where you live.
              </p>
            </section>

            <section id="terms-changes" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">10. Changes to these terms</h2>
              <p className="mt-3">
                We will post changes on this page and update the effective date. Continuing to use
                the app after a change means you accept the new terms.
              </p>
            </section>

            <section id="indemnity" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">11. Indemnity</h2>
              <p className="mt-3">
                To the extent the law allows, you agree to cover ShubriAI&apos;s reasonable losses
                and legal costs from claims caused by your breach of these terms or your deliberate
                misuse of the app. This does not apply to claims caused by our own negligence,
                breach or violation of law, and it is limited wherever consumer law restricts it.
              </p>
            </section>

            <section id="general" className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white">12. General</h2>
              <p className="mt-3">
                If a court finds any part of these terms unenforceable, that part is changed only as
                much as needed and the rest stays in effect. These terms and the{' '}
                <Link to="/chisel3d/privacy" className="text-cyan-300 hover:underline">
                  Privacy Policy
                </Link>{' '}
                are the whole agreement between you and ShubriAI about Chisel 3D.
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
              <Link to="/chisel3d/privacy" className="font-medium text-cyan-300 hover:underline">
                Read Chisel 3D Privacy Policy →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
});

ChiselTermsPage.displayName = 'ChiselTermsPage';
