import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-kicker">Featured Initiatives</span>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Ventures, Platforms &amp; Digital Builds
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : 'border border-white/10 bg-white/[0.04] text-zinc-400 hover:border-blue-500/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Visual Cover */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#0B0D12]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#101010]/85 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                  {project.year}
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-white transition group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-blue-500/50 hover:bg-blue-600 hover:text-white"
                    aria-label={`Open ${project.title}`}
                    title={`Visit ${project.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                {project.highlights && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] px-3 py-2 text-xs text-blue-200">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span>{project.highlights}</span>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    <span>Explore Live Initiative</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
