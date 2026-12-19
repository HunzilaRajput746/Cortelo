"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { FOUNDER_DATA } from "@/lib/agencyData";
import { useAgencyShell } from "./ClientShell";
import VideoGround from "./VideoGround";

export default function FinalCTA() {
  const { openDrawer } = useAgencyShell();

  return (
    <section aria-labelledby="cta-h" className="py-12 md:py-18">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-l)] border border-[var(--line)] px-6 py-12 md:px-11 md:py-18">
          {/* client slot: /assets/videos/cortelo/closing.mp4 */}
          <VideoGround slot="closing" className="absolute inset-0 -z-20" opacity={0.45} />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--overlay-soft)_0%,var(--overlay-strong)_75%)]" />

          <div className="mx-auto max-w-[760px] text-center">
            <p className="eyebrow mb-4 justify-center">Next step</p>
            <h2 id="cta-h" className="display text-[24px] sm:text-[36px] lg:text-[45px]">
              Tell us what you want <span className="serif-accent text-[var(--accent)]">running</span> by next quarter.
            </h2>
            <p className="lede mx-auto mt-4 max-w-[475px]">
              A 15-minute call with a founder. You leave with a scope, a stack and a price, whether you hire us or not.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
              <button onClick={() => openDrawer("15-Min Discovery Call")} className="btn btn-primary !min-h-[42px] w-full !px-5 text-[13px] sm:w-auto">
                Book a 15-minute call <ArrowRight className="h-4 w-4" />
              </button>
              <a href={`mailto:${FOUNDER_DATA.agencyEmail}`} className="btn btn-ghost !min-h-[42px] w-full !px-5 text-[13px] sm:w-auto">
                {FOUNDER_DATA.agencyEmail}
              </a>
            </div>
            <p className="mt-6 text-[13px] text-[var(--text-faint)]">
              More free tools: invoice generator, meeting cost and AI tool ROI calculators —{" "}
              <a href="https://tools.cortelo.tech/calculators/" className="underline hover:text-[var(--text)]">
                tools.cortelo.tech/calculators
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
