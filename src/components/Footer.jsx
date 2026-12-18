import React from 'react';
import { Globe, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#0C0C0E] pb-24 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <Globe className="h-4 w-4 text-blue-400" />
            <span className="font-display text-sm font-semibold text-white">
              {profile.fullName}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            © {year} {profile.fullName} • {profile.location} • Executive Digital Identity
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5 text-blue-400" />
          Back to Top
        </a>
      </div>
    </footer>
  );
}
