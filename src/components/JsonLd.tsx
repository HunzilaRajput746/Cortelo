import React from "react";
import { FOUNDER_DATA } from "@/lib/agencyData";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": "https://cortelo.tech/#organization",
        "name": "Cortelo",
        "alternateName": ["Cortelo Software Company", "Cortelo Systems", "Cortelo Studio", "Cortelo AI"],
        "description": "Software company and AI engineering studio building custom software, autonomous AI agents, enterprise CRMs, self-hosted VPS infrastructure, and full-stack web & mobile platforms. Founded by Hunzila Nisar (Hunzila Rajput) and Mahreen Hashir.",
        "url": "https://cortelo.tech",
        "logo": "https://cortelo.tech/assets/brand/cortelo-logo-dark.png",
        "image": "https://cortelo.tech/assets/brand/cortelo-og-image.png",
        "email": FOUNDER_DATA.agencyEmail,
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "sales",
          "email": FOUNDER_DATA.agencyEmail,
          "url": "https://cortelo.tech/contact",
        },
        "knowsAbout": [
          "Custom Software Development",
          "Artificial Intelligence Engineering",
          "Autonomous AI Agents",
          "Enterprise CRM Architecture",
          "Full-Stack Web and Mobile Development",
          "n8n Workflow Automation",
          "Private LLM Deployment",
          "Custom Machine Learning & Deep Learning Solutions",
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Cortelo Software & AI Engineering Services",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom AI Agents & Autonomous Workflows", "url": "https://cortelo.tech/services/ai-agents" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom CRM & Agency Management Software", "url": "https://cortelo.tech/services/crm-architecture" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Machine Learning & Deep Learning Solutions", "url": "https://cortelo.tech/services/custom-models" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Self-Hosted n8n Workflow Automation", "url": "https://cortelo.tech/services/workflow-automation" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Full-Stack Web & Mobile Software Development", "url": "https://cortelo.tech/services/fullstack-platforms" } },
          ],
        },
        "sameAs": [
          FOUNDER_DATA.companyLinkedinUrl,
          FOUNDER_DATA.githubUrl,
          FOUNDER_DATA.portfolioUrl,
        ],
        "founder": {
          "@id": "https://cortelo.tech/team/hunzila-nisar#person",
        },
      },
      {
        "@type": "Person",
        "@id": "https://cortelo.tech/team/hunzila-nisar#person",
        "name": FOUNDER_DATA.name,
        "alternateName": [FOUNDER_DATA.alias, "devhunzila", "Hunzila Nisar AI"],
        "jobTitle": FOUNDER_DATA.title,
        "url": "https://cortelo.tech/team/hunzila-nisar",
        "image": "https://cortelo.tech/assets/team/hunzila_nisar_v2.jpg",
        "email": FOUNDER_DATA.email,
        "worksFor": {
          "@id": "https://cortelo.tech/#organization",
        },
        "sameAs": [
          FOUNDER_DATA.portfolioUrl,
          FOUNDER_DATA.linkedinUrl,
          FOUNDER_DATA.githubUrl,
          FOUNDER_DATA.fiverrUrl,
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://cortelo.tech/#website",
        "url": "https://cortelo.tech",
        "name": "Cortelo — AI systems and software engineering studio",
        "publisher": {
          "@id": "https://cortelo.tech/#organization",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
