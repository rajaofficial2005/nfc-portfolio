import React, { useState } from 'react';
import { Menu, X, QrCode, Share2, UserPlus, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onSaveContact, onShare, onOpenQr }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#101010]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand / Identity Badge */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${profile.fullName} Home`}
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/35 bg-gradient-to-br from-blue-600/25 to-slate-900 font-display text-sm font-bold tracking-wider text-white shadow-glow transition group-hover:border-blue-400">
            {profile.initials}
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500" />
            </span>
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold text-white sm:text-base">
              {profile.fullName}
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-blue-400">
              <Sparkles className="h-3 w-3" />
              Digital Identity
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Quick Utilities */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
            title="Show QR Code"
            aria-label="Show QR Code"
          >
            <QrCode className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onShare}
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400 sm:inline-flex"
            title="Share Portfolio"
            aria-label="Share Portfolio"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onSaveContact}
            className="hidden items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-500 sm:inline-flex"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Save Contact
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.06] bg-[#121216]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-blue-500/40 hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
