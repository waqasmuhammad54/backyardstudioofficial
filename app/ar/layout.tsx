import type { Metadata } from "next";
import "../globals.css";
import CustomCursor from "@/components/shared/CustomCursor";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import DeferredAnalytics from "@/components/analytics/DeferredAnalytics";
import { CLIENTS } from "@/lib/clients";
// Single source of truth. This file used to hold two hand-copied sameAs arrays
// that had drifted out of sync with the EN site and with each other.
import { BRAND_SAME_AS } from "@/lib/structuredData";
import ArNavbar from "@/components/layout/ArNavbar";
import ArFooter from "@/components/layout/ArFooter";
import ContactIntentTracker from "@/components/analytics/ContactIntentTracker";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-MES1TPW4VC";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.backyardstudioofficial.com"),
  title: {
    default: "أفضل شركة إنتاج فيديو في دبي | باكيارد ستوديو أوفيشيال",
    template: "%s | باكيارد ستوديو",
  },
  description: "شركة الإنتاج الإبداعي الرائدة في دبي والإمارات. تصوير فيديو احترافي، تصوير الأعراس، إنتاج المحتوى الرقمي، تصوير بالطائرة المسيّرة عبر جميع إمارات الدولة.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ar",
    languages: {
      "en":        "https://www.backyardstudioofficial.com",
      "ar":        "https://www.backyardstudioofficial.com/ar",
      "ru":        "https://www.backyardstudioofficial.com/ru",
      "zh":        "https://www.backyardstudioofficial.com/zh",
      "x-default": "https://www.backyardstudioofficial.com",
    },
  },
  openGraph: {
    title:       "أفضل شركة إنتاج فيديو في دبي | باكيارد ستوديو أوفيشيال",
 description: "شركة الإنتاج الإبداعي الرائدة في دبي والإمارات. تصوير فيديو احترافي، تصوير الأعراس، محتوى رقمي، طائرات مسيّرة. أكثر من 2,400 مشروع.",
    url:         "https://www.backyardstudioofficial.com/ar",
    locale:      "ar_AE",
    type:        "website",
    siteName:    "باكيارد ستوديو أوفيشيال",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "باكيارد ستوديو أوفيشيال — دبي" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "أفضل شركة إنتاج فيديو في دبي | باكيارد ستوديو أوفيشيال",
 description: "الإنتاج الإبداعي الرائد في دبي. أكثر من 2,400 مشروع. خدمة تصوير جوي.",
    images:      ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const LOCAL_BUSINESS_AR = {
  "@context":     "https://schema.org",
  "@type":        ["LocalBusiness", "ProfessionalService"],
  "@id":          "https://www.backyardstudioofficial.com/ar/#localbusiness",
  "parentOrganization": { "@id": "https://www.backyardstudioofficial.com/#organization" },
  "name":         "باكيارد ستوديو أوفيشيال",
  "legalName":    "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"Backyard Studio Official",
  "url":          "https://www.backyardstudioofficial.com/ar",
  "telephone":    "+971-58-588-2685",
  "email":        "info@backyardstudioofficial.com",
  "address": {
    "@type":           "PostalAddress",
    "addressLocality": "دبي",
    "addressRegion":   "Dubai",
    "addressCountry":  "AE",
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 25.1143681, "longitude": 55.1933646 },
  "hasMap": "https://maps.google.com/?cid=5027158334939770142",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "21:00",
    },
  ],
  "priceRange": "AED 2,500 – AED 500,000+",
  "image": [
    "https://www.backyardstudioofficial.com/images/cover.webp",
    "https://www.backyardstudioofficial.com/logo-black.png",
  ],
  "areaServed": ["Dubai", "Abu Dhabi", "Al Ain", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
  "description":
    "شركة إنتاج إبداعي في دبي والإمارات لتصوير الفيديو الاحترافي وتصوير الأعراس ومحتوى وسائل التواصل الاجتماعي والفعاليات والأفلام المؤسسية.",
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "فهد إقبال بط",   "jobTitle": "المؤسس والرئيس التنفيذي" },
    { "@type": "Person", "name": "سيد مظهر زيدي",  "jobTitle": "الشريك المؤسس والمدير الإبداعي", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
};

const ORGANIZATION_AR = {
  "@context":    "https://schema.org",
  "@type":       ["Organization", "ProfessionalService"],
  "@id":         "https://www.backyardstudioofficial.com/#organization",
  "name":        "باكيارد ستوديو أوفيشيال",
  "legalName":   "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"Backyard Studio Official",
  "url":         "https://www.backyardstudioofficial.com",
  "logo": {
    "@type":  "ImageObject",
    "url":    "https://www.backyardstudioofficial.com/logo-black.png",
    "width":  2475,
    "height": 3114,
  },
  "foundingDate": "2019",
  "contactPoint": {
    "@type":             "ContactPoint",
    "telephone":         "+971-58-588-2685",
    "email":             "info@backyardstudioofficial.com",
    "contactType":       "customer service",
    "availableLanguage": ["Arabic", "English", "Urdu", "Hindi", "Tagalog", "Russian", "Chinese"],
    "areaServed":        "AE",
  },
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "فهد إقبال بط",  "jobTitle": "المؤسس والرئيس التنفيذي" },
    { "@type": "Person", "name": "سيد مظهر زيدي", "jobTitle": "الشريك المؤسس والمدير الإبداعي", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
  // Named clients — same entity data as the EN schema so Google and LLMs
  // recognise one business across all language versions.
  "client": CLIENTS.map((c) => ({
    "@type": "Organization",
    "name": c.name,
    ...(c.website ? { "url": c.website } : {}),
  })),
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* Cairo font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
      {/* LocalBusiness schema — Arabic locale entity signals */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_AR) }}
      />

      {/* Organization schema — Knowledge Panel + AI Overview entity */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_AR) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#d4a017] focus:text-black focus:text-xs focus:font-bold"
      >
        تخطي إلى المحتوى الرئيسي
      </a>

      <CustomCursor />

      <div
        dir="rtl"
        lang="ar"
        style={{
          fontFamily:     "Cairo, sans-serif",
          minHeight:      "100vh",
          display:        "flex",
          flexDirection:  "column",
        }}
      >
        <ArNavbar />
        <main id="main-content" style={{ flex: 1, paddingTop: "80px" }}>{children}</main>
        <ArFooter />
      </div>

      <WhatsAppButton />

      {GA_ID ? <DeferredAnalytics measurementId={GA_ID} /> : null}
      <ContactIntentTracker />
      </body>
    </html>
  );
}
