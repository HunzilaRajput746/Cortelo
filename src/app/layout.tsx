import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import ClientShell from "@/components/ClientShell";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://cortelo.tech"),
  alternates: {
    canonical: "./",
  },
  title: "Cortelo — AI Software Company, Custom CRMs & Engineering Studio",
  description:
    "Cortelo (Cortelo Systems) is a software company and AI engineering studio specializing in custom software, enterprise CRMs, autonomous AI agents, and full-stack platforms. Led by Hunzila Nisar (Hunzila Rajput) & Mahreen Hashir.",
  keywords: [
    "Cortelo",
    "Cortelo software company",
    "Cortelo tech company",
    "Cortelo Systems",
    "Cortelo AI",
    "Cortelo Studio",
    "software company",
    "AI software company",
    "custom software development company",
    "Hunzila Nisar",
    "Hunzila Rajput",
    "devhunzila",
    "Mahreen Hashir",
    "AI automation agency",
    "custom AI development",
    "custom CRM development",
    "autonomous agents",
    "machine learning studio",
    "full-stack AI systems",
  ],
  authors: [
    { name: "Hunzila Nisar (Hunzila Rajput)", url: "https://devhunzila.site" },
    { name: "Mahreen Hashir", url: "https://cortelo.tech/team/mahreen-hashir" },
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Cortelo — AI Software Company & Engineering Studio",
    description: "Software company building custom AI systems, enterprise CRMs & full-stack software with 100% IP ownership.",
    url: "https://cortelo.tech",
    siteName: "Cortelo",
    images: [
      {
        url: "/assets/brand/cortelo-og-image.png",
        width: 1200,
        height: 630,
        alt: "Cortelo AI Software Company & Engineering Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortelo — AI Software Company & Engineering Studio",
    description: "Custom software, AI agents, enterprise CRMs & full-stack engineering led by Hunzila Nisar (Hunzila Rajput) & Mahreen Hashir.",
    images: ["/assets/brand/cortelo-og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${geist.variable} ${geistMono.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-7962594634891017" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('cortelo-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased bg-[var(--bg)] text-[var(--text)]">
        <a href="#main" className="skip-link">Skip to content</a>
        <ClientShell><JsonLd />{children}</ClientShell>
      </body>
    </html>
  );
}
