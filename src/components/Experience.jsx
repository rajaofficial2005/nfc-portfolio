import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <span className="section-kicker">Career Trajectory</span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Leadership &amp; Ecosystem Experience
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Driving measurable startup growth, institutional incubation, and enterprise digital transformation.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-blue-500/60 before:via-blue-500/20 before:to-transparent md:before:block">
          {experience.map((item) => (
            <article
              key={item.id}
              className="glass-card glass-card-hover relative rounded-3xl p-6 sm:p-8 md:ml-12"
            >
              {/* Timeline Node on Desktop */}
              <span className="absolute -left-[2.95rem] top-9 hidden h-4 w-4 rounded-full border-2 border-blue-400 bg-[#101010] shadow-glow md:block" />

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                    <Briefcase className="h-3 w-3" />
                    {item.type}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {item.designation}
                  </h3>
                  <p className="mt-1 text-base font-medium text-blue-400">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-zinc-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-zinc-200">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12">
                {/* Core Responsibilities */}
                <div className="lg:col-span-7">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quantified Achievements */}
                <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-4 lg:col-span-5">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                    Impact &amp; Achievements
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-200">
                    {item.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
