"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

export default function CookieNotice() {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const isAccepted = localStorage.getItem("cortelo_privacy_accepted");
    if (!isAccepted) setAccepted(false);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cortelo_privacy_accepted", "true");
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-xs p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line-strong)] backdrop-blur-xl shadow-2xl text-xs space-y-2.5 animate-in slide-in-from-bottom-3">
      <div className="flex items-center justify-between text-[var(--text)] font-bold">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
          <span>Zero-Telemetry Privacy</span>
        </div>
        <button onClick={handleAccept} className="text-[var(--text-faint)] hover:text-[var(--text)] cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-[var(--text-muted)] font-light leading-relaxed">
        We respect your sovereignty. We do not use third-party tracking cookies or sell visitor telemetry.
      </p>
      <button
        onClick={handleAccept}
        className="btn-conversion-primary w-full py-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-bold uppercase tracking-wider text-[11px] transition-all cursor-pointer"
      >
        Acknowledge
      </button>
    </div>
  );
}
