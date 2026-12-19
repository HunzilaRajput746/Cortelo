/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // older service links keep working after the catalogue grew
  async redirects() {
    const moved = {
      "ai-automation": "ai-agents",
      "machine-learning": "custom-models",
      "generative-ai": "rag-assistants",
      "web-development": "fullstack-platforms",
      "app-development": "mobile-apps",
      "data-mlops": "data-dashboards",
    };
    const services = Object.entries(moved).map(([from, to]) => ({
      source: `/services/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    }));

    // one public address: www lands on cortelo.tech, same path
    const hosts = ["www.cortelo.tech"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://cortelo.tech/:path*",
      permanent: true,
    }));

    // canonical privacy policy lives at /legal/privacy
    const privacy = [
      "/privacy",
      "/privacy-policy",
    ].map((source) => ({
      source,
      destination: "/legal/privacy",
      statusCode: 301,
    }));

    // legacy blog/tools/solostack URLs pass equity to tools.cortelo.tech
    const legacyTools = [
      {
        source: "/blog/how-to-calculate-freelance-hourly-rate",
        destination: "https://tools.cortelo.tech/calculators/freelance-rate-calculator/",
        statusCode: 301,
      },
      {
        source: "/tools/freelancer-hourly-rate-calculator",
        destination: "https://tools.cortelo.tech/calculators/freelance-rate-calculator/",
        statusCode: 301,
      },
      {
        source: "/tools/freelance-deposit-calculator",
        destination: "https://tools.cortelo.tech/calculators/",
        statusCode: 301,
      },
      {
        source: "/tools/proposal-generator",
        destination: "https://tools.cortelo.tech/workflows/write-proposals-faster-with-ai/",
        statusCode: 301,
      },
      {
        source: "/solostack-ai",
        destination: "https://tools.cortelo.tech/",
        statusCode: 301,
      },
    ];

    return [...hosts, ...services, ...privacy, ...legacyTools];
  },
};

export default nextConfig;

