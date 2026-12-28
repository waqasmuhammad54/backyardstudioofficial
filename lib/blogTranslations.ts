import { BASE_URL, type Locale } from "@/lib/hreflang";

/**
 * Articles on the same subject in different languages, one per language.
 *
 * Until 28 Dec 2026 the Arabic, Russian and Chinese articles named an English
 * counterpart but the English article did not name them back, so Google ignored
 * the pairs. Both sides now read this table. If two articles in one language
 * share a subject, only the closer match is listed; the other stands alone.
 */
const TRANSLATIONS: Record<string, Partial<Record<Locale, string>>> = {
  "arabic-wedding-photography-dubai-2026": {
    "ar": "taswir-zifaf-arabi-dubai-2026",
    "ru": "arabskaya-svadba-fotografiya-dubai-2026"
  },
  "best-wedding-photographers-dubai-2026": {
    "ar": "taswirzifaf-dubai-2026",
    "ru": "svadebnyi-fotograf-dubai-2026",
    "zh": "hunli-sheying-dubai-2026"
  },
  "birthday-photographer-dubai-2026": {
    "ar": "musawir-eid-milad-dubai-2026",
    "ru": "fotograf-na-den-rozhdeniya-dubai-2026"
  },
  "conference-photographer-dubai-2026": {
    "ar": "taswir-muatamart-dubai-2026",
    "ru": "fotosyomka-feropriiatiy-dubai-2026",
    "zh": "huodong-paizhao-dubai-2026"
  },
  "corporate-video-production-dubai-2026": {
    "zh": "qiye-shipin-dubai-2026",
    "ar": "video-sharikaat-dubai-2026",
    "ru": "korporativnoe-video-dubai-2026"
  },
  "couple-photoshoot-dubai-2026": {
    "ru": "fotograf-para-dubai-2026"
  },
  "destination-wedding-dubai-2026": {
    "ar": "taswir-zifaf-wajiha-dubai-2026",
    "ru": "vyezdnaya-svadba-dubai-2026"
  },
  "emirati-wedding-photography-dubai-2026": {
    "ar": "taswir-zifaf-emirati-dubai-2026"
  },
  "engagement-photographer-dubai-2026": {
    "ar": "taswir-khetuba-dubai-2026",
    "ru": "fotograf-na-pomolvku-dubai-2026"
  },
  "event-photography-dubai-2026": {
    "ar": "taswirafidiyat-dubai-2026"
  },
  "event-videography-dubai-2026": {
    "ar": "tasjil-video-faaliyat-dubai-2026"
  },
  "family-photographer-dubai-2026": {
    "ru": "semeinaya-fotosessiya-dubai-2026"
  },
  "fashion-photography-dubai-2026": {
    "ar": "taswir-moda-ihtirafiya-dubai-2026",
    "ru": "fashion-fotografiya-dubai-2026"
  },
  "food-photography-dubai-2026": {
    "ar": "taswir-taaam-dubai-2026",
    "ru": "fotografiya-edy-dubai-2026",
    "zh": "meishi-paizhao-dubai-2026"
  },
  "headshot-photographer-dubai-2026": {
    "ar": "taswir-headshot-mihni-dubai-2026",
    "ru": "headshot-fotografiya-dubai-2026"
  },
  "how-much-does-video-production-cost-dubai-2026": {
    "ar": "asear-tasswirvideo-dubai-2026",
    "ru": "stoimost-videosemki-dubai-2026"
  },
  "indian-wedding-photographer-dubai-2026": {
    "ar": "taswir-zifaf-hindi-dubai-2026",
    "ru": "indiyskaya-svadba-fotografiya-dubai-2026"
  },
  "kids-photographer-dubai-2026": {
    "ar": "taswir-atfal-dubai-2026",
    "ru": "detskiy-fotograf-dubai-2026"
  },
  "lifestyle-photography-dubai-2026": {
    "ar": "taswir-uslub-hayat-dubai-2026",
    "ru": "layfstayl-fotografiya-dubai-2026"
  },
  "maternity-photographer-dubai-2026": {
    "ar": "taswir-haml-dubai-2026",
    "ru": "fotosessiya-beremennosti-dubai-2026"
  },
  "music-video-production-dubai-2026": {
    "ar": "intaj-klip-musiqi-dubai-2026"
  },
  "newborn-photographer-dubai-2026": {
    "ar": "taswir-atfal-mawludeen-dubai-2026",
    "ru": "fotograf-novorozhdennykh-dubai-2026"
  },
  "nikah-photography-dubai-2026": {
    "ar": "taswir-nikah-dubai-2026",
    "ru": "nikah-fotografiya-dubai-2026"
  },
  "personal-branding-photography-dubai-2026": {
    "ar": "taswir-brand-shakhsi-dubai-2026",
    "ru": "personal-brending-fotografiya-dubai-2026"
  },
  "portrait-photographer-dubai-2026": {
    "ar": "taswir-nisa-dubai-2026"
  },
  "pre-wedding-shoot-dubai-2026": {
    "ru": "predsvadebnaya-fotosessiya-dubai-2026"
  },
  "product-photography-dubai-2026": {
    "ar": "taswir-intaj-dubai-2026",
    "ru": "fotografiya-tovarov-dubai-2026",
    "zh": "chanpin-sheying-dubai-2026"
  },
  "real-estate-photography-dubai-2026": {
    "ar": "taswir-aqariya-dubai-2026",
    "ru": "fotografiya-nedvizhimosti-dubai-2026",
    "zh": "fangchan-paizhao-dubai-2026"
  },
  "social-media-content-creator-dubai-2026": {
    "ar": "sani-muhtawa-shbaka-ijtimaia-dubai-2026",
    "ru": "kreator-kontenta-sotssetey-dubai-2026",
    "zh": "shejiao-meiti-neirong-dubai-2026"
  },
  "sports-photography-dubai-2026": {
    "ar": "taswir-riyadi-dubai-2026",
    "ru": "sportivnyi-fotograf-dubai-2026"
  },
  "wedding-photography-packages-in-dubai-real-2026-pricing-guide-2026": {
    "ar": "baqat-taswir-zifaf-dubai-asaar-2026"
  },
  "wedding-videography-abu-dhabi-2026": {
    "ru": "svadebnyi-fotograf-abu-dhabi-2026"
  }
};

/** hreflang map for an article, or undefined when it has no counterpart. */
export function blogLanguages(locale: Locale | "en", slug: string): Record<string, string> | undefined {
  const enSlug = locale === "en" ? slug : Object.keys(TRANSLATIONS).find((key) => TRANSLATIONS[key][locale] === slug);
  const group = enSlug ? TRANSLATIONS[enSlug] : undefined;
  if (!enSlug || !group) return undefined;
  const en = `${BASE_URL}/blog/${enSlug}`;
  const languages: Record<string, string> = { en, "x-default": en };
  for (const [key, value] of Object.entries(group)) languages[key] = `${BASE_URL}/${key}/blog/${value}`;
  return languages;
}
