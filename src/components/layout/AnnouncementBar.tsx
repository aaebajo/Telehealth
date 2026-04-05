"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_MESSAGES } from "@/lib/constants";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((i) => (i + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-sage-900 text-cream-100 text-sm py-2 px-4 flex items-center justify-center gap-3 relative">
      <span className="inline-block w-2 h-2 rounded-full bg-brand-cta animate-glow-pulse flex-shrink-0" />
      <p className="text-center font-medium animate-fade-in" key={msgIdx}>
        {ANNOUNCEMENT_MESSAGES[msgIdx]}
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10 transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
