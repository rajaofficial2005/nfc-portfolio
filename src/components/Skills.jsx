import React from 'react';
import {
  Network,
  Layers,
  Rocket,
  FolderKanban,
  Briefcase,
  TrendingUp,
  Compass,
  Bot,
  Code2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const skillIconMap = {
  Network,
  Layers,
  Rocket,
  Kanban: FolderKanban,
  Briefcase,
  TrendingUp,
  Compass,
  Bot,
};

export default function Skills() {
  const { skills, technicalStack } = portfolioData;

  return (
    <section id="skills" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="section-kicker">Core Capabilities</span>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Strategic &amp; Technical Domains
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Multidisciplinary command across startup incubation, entrepreneurship, AI systems, full-stack development, and IoT.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skillIconMap[skill.icon] || Compass;
            return (
              <div
                key={skill.name}
                style={{ animationDelay: `${index * 60}ms` }}
                className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-5"
              >
                {/* Hover Top Accent Line */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400 group-hover:border-blue-500/30 group-hover:text-blue-300">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-white">
                  {skill.name}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {skill.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-[11px] text-blue-400">{skill.level}</span>
                  <span className="h-1.5 w-12 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full w-full origin-left bg-gradient-to-r from-blue-500 to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Stack & Tools */}
        {technicalStack && (
          <div className="glass-card mt-6 rounded-3xl p-6 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <Code2 className="h-4 w-4 text-blue-400" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-300">
                Technical Stack &amp; Platforms
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {technicalStack.map((group) => (
                <div key={group.group} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    {group.group}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
