import React from 'react';
import { Rocket, Building2, Cpu, GraduationCap, Languages } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Rocket,
  Building2,
  Cpu,
};

export default function About() {
  const { about } = portfolioData;
  const { education } = about;

  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <span className="section-kicker">{about.kicker}</span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {about.title}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Executive Narrative + Education */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {education && (
              <div className="glass-card grid gap-4 rounded-3xl p-6 sm:grid-cols-12 sm:items-center">
                <div className="flex items-start gap-3.5 sm:col-span-8">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                      Education • {education.duration}
                    </span>
                    <h3 className="mt-0.5 font-display text-sm font-semibold text-white sm:text-base">
                      {education.degree}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">{education.institution}</p>
                    <span className="mt-2 inline-block rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                      {education.score}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-3 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    <Languages className="h-3.5 w-3.5 text-blue-400" />
                    <span>Languages</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {education.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-200"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Strategic Pillars */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {about.pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon] || Rocket;
              return (
                <div
                  key={pillar.title}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
