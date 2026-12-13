import { observer } from 'mobx-react-lite';
import { ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import { ShubriLogo } from './ShubriLogo';

export const HeroSection = observer(function HeroSection() {
  const { navigationStore } = useStores();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            Universal Intelligence
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Focused AI software &{' '}
            <span className="text-shubri-gradient">tailored language models.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            ShubriAI is an independent engineering startup building practical AI-driven
            applications and custom Small &amp; Large Language Models (SLMs &amp; LLMs) shaped
            around real domain needs. We combine deep craft across AI systems, native mobile
            engineering, and modern frontend architecture—shipping tools that respect both
            precision and user privacy.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigationStore.navigateToSection('chisel3d')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 cursor-pointer"
            >
              Explore Chisel 3D
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigationStore.navigateToSection('expertise')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              Our Capabilities
            </button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-800/80 pt-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Models</p>
              <p className="mt-1 text-sm font-semibold text-slate-100">Custom SLMs &amp; LLMs</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Flagship App</p>
              <p className="mt-1 text-sm font-semibold text-cyan-300">Chisel 3D CAD</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Ethos</p>
              <p className="mt-1 text-sm font-semibold text-slate-100">Offline &amp; Private</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center text-center">
              <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090C12] p-3 shadow-inner">
                <img
                  src="/shubri-logo-original.png"
                  alt="ShubriAI Universal Intelligence brand emblem"
                  className="h-52 w-52 rounded-xl object-cover sm:h-60 sm:w-60"
                />
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-300">
                <ShubriLogo variant="mark" className="scale-50 -my-3 -mx-2" />
                <span>Vector Brand System · Built for Precision</span>
              </div>

              <div className="mt-5 grid w-full grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <Cpu className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-white">Tailored AI</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    SLM &amp; LLM pipelines tuned to domain constraints
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <Layers className="h-4 w-4 text-purple-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-white">Chisel 3D</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Offline B-rep CAD for S Pen &amp; touch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
