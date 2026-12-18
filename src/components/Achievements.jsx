import React from 'react';
import { Award, BadgeCheck, Mic, Presentation, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryIconMap = {
  Honor: Award,
  Certification: BadgeCheck,
  Speaking: Mic,
  Pitching: Presentation,
};

export default function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <span className="section-kicker">Recognition &amp; Credentials</span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Achievements &amp; Certifications
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            National competition honors, startup pitch showcases, and certified credentials.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => {
            const Icon = categoryIconMap[item.category] || Award;
            return (
              <div
                key={item.id}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                      <Icon className="h-3.5 w-3.5 text-blue-400" />
                      <span>{item.category}</span>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">{item.year}</span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-400">{item.issuer}</p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                {item.credentialUrl && (
                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 transition hover:text-blue-400"
                    >
                      <span>View Highlight / Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
