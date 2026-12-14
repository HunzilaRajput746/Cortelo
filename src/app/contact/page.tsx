import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FOUNDER_DATA } from "@/lib/agencyData";
import { ContactCallCard } from "@/components/BookButton";
import { SendBrief } from "@/components/ProjectDrawer";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Cortelo — Start an AI or Custom Software Project",
  description:
    "Contact Cortelo (hunzila@cortelo.tech) or founders Hunzila Nisar (Hunzila Rajput) and Mahreen Hashir to build custom AI systems, CRMs, or full-stack software.",
  path: "/contact",
  keywords: ["Contact Cortelo", "hire AI development company", "custom CRM quote", "hunzila@cortelo.tech"],
});

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <div className="relative z-10">
      <StructuredData data={breadcrumb} />
      <section className="pt-36 pb-14">
        <div className="wrap" data-enter>
          <p className="eyebrow mb-5">Contact</p>
          <h1 className="display max-w-[855px] text-[34px] sm:text-[49px] lg:text-[64px]">
            Tell us what you <span className="serif-accent text-[var(--accent)]">want built.</span>
          </h1>
          <p className="lede mt-6 max-w-[532px]">A founder reads every message and replies within one working day.</p>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="card p-7 md:p-10">
            <h2 className="mb-8 text-[24px] font-medium tracking-[-0.025em]">Send a message</h2>
            <SendBrief kind="contact" />
          </div>

          <div className="space-y-4">
            <ContactCallCard />

            <a href={`mailto:${FOUNDER_DATA.email}`} className="card card-link group flex items-start gap-5 p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-m)] border border-[var(--line)] bg-[var(--surface2)] text-[var(--accent)]">
                <Mail className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-[19px] font-medium">Direct Email — Briefs &amp; Inquiries</span>
                <span className="mt-1 block text-[15px] text-[var(--text-muted)]">{FOUNDER_DATA.email}</span>
              </span>
              <ArrowUpRight className="mt-1 h-5 w-5 text-[var(--text-faint)] transition-colors group-hover:text-[var(--accent)]" />
            </a>

            <div className="card flex items-start gap-5 p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-m)] border border-[var(--line)] bg-[var(--surface2)] text-[var(--accent)]">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[19px] font-medium">Punjab, Pakistan</span>
                <span className="mt-1 block text-[15px] text-[var(--text-muted)]">Working remotely with teams worldwide, on Pakistan time (UTC+5).</span>
              </span>
            </div>

            <div className="card p-7">
              <p className="text-[14px] text-[var(--text-faint)]">Elsewhere</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {[
                  ["Portfolio", FOUNDER_DATA.portfolioUrl],
                  ["GitHub", FOUNDER_DATA.githubUrl],
                  ["LinkedIn", FOUNDER_DATA.linkedinUrl],
                  ["Fiverr", FOUNDER_DATA.fiverrUrl],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link-draw text-[15px]">
                    {label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
