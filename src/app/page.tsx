import React from "react";
import { AGENCY_FAQS } from "@/lib/agencyData";
import { buildPageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";

export const metadata = buildPageMetadata({
  title: "Cortelo — AI Software Company, Custom CRMs & Engineering Studio",
  description:
    "Cortelo is a software company building custom software, bespoke AI agents, enterprise CRMs, workflow automation, and full-stack platforms with 100% IP ownership. Led by Hunzila Nisar (Hunzila Rajput) & Mahreen Hashir.",
  path: "/",
  keywords: [
    "Cortelo",
    "Cortelo software company",
    "AI software company",
    "custom CRM development",
    "custom machine learning solutions",
    "custom deep learning solutions",
    "agency automation software",
    "n8n workflow automation",
  ],
});
import HeroConversion from "@/components/HeroConversion";
import StatementCard from "@/components/StatementCard";
import ServicesGrid from "@/components/ServicesGrid";
import ResultsSection from "@/components/ResultsSection";
import ProcessSteps from "@/components/ProcessSteps";
import TeamShowcase from "@/components/TeamShowcase";
import ComparisonTable from "@/components/ComparisonTable";
import TestimonialTicker from "@/components/TestimonialTicker";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AGENCY_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="relative z-10 w-full">
      <StructuredData data={faqSchema} />
      <HeroConversion />
      <StatementCard />
      <ServicesGrid />
      <ResultsSection />
      <ProcessSteps />
      <TeamShowcase />
      <ComparisonTable />
      <TestimonialTicker />
      <FAQSection />
      <FinalCTA />
    </div>
  );
}
