import React from 'react';
import {
  Download,
  Mail,
  UserPlus,
  MapPin,
  Share2,
  QrCode,
  Linkedin,
  MessageCircle,
  Sparkles,
  BadgeCheck,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onSaveContact, onShare, onOpenQr, onNotify }) {
  const { profile, contact, metrics } = portfolioData;

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <section id="top" className="relative pt-8 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          {/* Subtle Ambient Glows Inside Executive Card */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Profile Photo Column (First on Mobile for Instant Recognition) */}
            <div className="flex flex-col items-center lg:order-2 lg:col-span-4">
              <div className="relative">
                {/* Animated Blue Halo */}
                <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-tr from-blue-600 via-sky-400 to-blue-900 opacity-50 blur-md" />
                <div className="relative h-44 w-44 overflow-hidden rounded-[1.75rem] border border-blue-400/35 bg-[#141720] shadow-2xl sm:h-56 sm:w-56">
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.fullName} — Executive Portrait`}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                {/* Verified Profile Chip */}
                <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-blue-500/40 bg-[#10131C]/95 px-3.5 py-1.5 text-[11px] font-medium text-blue-300 shadow-lg backdrop-blur-md">
                  <BadgeCheck className="h-3.5 w-3.5 text-blue-400" />
                  <span>Verified Executive Profile</span>
                </div>
              </div>
            </div>

            {/* Executive Identity Content */}
            <div className="text-center lg:order-1 lg:col-span-8 lg:text-left">
              <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {profile.availabilityBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" />
                  {profile.location}
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {profile.fullName}
              </h1>

              <p className="mt-3 bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500 bg-clip-text font-display text-base font-semibold text-transparent sm:text-xl">
                {profile.headline}
              </p>
              {profile.subHeadline && (
                <p className="mt-1.5 font-mono text-xs tracking-wide text-zinc-400 sm:text-sm">
                  {profile.subHeadline}
                </p>
              )}

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base lg:mx-0">
                {profile.shortIntro}
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <button type="button" onClick={onSaveContact} className="btn-primary w-full sm:w-auto">
                  <UserPlus className="h-4 w-4" />
                  Save Contact
                </button>

                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  onClick={() => onNotify?.('Downloading Resume PDF...')}
                  className="btn-glass w-full sm:w-auto"
                >
                  <Download className="h-4 w-4 text-blue-400" />
                  Download Resume
                </a>

                <a href="#contact" className="btn-glass w-full sm:w-auto">
                  <Mail className="h-4 w-4 text-blue-400" />
                  Contact Me
                </a>
              </div>

              {/* Instant Connect Shortcuts */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/25 bg-blue-500/10 px-3.5 py-2 text-xs font-medium text-blue-300 transition hover:border-blue-400/50 hover:bg-blue-500/20"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>

                <button
                  type="button"
                  onClick={onOpenQr}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-blue-400/40 hover:text-white"
                >
                  <QrCode className="h-3.5 w-3.5 text-blue-400" />
                  QR Code
                </button>

                <button
                  type="button"
                  onClick={onShare}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-blue-400/40 hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5 text-blue-400" />
                  Share Card
                </button>
              </div>
            </div>
          </div>

          {/* Executive Metrics Strip */}
          <div className="relative mt-10 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-4 sm:gap-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.025] px-4 py-3.5 text-center transition hover:border-blue-500/30 sm:text-left"
              >
                <div className="flex items-center justify-center gap-1.5 font-display text-2xl font-bold text-white sm:justify-start sm:text-3xl">
                  <span>{metric.value}</span>
                  <Sparkles className="h-3.5 w-3.5 text-blue-400 opacity-75" />
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
