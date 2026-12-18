import React, { useRef } from 'react';
import { X, Download, Copy, Share2, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { portfolioData } from '../data/portfolioData';
import { copyToClipboard, getPublicPortfolioUrl } from '../utils/share';

export default function QrModal({ isOpen, onClose, onShare, onNotify }) {
  const qrContainerRef = useRef(null);
  if (!isOpen) return null;

  const { profile } = portfolioData;
  const liveUrl = getPublicPortfolioUrl(profile.portfolioUrl);

  const handleDownloadQr = () => {
    const canvas = qrContainerRef.current?.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `${profile.firstName}_${profile.lastName}_QR.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify?.('QR Code PNG downloaded');
  };

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(liveUrl);
    if (ok) {
      onNotify?.('Portfolio link copied to clipboard');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-400 transition hover:text-white"
          aria-label="Close QR Modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] text-blue-300">
          <QrCode className="h-3.5 w-3.5 text-blue-400" />
          Executive Portfolio QR
        </div>

        <h3 id="qr-modal-title" className="font-display text-xl font-bold text-white">
          {profile.fullName}
        </h3>
        <p className="mt-1 text-xs text-zinc-400">
          Scan with any smartphone camera to open this digital business card
        </p>

        <div
          ref={qrContainerRef}
          className="mx-auto mt-5 inline-flex rounded-2xl bg-white p-4 shadow-xl"
        >
          <QRCodeCanvas
            value={liveUrl}
            size={210}
            bgColor="#FFFFFF"
            fgColor="#101010"
            level="H"
          />
        </div>

        <p className="mt-3 truncate font-mono text-[11px] text-blue-400">{liveUrl}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleDownloadQr}
            className="btn-glass flex-col gap-1 px-2 py-2.5 text-[11px]"
          >
            <Download className="h-4 w-4 text-blue-400" />
            Save PNG
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="btn-glass flex-col gap-1 px-2 py-2.5 text-[11px]"
          >
            <Copy className="h-4 w-4 text-blue-400" />
            Copy URL
          </button>
          <button
            type="button"
            onClick={onShare}
            className="btn-primary flex-col gap-1 px-2 py-2.5 text-[11px]"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
