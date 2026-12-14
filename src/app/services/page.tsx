import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceGroups } from "@/components/ServicesGrid";
import { AGENCY_SERVICES } from "@/lib/agencyData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";

export const metadata = buildPageMetadata({
  title: "Services — Custom AI Systems, Machine Learning & Software | Cortelo",
  description:
    "AI voice agents, RAG assistants, private LLMs, MCP integrations, custom ML & deep learning models, CRMs, web and mobile apps, and n8n automation by Cortelo.",
  path: "/services",
  keywords: [
    "Cortelo services",
    "AI software development",
    "custom machine learning solutions",
    "custom deep learning solutions",
    "custom CRM software",
    "n8n workflow automation",
  ],
});

export default function ServicesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cortelo Software & AI Engineering Services",
    itemListElement: AGENCY_SERVICES.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: s.title,
      url: `https://cortelo.tech/services/${s.id}`,
    })),
  };

  return (
    <div className="relative z-10">
      <StructuredData data={[breadcrumb, catalogSchema]} />
      <section className="pt-28 pb-10">
        <div className="wrap" data-enter>
          <p className="eyebrow mb-5">Services</p>
          <h1 className="display max-w-[920px] text-[28px] sm:text-[38px] lg:text-[48px]">
            {AGENCY_SERVICES.length} services, <span className="serif-accent text-[var(--accent)]">one studio</span> that ships them.
          </h1>
          <p className="lede mt-4 max-w-[580px]">
            From AI voice agents and face recognition to custom models, private LLMs and the apps around them. Select any
            service to start a conversation about it.
          </p>
        </div>
      </section>

      <section aria-label="Service catalogue" className="pb-24">
        <div className="wrap">
          <ServiceGroups detailed />
        </div>
      </section>

      <section aria-labelledby="audit-h" className="pb-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 rounded-[var(--radius-l)] border border-[var(--line)] p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 id="audit-h" className="text-[28px] font-medium tracking-[-0.03em]">Not sure which one you need?</h2>
              <p className="mt-2 max-w-[520px] text-[15px] text-[var(--text-muted)]">
                Tell us the problem. We will tell you which of these fits, what it costs and how long it takes.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Describe your problem <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
