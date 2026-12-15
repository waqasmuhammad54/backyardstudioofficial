import { MetadataRoute } from "next";
import { CATEGORY_SLUGS } from "@/lib/blogPosts";
import { getAllBlogPosts } from "@/lib/blogInventory";
import { INDUSTRY_SUB_PAGES } from "@/lib/industrySubPages";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { ALL_PROJECTS } from "@/lib/portfolio-data";
import { PORTFOLIO_COLLECTIONS, RESOURCE_GUIDES } from "@/lib/growthResources";
import { INTERNATIONAL_BLOG_POSTS } from "@/lib/internationalBlogPosts";

const BASE = "https://www.backyardstudioofficial.com";

const SERVICES = [
  "wedding-photography", "wedding-videography", "pre-wedding-shoot",
  "affordable-wedding-photography", "flying-dress-photoshoot", "wedding-photography-abu-dhabi",
  "wedding-photography-sharjah", "wedding-photography-ajman", "wedding-photography-ras-al-khaimah",
  "wedding-photography-fujairah", "wedding-photography-umm-al-quwain",
  "event-video-editing", "dvcs", "reels",
  "photo-shoots", "social-media-content", "testimonial-videos",
  "ads-shooting", "corporate-films",
  "social-media-shoots", "automotive", "real-estate",
  "corporate-videography", "podcast", "youtube-content",
  "event-videography", "food", "product-shoots",
  "fashion-shoots", "travel-lifestyle", "tv-commercials",
  "car-commercials", "corporate-brand-films", "documentary",
  "hotel-photography", "brand-events",
  "pre-post-production",
  // Live production — added Aug 2026 with the live match coverage service.
  "live-streaming",
  // Life-event niches — added 8 Oct 2026. Must stay in sync with SERVICE_SLUGS
  // in app/(en)/services/[slug]/page.tsx; a slug in one and not the other either
  // hides a real page from the sitemap or advertises a 404.
  "engagement-photography", "anniversary-photoshoot", "birthday-photography",
];

const CITIES = [
  "dubai", "abu-dhabi", "al-ain", "sharjah", "ajman",
  "ras-al-khaimah", "fujairah", "umm-al-quwain",
];

const INDUSTRIES = [
  "hospitality", "real-estate", "fashion", "food-beverage", "corporate",
  "sports", "automotive", "healthcare", "tech", "music-entertainment",
  "fitness-wellness", "ecommerce-retail", "education",
];

const LOCALIZED_SERVICE_SLUGS = [
  "event-video-editing", "dvcs", "reels", "photo-shoots",
  "social-media-content", "testimonial-videos", "ads-shooting", "aerial-drone", "corporate-films",
  "social-media-shoots", "automotive", "real-estate", "corporate-videography", "podcast",
  "youtube-content", "event-videography", "food", "product-shoots", "fashion-shoots",
  "travel-lifestyle", "tv-commercials", "car-commercials", "corporate-brand-films", "documentary",
  "hotel-photography", "brand-events", "pre-post-production",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep lastmod meaningful: change this only after a material content or
  // structured-data release, never simply because the application rebuilt.
  const now = new Date("2026-10-09T00:00:00+04:00");
  const summaryReleaseDate = new Date("2026-12-16T00:00:00+04:00");

  const core: MetadataRoute.Sitemap = [
    { url: BASE,                       lastModified: summaryReleaseDate, changeFrequency: "weekly",  priority: 1.0 },
    { url: BASE + "/services",         lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/portfolio",        lastModified: summaryReleaseDate, changeFrequency: "weekly",  priority: 0.9 },
    { url: BASE + "/pricing",          lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/industries",       lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/about",            lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/contact",          lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/testimonials",     lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/blog",             lastModified: summaryReleaseDate, changeFrequency: "weekly",  priority: 0.8 },
    { url: BASE + "/locations",        lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/wedding-packages", lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/weddings",         lastModified: summaryReleaseDate, changeFrequency: "weekly",  priority: 0.9 },
    { url: BASE + "/case-studies",     lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/sitemap",          lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    // Commercial-investigation intent — the buyer's-guide layer between
    // informational blog content and the transactional service/pricing pages.
    { url: BASE + "/how-to-choose-a-production-company-in-dubai", lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/uae-video-production-cost-report-2026",       lastModified: summaryReleaseDate, changeFrequency: "monthly", priority: 0.9 },
  ];

  // Sprint 12: Dubai location sub-pages (2026-06-22)
  // Sprint 13: Additional Dubai sub-pages (2026-06-22)
  const dubaiSubPages: MetadataRoute.Sitemap = [
    { url: BASE + "/locations/dubai/wedding-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/dubai/corporate-video",              lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/dubai/event-photography",            lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/dubai/real-estate-photography",      lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/dubai/food-photography",             lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/product-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/personal-branding-photography",lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/headshot-photography",         lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/newborn-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/maternity-photography",        lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/fashion-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/social-media-content",         lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/birthday-photography",         lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/kids-photography",             lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/engagement-photography",       lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Un-retired 13 Oct 2026. A wildcard 301 in next.config.mjs had been
    // swallowing every /locations/:city/drone-videography URL since August,
    // when drone could not be asserted as a service; the owner confirmed the
    // civil aviation licence in hand on 8 Oct. Copy was rewritten to the
    // licence we can evidence before these were declared here. High intent:
    // "drone videography Dubai" is a buying query, not a research one.
    { url: BASE + "/locations/dubai/drone-videography",             lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Dubai area pages — higher-intent, lower-competition than city-level terms.
    { url: BASE + "/locations/dubai/dubai-marina",                 lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/downtown-dubai",               lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/business-bay",                 lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/palm-jumeirah",                lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/difc",                         lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/dubai/al-quoz",                      lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];

  // Sprint 11: Abu Dhabi location sub-pages (2026-06-22)
  // Sprint 14: Additional Abu Dhabi sub-pages (2026-06-22)
  const abuDhabiSubPages: MetadataRoute.Sitemap = [
    // Abu Dhabi area pages — higher-intent, lower-competition than city-level terms.
    // Un-retired alongside the Dubai one — see the note in dubaiSubPages.
    { url: BASE + "/locations/abu-dhabi/drone-videography",            lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/yas-island",                   lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/saadiyat-island",              lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/al-maryah-island",             lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/corniche",                     lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/wedding-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/abu-dhabi/corporate-video",              lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/locations/abu-dhabi/event-photography",            lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/real-estate-photography",      lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/food-photography",             lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: BASE + "/locations/abu-dhabi/product-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/personal-branding-photography",lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/headshot-photography",         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/newborn-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/maternity-photography",        lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/fashion-photography",          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/social-media-content",         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/birthday-photography",         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/kids-photography",             lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/locations/abu-dhabi/engagement-photography",       lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Sprint 16: Sharjah location sub-pages (2026-06-22)
  ];

  const services: MetadataRoute.Sitemap = SERVICES.map((slug) => ({
    url: BASE + "/services/" + slug,
    lastModified: summaryReleaseDate,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const locations: MetadataRoute.Sitemap = CITIES.map((city) => ({
    url: BASE + "/locations/" + city,
    lastModified: summaryReleaseDate,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const industries: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: BASE + "/industries/" + industry,
    lastModified: summaryReleaseDate,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Industry sub-pages (/industries/{industry}/{slug}). These were previously
  // absent from the sitemap entirely despite being fully built pages.
  const industrySubPages: MetadataRoute.Sitemap = Object.entries(
    INDUSTRY_SUB_PAGES
  ).flatMap(([industry, slugs]) =>
    slugs.map((slug) => ({
      url: BASE + "/industries/" + industry + "/" + slug,
      lastModified: summaryReleaseDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  // Static posts (lib/blogPosts.ts) + dynamic posts published via the admin panel
  // (content/posts.json). Dynamic posts were previously missing from the sitemap,
  // which made them undiscoverable to Google ("No referring sitemaps detected").
  const allBlogPosts = getAllBlogPosts();

  const blogPosts: MetadataRoute.Sitemap = allBlogPosts.map((post) => ({
    url: BASE + "/blog/" + post.slug,
    lastModified: summaryReleaseDate,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogCategories: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: BASE + "/blog/category/" + slug,
    lastModified: summaryReleaseDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const internationalBlogPosts: MetadataRoute.Sitemap = INTERNATIONAL_BLOG_POSTS.map((post) => ({
    url: `${BASE}/${post.locale}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const caseStudies: MetadataRoute.Sitemap = [
    { url: BASE + "/case-studies", lastModified: summaryReleaseDate, changeFrequency: "monthly" as const, priority: 0.85 },
    ...CASE_STUDIES.map((cs) => ({
      url: BASE + "/case-studies/" + cs.slug,
      lastModified: summaryReleaseDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const portfolioProjects: MetadataRoute.Sitemap = ALL_PROJECTS.map((project) => ({
    url: BASE + "/portfolio/" + project.slug,
    lastModified: summaryReleaseDate,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Materially new planning resources and evidence-led portfolio collections.
  // Keep their release date separate from `now` so adding these URLs does not
  // falsely refresh the other 485 established pages.
  const growthDate = summaryReleaseDate;
  const growthResources: MetadataRoute.Sitemap = [
    { url: BASE + "/guides", lastModified: growthDate, changeFrequency: "monthly", priority: 0.9 },
    ...RESOURCE_GUIDES.map((guide) => ({
      url: `${BASE}/guides/${guide.slug}`,
      lastModified: growthDate,
      changeFrequency: "monthly" as const,
      priority: 0.88,
    })),
    { url: BASE + "/production-portfolio", lastModified: growthDate, changeFrequency: "monthly", priority: 0.9 },
    ...PORTFOLIO_COLLECTIONS.map((collection) => ({
      url: `${BASE}/production-portfolio/${collection.slug}`,
      lastModified: growthDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  // Arabic pages (/ar/)
  const arCore: MetadataRoute.Sitemap = [
    { url: BASE + "/ar",                                         lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: BASE + "/ar/services",                                lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/ar/pricing",                                 lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/ar/about",                                   lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ar/contact",                                 lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ar/blog",                                    lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    // ⚠️ These two existed on disk, served 200, and were named as hreflang
    // alternates by the ru and zh versions — but were never declared here,
    // while /zh/testimonials and /zh/locations were. An hreflang target that
    // Google has not been told about undermines the whole cluster, so the
    // asymmetry was silently suppressing all four language versions of both
    // pages. Keep the four locales symmetrical when adding locale pages.
    { url: BASE + "/ar/testimonials",                            lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ar/locations",                               lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswirzifaf-dubai-2026",             lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/asear-tasswirvideo-dubai-2026",      lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/video-sharikaat-dubai-2026",         lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswiremolak-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswirafidiyat-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/asear-video-sharkati-dubai-2026",    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-zifaf-emirati-dubai-2026",    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-zifaf-arabi-dubai-2026",      lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Arabic answer-first pricing page — counterpart to the EN wedding packages guide.
    { url: BASE + "/ar/blog/baqat-taswir-zifaf-dubai-asaar-2026", lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/ar/blog/taswir-taaam-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-muatamart-dubai-2026",        lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/tasjil-video-faaliyat-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/intaj-klip-musiqi-dubai-2026",       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-aris-hindi-dubai-2026",       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-atfal-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-riyadi-dubai-2026",           lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-intaj-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-nisa-dubai-2026",             lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-aqariya-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-khetuba-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-mawaalid-dubai-2026",         lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Sprint 10 AR translations (2026-06-19)
    { url: BASE + "/ar/blog/taswir-zifaf-hindi-dubai-2026",       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-afraah-arabiya-dubai-2026",    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-zifaf-wajiha-dubai-2026",      lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-nikah-dubai-2026",             lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-brand-shakhsi-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-mataam-ihtirafi-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-muntajat-tijaria-dubai-2026",  lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-uslub-hayat-dubai-2026",       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Sprint 15 AR translations (2026-06-22)
    { url: BASE + "/ar/blog/taswir-headshot-mihni-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-atfal-mawludeen-dubai-2026",         lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-haml-dubai-2026",                    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-moda-ihtirafiya-dubai-2026",         lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/sani-muhtawa-shbaka-ijtimaia-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/musawir-eid-milad-dubai-2026",              lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/taswir-atfal-ihtirafiya-dubai-2026",        lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ar/blog/musawir-khetuba-ihtirafiya-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  // Russian pages (/ru/)
  const ruCore: MetadataRoute.Sitemap = [
    { url: BASE + "/ru",                                         lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: BASE + "/ru/services",                                lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/ru/pricing",                                 lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/ru/about",                                   lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ru/contact",                                 lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ru/blog",                                    lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    // See the note on /ar/testimonials above — same omission, same cluster.
    { url: BASE + "/ru/testimonials",                            lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/ru/locations",                               lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/svadebnyi-fotograf-dubai-2026",      lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/stoimost-videosemki-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/korporativnoe-video-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/semka-nedvizhimosti-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/svadebnyi-fotograf-abu-dhabi-2026",  lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotografiya-nedvizhimosti-dubai-2026",  lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/rily-socsietey-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotosyomka-feropriiatiy-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotografiya-edy-dubai-2026",              lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/semeinaya-fotosessiya-dubai-2026",        lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotograf-novorozhdennykh-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/svadebnyi-fotograf-indiyskaya-svadba-dubai-2026", lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/detskiy-fotograf-dubai-2026",             lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/sportivnyi-fotograf-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotosessiya-beremennosti-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/predsvadebnaya-fotosessiya-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotograf-para-dubai-2026",                lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Sprint 10 RU translations (2026-06-19)
    { url: BASE + "/ru/blog/indiyskaya-svadba-fotografiya-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/arabskaya-svadba-fotografiya-dubai-2026",    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/vyezdnaya-svadba-dubai-2026",                lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/nikah-fotografiya-dubai-2026",               lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/personal-brending-fotografiya-dubai-2026",   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotografiya-restoranov-dubai-2026",          lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotografiya-tovarov-dubai-2026",             lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/layfstayl-fotografiya-dubai-2026",           lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Sprint 15 RU translations (2026-06-22)
    { url: BASE + "/ru/blog/headshot-fotografiya-dubai-2026",           lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotosessiya-novorozhdennykh-dubai-2026",    lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // REMOVED 14 Oct 2026 — /ru/blog/fotografiya-beremennosti-dubai-2026.
    // It and /ru/blog/fotosessiya-beremennosti-dubai-2026 were two Russian
    // articles translating the SAME English page, both in this sitemap, both
    // declaring the same `en` hreflang alternate. hreflang is 1:1, so one
    // cluster was always going to be discarded.
    //
    // GSC settled which: this URL sits in "Crawled - currently not indexed" —
    // Google fetched it and declined — while fotosessiya is in no not-indexed
    // bucket at all. So the decision is evidence, not a guess about which
    // Russian phrasing reads better. 301 added in next.config.mjs; a sitemap
    // full of redirects wastes crawl budget and signals a stale file.
    { url: BASE + "/ru/blog/fashion-fotografiya-dubai-2026",            lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/kreator-kontenta-sotssetey-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotograf-na-den-rozhdeniya-dubai-2026",     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotografiya-detey-dubai-2026",              lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/ru/blog/fotograf-na-pomolvku-dubai-2026",           lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  // Chinese pages (/zh/)
  const zhCore: MetadataRoute.Sitemap = [
    { url: BASE + "/zh",                                                 lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: BASE + "/zh/services",                                        lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/zh/pricing",                                         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/zh/about",                                           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/zh/contact",                                         lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/zh/blog",                                            lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: BASE + "/zh/portfolio",                                       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/testimonials",                                    lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/zh/locations",                                       lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/hunli-sheying-dubai-2026",                   lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/wurenji-hangpai-dubai-2026",                 lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/qiye-shipin-zhizuo-dubai-2026",              lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/chanpin-sheying-dubai-2026",                 lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/fangchan-paizhao-dubai-2026",                lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/shejiao-meiti-neirong-dubai-2026",           lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/qiye-shipin-dubai-2026",                     lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/huodong-paizhao-dubai-2026",                 lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: BASE + "/zh/blog/meishi-paizhao-dubai-2026",                  lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  // Sprint 17: Ajman location sub-pages (2026-06-23)
  const ajmanSubPages: MetadataRoute.Sitemap = [
  ];

  // Sprint 18: Ras Al Khaimah location sub-pages (2026-06-23)
  const rakSubPages: MetadataRoute.Sitemap = [
  ];

  // Sprint 19: Fujairah location sub-pages (2026-06-23)
  const fujairSubPages: MetadataRoute.Sitemap = [
  ];

  // Sprint 20: Umm Al Quwain location sub-pages (2026-06-23)
  const uaqSubPages: MetadataRoute.Sitemap = [
  ];

  const localizedServices: MetadataRoute.Sitemap = ["ar", "ru", "zh"].flatMap((locale) =>
    LOCALIZED_SERVICE_SLUGS.map((slug) => ({
      url: `${BASE}/${locale}/services/${slug}`,
      lastModified: summaryReleaseDate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  );

  const locationDetailPages = [
    ...dubaiSubPages,
    ...abuDhabiSubPages,
    ...ajmanSubPages,
    ...rakSubPages,
    ...fujairSubPages,
    ...uaqSubPages,
  ].map((entry) => ({ ...entry, lastModified: summaryReleaseDate }));

  const entries = [...core, ...locationDetailPages, ...services, ...locations, ...industries, ...industrySubPages, ...portfolioProjects, ...growthResources, ...blogPosts, ...blogCategories, ...caseStudies, ...internationalBlogPosts, ...localizedServices, ...arCore, ...ruCore, ...zhCore];

  return Array.from(
    new Map(
      entries.map((entry) => [entry.url, entry])
    ).values()
  );
}
