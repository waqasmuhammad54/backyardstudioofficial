import type { Metadata } from "next";
import "../globals.css";
import CustomCursor from "@/components/shared/CustomCursor";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import DeferredAnalytics from "@/components/analytics/DeferredAnalytics";
import { CLIENTS } from "@/lib/clients";
// Single source of truth — see the note on BRAND_SAME_AS in lib/structuredData.ts.
import { BRAND_SAME_AS } from "@/lib/structuredData";
import RuNavbar from "@/components/layout/RuNavbar";
import RuFooter from "@/components/layout/RuFooter";
import ContactIntentTracker from "@/components/analytics/ContactIntentTracker";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-MES1TPW4VC";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.backyardstudioofficial.com"),
  title: {
    default: "Лучшая студия видеопроизводства в Дубае | Backyard Studio Official",
    template: "%s | Backyard Studio",
  },
  description: "Профессиональная видеосъёмка и фотография в Дубае и ОАЭ. Корпоративное видео, свадебная съёмка, съёмка мероприятий, контент для соцсетей.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru",
    languages: {
      "en":        "https://www.backyardstudioofficial.com",
      "ar":        "https://www.backyardstudioofficial.com/ar",
      "ru":        "https://www.backyardstudioofficial.com/ru",
      "zh":        "https://www.backyardstudioofficial.com/zh",
      "x-default": "https://www.backyardstudioofficial.com",
    },
  },
  openGraph: {
    title:       "Лучшая студия видеопроизводства в Дубае | Backyard Studio Official",
    description: "Профессиональная видеосъёмка в Дубае и ОАЭ. Корпоративное видео, свадьбы, съёмка мероприятий. Более 2,400 проектов.",
    url:         "https://www.backyardstudioofficial.com/ru",
    siteName:    "Backyard Studio Official",
    locale:      "ru_RU",
    type:        "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Backyard Studio Official — видеопроизводство в Дубае" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Backyard Studio Official — видеопроизводство в Дубае",
    description: "Корпоративное видео, свадьбы, съёмка мероприятий и аэросъёмка. Более 2,400 проектов по всем ОАЭ.",
    images:      ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const LOCAL_BUSINESS_RU = {
  "@context":     "https://schema.org",
  "@type":        ["LocalBusiness", "ProfessionalService"],
  "@id":          "https://www.backyardstudioofficial.com/ru/#localbusiness",
  "parentOrganization": { "@id": "https://www.backyardstudioofficial.com/#organization" },
  "name":         "Backyard Studio Official",
  "legalName":    "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"Бэкъярд Студио",
  "url":          "https://www.backyardstudioofficial.com/ru",
  "telephone":    "+971-58-588-2685",
  "email":        "info@backyardstudioofficial.com",
  "address": {
    "@type":           "PostalAddress",
    "addressLocality": "Дубай",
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
  "description":
    "Профессиональная видеосъёмка и фотография в Дубае. Корпоративное видео, свадебная съёмка, контент для соцсетей, съёмка мероприятий и аэросъёмка.",
  "areaServed": [
    { "@type": "City",              "name": "Дубай"   },
    { "@type": "City",              "name": "Абу-Даби" },
    { "@type": "City",              "name": "Аль-Айн" },
    { "@type": "City",              "name": "Шарджа"  },
    { "@type": "AdministrativeArea","name": "ОАЭ"     },
  ],
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "Фахад Икбал Батт",   "jobTitle": "Основатель и генеральный директор" },
    { "@type": "Person", "name": "Сайед Мазхар Зайди",  "jobTitle": "Сооснователь и креативный директор", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
};

const ORGANIZATION_RU = {
  "@context":     "https://schema.org",
  "@type":        ["Organization", "ProfessionalService"],
  "@id":          "https://www.backyardstudioofficial.com/#organization",
  "name":         "Backyard Studio Official",
  "legalName":    "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"Бэкъярд Студио — продакшн Дубай",
  "url":          "https://www.backyardstudioofficial.com",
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
    "availableLanguage": ["Russian", "English", "Arabic", "Urdu", "Hindi", "Tagalog", "Chinese"],
    "areaServed":        "AE",
  },
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "Фахад Икбал Батт",  "jobTitle": "Основатель и генеральный директор" },
    { "@type": "Person", "name": "Сайед Мазхар Зайди", "jobTitle": "Сооснователь и креативный директор", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
  // Named clients — same entity data as the EN schema so Google and LLMs
  // recognise one business across all language versions.
  "client": CLIENTS.map((c) => ({
    "@type": "Organization",
    "name": c.name,
    ...(c.website ? { "url": c.website } : {}),
  })),
};

export default function RussianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" dir="ltr">
      <head>
        {/* Inter supports Cyrillic */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
      {/* LocalBusiness schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_RU) }}
      />

      {/* Organization schema — Knowledge Panel + AI Overview entity */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_RU) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#d4a017] focus:text-black focus:text-xs focus:font-bold"
      >
        Перейти к основному содержанию
      </a>

      <CustomCursor />

      <div style={{ fontFamily: "Inter, sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <RuNavbar />
        <main id="main-content" style={{ flex: 1, paddingTop: "80px" }}>{children}</main>
        <RuFooter />
      </div>

      <WhatsAppButton />

      {GA_ID ? <DeferredAnalytics measurementId={GA_ID} /> : null}
      <ContactIntentTracker />
      </body>
    </html>
  );
}
