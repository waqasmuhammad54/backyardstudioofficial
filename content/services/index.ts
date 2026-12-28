import type { Locale } from "@/lib/hreflang";
import type { ServiceCopy } from "./types";
import { RU1 } from "./ru1";
import { RU2 } from "./ru2";
import { RU3 } from "./ru3";
import { AR1 } from "./ar1";
import { AR2 } from "./ar2";
import { ZH1 } from "./zh1";
import { ZH2 } from "./zh2";
import { FORMS_AR } from "./formsAr";
import { FORMS_RU } from "./formsRu";
import { FORMS_ZH } from "./formsZh";

export const SERVICE_COPY: Record<Locale, Record<string, ServiceCopy>> = {
  ar: { ...AR1, ...AR2 },
  ru: { ...RU1, ...RU2, ...RU3 },
  zh: { ...ZH1, ...ZH2 },
};

export const SERVICE_FORMS: Record<Locale, Record<string, [string, string][]>> = { ar: FORMS_AR, ru: FORMS_RU, zh: FORMS_ZH };

/** Services a visitor of each page is most likely to need next. */
export const RELATED_SERVICES: Record<string, string[]> = {
  "event-video-editing": ["event-videography", "pre-post-production", "reels", "brand-events"],
  "dvcs": ["tv-commercials", "ads-shooting", "corporate-brand-films", "pre-post-production"],
  "reels": ["social-media-content", "social-media-shoots", "ads-shooting", "food"],
  "photo-shoots": ["fashion-shoots", "social-media-shoots", "corporate-videography", "travel-lifestyle"],
  "social-media-content": ["reels", "social-media-shoots", "product-shoots", "food"],
  "testimonial-videos": ["corporate-films", "corporate-videography", "ads-shooting", "podcast"],
  "ads-shooting": ["dvcs", "product-shoots", "reels", "tv-commercials"],
  "corporate-films": ["corporate-videography", "corporate-brand-films", "testimonial-videos", "documentary"],
  "social-media-shoots": ["reels", "social-media-content", "photo-shoots", "travel-lifestyle"],
  "automotive": ["car-commercials", "reels", "ads-shooting", "photo-shoots"],
  "real-estate": ["hotel-photography", "reels", "youtube-content", "social-media-content"],
  "corporate-videography": ["corporate-films", "event-videography", "testimonial-videos", "podcast"],
  "podcast": ["youtube-content", "reels", "testimonial-videos", "event-video-editing"],
  "youtube-content": ["podcast", "reels", "event-video-editing", "real-estate"],
  "event-videography": ["brand-events", "event-video-editing", "corporate-videography", "reels"],
  "food": ["product-shoots", "social-media-content", "reels", "hotel-photography"],
  "product-shoots": ["ads-shooting", "fashion-shoots", "food", "social-media-content"],
  "fashion-shoots": ["photo-shoots", "product-shoots", "social-media-shoots", "ads-shooting"],
  "travel-lifestyle": ["hotel-photography", "social-media-shoots", "photo-shoots", "documentary"],
  "tv-commercials": ["dvcs", "car-commercials", "pre-post-production", "corporate-brand-films"],
  "car-commercials": ["automotive", "tv-commercials", "dvcs", "ads-shooting"],
  "corporate-brand-films": ["corporate-films", "documentary", "dvcs", "testimonial-videos"],
  "documentary": ["corporate-brand-films", "pre-post-production", "corporate-films", "travel-lifestyle"],
  "hotel-photography": ["real-estate", "food", "travel-lifestyle", "reels"],
  "brand-events": ["event-videography", "reels", "event-video-editing", "ads-shooting"],
  "pre-post-production": ["event-video-editing", "dvcs", "documentary", "tv-commercials"],
};

/** Articles in the same language on the same subject. */
export const RELATED_POSTS: Record<Locale, Record<string, string[]>> = {
  ru: {
    "event-video-editing": ["fotosyomka-feropriiatiy-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "dvcs": ["stoimost-videosemki-dubai-2026", "korporativnoe-video-dubai-2026"],
    "reels": ["rily-socsietey-dubai-2026", "kreator-kontenta-sotssetey-dubai-2026"],
    "photo-shoots": ["semeinaya-fotosessiya-dubai-2026", "fotograf-para-dubai-2026", "fotograf-na-den-rozhdeniya-dubai-2026"],
    "social-media-content": ["kreator-kontenta-sotssetey-dubai-2026", "rily-socsietey-dubai-2026"],
    "testimonial-videos": ["korporativnoe-video-dubai-2026", "personal-brending-fotografiya-dubai-2026"],
    "ads-shooting": ["fotografiya-tovarov-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "corporate-films": ["korporativnoe-video-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "social-media-shoots": ["personal-brending-fotografiya-dubai-2026", "layfstayl-fotografiya-dubai-2026"],
    "automotive": ["layfstayl-fotografiya-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "real-estate": ["semka-nedvizhimosti-dubai-2026", "fotografiya-nedvizhimosti-dubai-2026"],
    "corporate-videography": ["headshot-fotografiya-dubai-2026", "korporativnoe-video-dubai-2026"],
    "podcast": ["personal-brending-fotografiya-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "youtube-content": ["kreator-kontenta-sotssetey-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "event-videography": ["fotosyomka-feropriiatiy-dubai-2026", "sportivnyi-fotograf-dubai-2026"],
    "food": ["fotografiya-restoranov-dubai-2026", "fotografiya-edy-dubai-2026"],
    "product-shoots": ["fotografiya-tovarov-dubai-2026", "fashion-fotografiya-dubai-2026"],
    "fashion-shoots": ["fashion-fotografiya-dubai-2026", "personal-brending-fotografiya-dubai-2026"],
    "travel-lifestyle": ["layfstayl-fotografiya-dubai-2026", "vyezdnaya-svadba-dubai-2026"],
    "tv-commercials": ["stoimost-videosemki-dubai-2026", "korporativnoe-video-dubai-2026"],
    "car-commercials": ["stoimost-videosemki-dubai-2026", "layfstayl-fotografiya-dubai-2026"],
    "corporate-brand-films": ["korporativnoe-video-dubai-2026", "personal-brending-fotografiya-dubai-2026"],
    "documentary": ["korporativnoe-video-dubai-2026", "stoimost-videosemki-dubai-2026"],
    "hotel-photography": ["fotografiya-nedvizhimosti-dubai-2026", "fotografiya-restoranov-dubai-2026"],
    "brand-events": ["fotosyomka-feropriiatiy-dubai-2026", "rily-socsietey-dubai-2026"],
    "pre-post-production": ["stoimost-videosemki-dubai-2026", "korporativnoe-video-dubai-2026"],
  },
  ar: {
    "event-video-editing": ["tasjil-video-faaliyat-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "dvcs": ["asear-tasswirvideo-dubai-2026", "video-sharikaat-dubai-2026"],
    "reels": ["sani-muhtawa-shbaka-ijtimaia-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "photo-shoots": ["musawir-eid-milad-dubai-2026", "taswir-nisa-dubai-2026", "taswir-atfal-dubai-2026"],
    "social-media-content": ["sani-muhtawa-shbaka-ijtimaia-dubai-2026", "taswir-uslub-hayat-dubai-2026"],
    "testimonial-videos": ["video-sharikaat-dubai-2026", "taswir-brand-shakhsi-dubai-2026"],
    "ads-shooting": ["taswir-muntajat-tijaria-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "corporate-films": ["video-sharikaat-dubai-2026", "asear-video-sharkati-dubai-2026"],
    "social-media-shoots": ["taswir-brand-shakhsi-dubai-2026", "taswir-uslub-hayat-dubai-2026"],
    "automotive": ["taswir-uslub-hayat-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "real-estate": ["taswiremolak-dubai-2026", "taswir-aqariya-dubai-2026"],
    "corporate-videography": ["taswir-headshot-mihni-dubai-2026", "taswir-muatamart-dubai-2026"],
    "podcast": ["taswir-brand-shakhsi-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "youtube-content": ["sani-muhtawa-shbaka-ijtimaia-dubai-2026", "asear-tasswirvideo-dubai-2026"],
    "event-videography": ["taswir-muatamart-dubai-2026", "taswirafidiyat-dubai-2026"],
    "food": ["taswir-taaam-dubai-2026", "taswir-mataam-ihtirafi-dubai-2026"],
    "product-shoots": ["taswir-intaj-dubai-2026", "taswir-muntajat-tijaria-dubai-2026"],
    "fashion-shoots": ["taswir-moda-ihtirafiya-dubai-2026", "taswir-nisa-dubai-2026"],
    "travel-lifestyle": ["taswir-uslub-hayat-dubai-2026", "taswir-zifaf-wajiha-dubai-2026"],
    "tv-commercials": ["asear-tasswirvideo-dubai-2026", "intaj-klip-musiqi-dubai-2026"],
    "car-commercials": ["asear-tasswirvideo-dubai-2026", "taswir-uslub-hayat-dubai-2026"],
    "corporate-brand-films": ["video-sharikaat-dubai-2026", "asear-video-sharkati-dubai-2026"],
    "documentary": ["video-sharikaat-dubai-2026", "intaj-klip-musiqi-dubai-2026"],
    "hotel-photography": ["taswir-aqariya-dubai-2026", "taswir-mataam-ihtirafi-dubai-2026"],
    "brand-events": ["taswirafidiyat-dubai-2026", "tasjil-video-faaliyat-dubai-2026"],
    "pre-post-production": ["asear-tasswirvideo-dubai-2026", "intaj-klip-musiqi-dubai-2026"],
  },
  zh: {
    "event-video-editing": ["huodong-paizhao-dubai-2026"],
    "dvcs": ["qiye-shipin-zhizuo-dubai-2026", "shejiao-meiti-neirong-dubai-2026"],
    "reels": ["shejiao-meiti-neirong-dubai-2026", "meishi-paizhao-dubai-2026"],
    "photo-shoots": ["hunli-sheying-dubai-2026"],
    "social-media-content": ["shejiao-meiti-neirong-dubai-2026", "chanpin-sheying-dubai-2026"],
    "testimonial-videos": ["qiye-shipin-dubai-2026"],
    "ads-shooting": ["chanpin-sheying-dubai-2026", "shejiao-meiti-neirong-dubai-2026"],
    "corporate-films": ["qiye-shipin-dubai-2026", "qiye-shipin-zhizuo-dubai-2026"],
    "social-media-shoots": ["shejiao-meiti-neirong-dubai-2026"],
    "automotive": ["wurenji-hangpai-dubai-2026"],
    "real-estate": ["fangchan-paizhao-dubai-2026", "wurenji-hangpai-dubai-2026"],
    "corporate-videography": ["qiye-shipin-dubai-2026", "huodong-paizhao-dubai-2026"],
    "podcast": ["shejiao-meiti-neirong-dubai-2026"],
    "youtube-content": ["shejiao-meiti-neirong-dubai-2026"],
    "event-videography": ["huodong-paizhao-dubai-2026", "qiye-shipin-dubai-2026"],
    "food": ["meishi-paizhao-dubai-2026", "chanpin-sheying-dubai-2026"],
    "product-shoots": ["chanpin-sheying-dubai-2026", "meishi-paizhao-dubai-2026"],
    "fashion-shoots": ["chanpin-sheying-dubai-2026"],
    "travel-lifestyle": ["hunli-sheying-dubai-2026", "wurenji-hangpai-dubai-2026"],
    "tv-commercials": ["qiye-shipin-zhizuo-dubai-2026"],
    "car-commercials": ["wurenji-hangpai-dubai-2026", "qiye-shipin-zhizuo-dubai-2026"],
    "corporate-brand-films": ["qiye-shipin-zhizuo-dubai-2026", "qiye-shipin-dubai-2026"],
    "documentary": ["qiye-shipin-dubai-2026", "wurenji-hangpai-dubai-2026"],
    "hotel-photography": ["fangchan-paizhao-dubai-2026", "meishi-paizhao-dubai-2026"],
    "brand-events": ["huodong-paizhao-dubai-2026", "shejiao-meiti-neirong-dubai-2026"],
    "pre-post-production": ["qiye-shipin-zhizuo-dubai-2026", "wurenji-hangpai-dubai-2026"],
  },
};
