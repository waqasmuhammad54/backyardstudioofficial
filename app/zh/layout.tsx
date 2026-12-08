import type { Metadata } from "next";
import "../globals.css";
import CustomCursor from "@/components/shared/CustomCursor";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import DeferredAnalytics from "@/components/analytics/DeferredAnalytics";
import { CLIENTS } from "@/lib/clients";
// Single source of truth — see the note on BRAND_SAME_AS in lib/structuredData.ts.
import { BRAND_SAME_AS } from "@/lib/structuredData";
import ZhNavbar from "@/components/layout/ZhNavbar";
import ZhFooter from "@/components/layout/ZhFooter";
import ContactIntentTracker from "@/components/analytics/ContactIntentTracker";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-MES1TPW4VC";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.backyardstudioofficial.com"),
  title: {
    default: "迪拜最佳影视制作公司 | Backyard Studio Official",
    template: "%s | Backyard Studio Official",
  },
  description:
 "迪拜及阿联酋领先的影视制作公司。专业视频拍摄、婚礼摄影、企业影片、活动拍摄、社交媒体内容。已完成超过2,400个项目。提供航拍服务。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh",
    languages: {
      "en":        "https://www.backyardstudioofficial.com",
      "ar":        "https://www.backyardstudioofficial.com/ar",
      "ru":        "https://www.backyardstudioofficial.com/ru",
      "zh":        "https://www.backyardstudioofficial.com/zh",
      "x-default": "https://www.backyardstudioofficial.com",
    },
  },
  openGraph: {
    title:       "迪拜最佳影视制作公司 | Backyard Studio Official",
 description: "迪拜及阿联酋领先的影视制作公司。超过2,400个项目。提供航拍服务。2小时内免费报价。",
    url:         "https://www.backyardstudioofficial.com/zh",
    locale:      "zh_CN",
    type:        "website",
    siteName:    "Backyard Studio Official",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Backyard Studio Official — 迪拜影视制作" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "迪拜最佳影视制作公司 | Backyard Studio Official",
 description: "迪拜领先制作公司。超过2,400个项目。航拍服务。",
    images:      ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const LOCAL_BUSINESS_ZH = {
  "@context":     "https://schema.org",
  "@type":        ["LocalBusiness", "ProfessionalService"],
  "@id":          "https://www.backyardstudioofficial.com/zh/#localbusiness",
  "parentOrganization": { "@id": "https://www.backyardstudioofficial.com/#organization" },
  "name":         "Backyard Studio Official",
  "legalName":    "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"巴克亚德工作室",
  "url":          "https://www.backyardstudioofficial.com/zh",
  "telephone":    "+971-58-588-2685",
  "email":        "info@backyardstudioofficial.com",
  "address": {
    "@type":           "PostalAddress",
    "addressLocality": "迪拜",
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
    "迪拜专业影视制作公司。企业视频、婚礼摄影、活动拍摄、社交媒体内容制作。",
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "Fahad Iqbal Butt",  "jobTitle": "Founder & CEO" },
    { "@type": "Person", "name": "Syed Mazhar Zaidi", "jobTitle": "Co-Founder & Creative Head", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
};

const ORGANIZATION_ZH = {
  "@context":     "https://schema.org",
  "@type":        ["Organization", "ProfessionalService"],
  "@id":          "https://www.backyardstudioofficial.com/#organization",
  "name":         "Backyard Studio Official",
  "legalName":    "Backyardstudio official For Commercial Photographs Production",
  "alternateName":"巴克亚德工作室 迪拜影视制作",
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
    "availableLanguage": ["Chinese", "English", "Arabic", "Russian", "Urdu", "Hindi", "Tagalog"],
    "areaServed":        "AE",
  },
  "sameAs": BRAND_SAME_AS,
  "founder": [
    { "@type": "Person", "name": "Fahad Iqbal Butt",  "jobTitle": "Founder & CEO" },
    { "@type": "Person", "name": "Syed Mazhar Zaidi", "jobTitle": "Co-Founder & Creative Head", "sameAs": "https://www.imdb.com/name/nm14029494/" },
  ],
  // Named clients — same entity data as the EN schema so Google and LLMs
  // recognise one business across all language versions.
  "client": CLIENTS.map((c) => ({
    "@type": "Organization",
    "name": c.name,
    ...(c.website ? { "url": c.website } : {}),
  })),
};

export default function ChineseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans" dir="ltr">
      <head>
        {/* Noto Sans SC for Chinese */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
      {/* LocalBusiness schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_ZH) }}
      />

      {/* Organization schema — Knowledge Panel + AI Overview entity */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_ZH) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#d4a017] focus:text-black focus:text-xs focus:font-bold"
      >
        跳转到主要内容
      </a>

      <CustomCursor />

      <div style={{ fontFamily: "'Noto Sans SC', sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <ZhNavbar />
        <main id="main-content" style={{ flex: 1, paddingTop: "80px" }}>{children}</main>
        <ZhFooter />
      </div>

      <WhatsAppButton />

      {GA_ID ? <DeferredAnalytics measurementId={GA_ID} /> : null}
      <ContactIntentTracker />
      </body>
    </html>
  );
}
