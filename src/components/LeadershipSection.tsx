import { observer } from 'mobx-react-lite';
import { Award, ChevronDown, ChevronUp, Globe2, GraduationCap, MapPin } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import {
  LEADERSHIP_STATS,
  type LeadershipRegion,
} from '../data/siteContent';

const REGION_FILTERS: Array<{ id: LeadershipRegion; label: string }> = [
  { id: 'all', label: 'All Regions' },
  { id: 'australia', label: 'Australia' },
  { id: 'europe', label: 'Europe' },
  { id: 'india', label: 'India' },
];

export const LeadershipSection = observer(function LeadershipSection() {
  const { profileStore } = useStores();

  return (
    <section id="leadership" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <Globe2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              Engineering Pedigree
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Led by seasoned, international builders.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              ShubriAI is founded and guided by principal-level engineering leadership with over
              13 years of hands-on experience shipping global mobile platforms, developer SDKs,
              and autonomous AI infrastructure across Sydney, Salzburg, Aachen, and Bengaluru.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Ex-Canva', 'Ex-BILL', 'Ex-Carl Zeiss', 'Ex-LOOP', 'RWTH Aachen MSc'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {LEADERSHIP_STATS.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4">
                  <p className="text-xl font-bold text-shubri-gradient">{stat.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="glass-card mt-6 rounded-xl p-4 text-xs text-slate-300">
              <div className="flex items-center gap-2 font-semibold text-white">
                <GraduationCap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                Research &amp; Academic Foundations
              </div>
              <p className="mt-2 leading-relaxed">
                MSc in Media Informatics from RWTH Aachen University (Germany), with published
                research on gaze-contingent rendering and multi-modal smart-optics interaction,
                alongside a B.E. in Computer Science (Bengaluru).
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                International Track Record ({profileStore.milestoneCount})
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter experience by region">
                {REGION_FILTERS.map((region) => {
                  const active = profileStore.selectedRegion === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => profileStore.setRegion(region.id)}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                        active
                          ? 'bg-cyan-400 text-slate-950 font-semibold'
                          : 'border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                      }`}
                    >
                      {region.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {profileStore.filteredMilestones.map((milestone) => {
                const isExpanded = profileStore.expandedMilestoneId === milestone.id;
                return (
                  <article
                    key={milestone.id}
                    className="glass-card rounded-2xl p-5 transition"
                    data-testid={`milestone-${milestone.id}`}
                  >
                    <button
                      type="button"
                      onClick={() => profileStore.toggleMilestone(milestone.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                            {milestone.orgTag}
                          </span>
                          <span className="text-xs text-slate-400">{milestone.era}</span>
                        </div>
                        <h3 className="mt-2 text-base font-semibold text-white">
                          {milestone.role}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                          {milestone.location}
                        </p>
                      </div>
                      <span className="mt-1 rounded-lg border border-slate-800 bg-slate-900/70 p-1.5 text-slate-400">
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {milestone.summary}
                    </p>

                    {isExpanded && (
                      <ul
                        className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs text-slate-200"
                        data-testid={`milestone-impact-${milestone.id}`}
                      >
                        {milestone.impact.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <Award
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
