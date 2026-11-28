"use client";

import { usePathname } from "next/navigation";
import DeferredAnalytics from "@/components/analytics/DeferredAnalytics";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/shared/CustomCursor";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import { localBusinessSchema, organizationSchema } from "@/lib/structuredData";

interface EnglishSiteShellProps {
  children: React.ReactNode;
  measurementId: string;
}

export default function EnglishSiteShell({ children, measurementId }: EnglishSiteShellProps) {
  const pathname = usePathname();

  // Admin screens are private application UI. Keep them outside public site
  // chrome, marketing schema and GA without reading request headers on every
  // public page (which would force the whole site through Vercel Functions).
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://www.backyardstudioofficial.com/#website",
            name: "Backyard Studio Official",
            url: "https://www.backyardstudioofficial.com",
            description:
              "Dubai production studio for commercial video, events, weddings, photography, social media and aerial production across all seven UAE emirates.",
            publisher: {
              "@id": "https://www.backyardstudioofficial.com/#organization",
            },
            inLanguage: ["en", "ar", "ru", "zh"],
          }),
        }}
      />

      <CustomCursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
      {measurementId ? <DeferredAnalytics measurementId={measurementId} /> : null}
    </>
  );
}
