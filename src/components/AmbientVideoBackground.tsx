"use client";

import React from "react";
import VideoGround from "./VideoGround";

/** Fixed, page-wide film behind every page, held down so text always reads. */
export default function AmbientVideoBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[var(--bg)]">
      <VideoGround slot="ambient" className="absolute inset-0" opacity={0.1} lazy={false} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--overlay-mid)_0%,var(--overlay-strong)_72%)]" />
    </div>
  );
}
