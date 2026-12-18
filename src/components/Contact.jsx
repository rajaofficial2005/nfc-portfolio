import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  MessageCircle,
  Copy,
  Check,
  UserPlus,
  Share2,
  QrCode,
  Send,
  Globe as GlobeIcon,
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { portfolioData } from '../data/portfolioData';
import { copyToClipboard, getPublicPortfolioUrl } from '../utils/share';

export default function Contact({ onSaveContact, onShare, onOpenQr, onNotify }) {
  const { profile, contact } = portfolioData;
  const [copiedKey, setCopiedKey] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const liveUrl = getPublicPortfolioUrl(profile.portfolioUrl);

  const whatsappBase = `https://wa.me/${contact.whatsappNumber}`;
  const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(contact.whatsappPrefill)}`;

  const handleCopy = async (key, value, label) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      onNotify?.(`${label} copied to clipboard`);
      setTimeout(() => setCopiedKey(''), 2000);
    }
  };

  const handleDirectWhatsApp = (e) => {
    e.preventDefault();
    const composed = senderMessage.trim()
      ? `Hi Rajaram, I'm ${senderName.trim() || 'a connection from your digital portfolio'}. ${senderMessage.trim()}`
      : contact.whatsappPrefill;
    window.open(`${whatsappBase}?text=${encodeURIComponent(composed)}`, '_blank', 'noopener,noreferrer');
  };

  const handleDirectEmail = () => {
    const subject = `Connecting via Digital Portfolio — ${senderName.trim() || 'Inquiry'}`;
    const body =
      senderMessage.trim() ||
      `Hello ${profile.firstName},\n\nI connected via your digital portfolio and would like to discuss...`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      copyValue: contact.email,
      icon: Mail,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phoneRaw}`,
      copyValue: contact.phoneRaw,
      icon: Phone,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: contact.linkedinDisplay,
      href: contact.linkedin,
      copyValue: contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: contact.githubDisplay,
      href: contact.github,
      copyValue: contact.github,
      icon: Github,
      external: true,
    },
    {
      key: 'website',
      label: 'Website',
      value: contact.websiteDisplay,
      href: contact.website,
      copyValue: contact.website,
      icon: Globe,
      external: true,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-14 pb-28 sm:py-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <span className="section-kicker">Instant Connect</span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Digital Card &amp; Direct Channels
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Save my contact card directly to your phone, scan the QR code, or start a conversation in one tap.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Channels + Message Composer */}
          <div className="space-y-6 lg:col-span-7">
            {/* Primary WhatsApp Highlight Banner */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 via-emerald-500/5 to-transparent p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-xs text-emerald-300/90 sm:text-sm">
                    Fastest channel for partnerships, speaking &amp; advisory
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-emerald-500/20 px-3.5 py-2 text-xs font-semibold text-emerald-300">
                Message Now
              </span>
            </a>

            {/* Contact Grid */}
            <div className="grid gap-3 sm:grid-cols-2">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 transition hover:border-blue-500/40"
                  >
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          {item.label}
                        </span>
                        <span className="block truncate text-sm font-medium text-zinc-100 hover:text-blue-400">
                          {item.value}
                        </span>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.copyValue, item.label)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:border-blue-500/40 hover:text-white"
                      title={`Copy ${item.label}`}
                      aria-label={`Copy ${item.label}`}
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Direct Dispatch Message Box */}
            <form
              onSubmit={handleDirectWhatsApp}
              className="glass-card rounded-3xl p-6"
            >
              <h3 className="font-display text-lg font-semibold text-white">
                Send a Quick Introduction
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Compose a note and send directly via WhatsApp or your Email client.
              </p>

              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name / Organization"
                  className="w-full rounded-xl border border-white/10 bg-[#141418] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-blue-500"
                />
                <textarea
                  rows={3}
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Hi Rajaram, great meeting you! Let's connect regarding..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#141418] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-blue-500"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button type="submit" className="btn-primary flex-1 sm:flex-initial">
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleDirectEmail}
                  className="btn-glass flex-1 sm:flex-initial"
                >
                  <Mail className="h-4 w-4 text-blue-400" />
                  Send via Email
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Interactive Digital Card & Live QR Code */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GlobeIcon className="h-4 w-4 text-blue-400" />
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-300">
                    Scan &amp; Connect
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenQr}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
                >
                  <QrCode className="h-3.5 w-3.5 text-blue-400" />
                  Enlarge
                </button>
              </div>

              {/* Scannable QR Code Container */}
              <div className="mt-6 flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
                <div className="rounded-2xl bg-white p-3.5 shadow-xl">
                  <QRCodeCanvas
                    value={liveUrl}
                    size={168}
                    bgColor="#FFFFFF"
                    fgColor="#101010"
                    level="M"
                  />
                </div>
                <p className="mt-4 font-display text-base font-semibold text-white">
                  {profile.fullName}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">{profile.roleTitle}</p>
                <p className="mt-2 max-w-full truncate font-mono text-[11px] text-blue-400">
                  {liveUrl}
                </p>
              </div>

              {/* Card Action Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={onSaveContact} className="btn-primary w-full">
                  <UserPlus className="h-4 w-4" />
                  Save Contact
                </button>
                <button type="button" onClick={onShare} className="btn-glass w-full">
                  <Share2 className="h-4 w-4 text-blue-400" />
                  Share Link
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('portfolioUrl', liveUrl, 'Portfolio URL')}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
              >
                {copiedKey === 'portfolioUrl' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>URL Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-blue-400" />
                    <span>Copy Portfolio URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
