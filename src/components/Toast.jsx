import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-blue-500/40 bg-[#141722]/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-xl md:bottom-6"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
      <span>{message}</span>
    </div>
  );
}
