import React from 'react';
import { UserPlus, MessageCircle, QrCode, Share2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function MobileActionBar({ onSaveContact, onOpenQr, onShare }) {
  const { contact } = portfolioData;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#101010]/90 px-3 py-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2">
        <button
          type="button"
          onClick={onSaveContact}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-blue-600 py-2 text-[11px] font-semibold text-white shadow-md shadow-blue-600/25 active:scale-95"
        >
          <UserPlus className="h-4 w-4" />
          <span>Save</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/15 py-2 text-[11px] font-semibold text-emerald-300 active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onOpenQr}
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.05] py-2 text-[11px] font-medium text-zinc-200 active:scale-95"
        >
          <QrCode className="h-4 w-4 text-blue-400" />
          <span>QR Code</span>
        </button>

        <button
          type="button"
          onClick={onShare}
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.05] py-2 text-[11px] font-medium text-zinc-200 active:scale-95"
        >
          <Share2 className="h-4 w-4 text-blue-400" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
