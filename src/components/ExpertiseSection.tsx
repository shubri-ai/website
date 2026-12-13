import { BrainCircuit, CheckCircle2, LayoutGrid, Smartphone } from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/siteContent';

const ICONS = [BrainCircuit, Smartphone, LayoutGrid];

export function ExpertiseSection() {
  return (
    <section id="expertise" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Quiet craft across AI, mobile, and frontend engineering.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            We prefer measured engineering over hype—combining practical language-model research
            with years of shipping reliable mobile and web software.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EXPERTISE_AREAS.map((area, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <article
                key={area.id}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 to-purple-500/15 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">{area.title}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">{area.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{area.description}</p>

                <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                  {area.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
