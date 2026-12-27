/**
 * Published work: films the studio has already put on its own Vimeo, YouTube
 * and Instagram channels. Every entry can be played on the page.
 *
 * This replaced a portfolio of 20 entries on 28 Dec 2026. Those used stock
 * library photographs with invented client labels ("Fortune 500 Client") and
 * no footage behind them, so a visitor asking to see the project could not be
 * shown one. Rules for adding to this list:
 *   - the film is public on a studio or client channel;
 *   - the title says what it is, the client is named only if already public;
 *   - Instagram reels are kept here as silent files, because Instagram's music
 *     licence does not cover this website. `instagram` links to the original.
 *   - no footage where children can be identified;
 *   - no result figures without a source the client agreed to.
 */
export type WorkItem = {
  id: string;
  title: string;
  kind: string;
  /** One sentence on what the viewer will see. */
  note: string;
  poster: string;
  length: string;
  orientation: "landscape" | "vertical";
  source: { type: "vimeo" | "youtube" | "file"; id: string };
  /** Reel code, for clips that came from the studio Instagram. */
  instagram?: string;
  service: { label: string; href: string };
};

export const WORK: WorkItem[] = [
  {
    id: "showreel",
    title: "Studio showreel",
    kind: "Events, corporate, lifestyle",
    note: "Forty-six seconds from productions across the UAE.",
    poster: "/images/work/showreel.webp",
    length: "0:46",
    orientation: "landscape",
    source: { type: "youtube", id: "ZvlCpXESkQ0" },
    service: { label: "Event videography", href: "/services/event-videography" },
  },
  {
    id: "restaurant-bts",
    title: "Restaurant shoot",
    kind: "Food reel and behind the scenes",
    note: "The dishes, the presenter and our camera team on set in Dubai.",
    poster: "/images/work/restaurant-bts.webp",
    length: "0:19",
    orientation: "vertical",
    source: { type: "file", id: "/videos/restaurant-bts-v1.mp4" },
    instagram: "DhWKWE0MFCR",
    service: { label: "Food photography and video", href: "/services/food" },
  },
  {
    id: "marina-holiday-home",
    title: "Marina holiday home",
    kind: "Property tour",
    note: "A furnished apartment beside Ain Dubai, room by room.",
    poster: "/images/work/marina-holiday-home.webp",
    length: "0:26",
    orientation: "vertical",
    source: { type: "file", id: "/videos/marina-holiday-home-v1.mp4" },
    instagram: "DhFyvAEoV1H",
    service: { label: "Real estate video", href: "/services/real-estate" },
  },
  {
    id: "show-jumping",
    title: "Night show jumping",
    kind: "Equestrian reel",
    note: "A horse and rider training under floodlights.",
    poster: "/images/work/show-jumping.webp",
    length: "0:37",
    orientation: "vertical",
    source: { type: "file", id: "/videos/show-jumping-v1.mp4" },
    instagram: "Dgy-rAFo8fH",
    service: { label: "Event videography", href: "/services/event-videography" },
  },
  {
    id: "corporate-training",
    title: "Workplace safety session",
    kind: "Corporate training film",
    note: "A personal safety workshop for a company team, by DKing Combat.",
    poster: "/images/work/corporate-training.webp",
    length: "0:43",
    orientation: "vertical",
    source: { type: "file", id: "/videos/corporate-training-v1.mp4" },
    instagram: "DfcJsCAgHW0",
    service: { label: "Corporate films", href: "/services/corporate-films" },
  },
  {
    id: "on-location",
    title: "On location",
    kind: "Behind the scenes",
    note: "Our camera operator at work at a Dubai stable.",
    poster: "/images/work/on-location.webp",
    length: "0:05",
    orientation: "vertical",
    source: { type: "file", id: "/videos/on-location-v1.mp4" },
    instagram: "DhQQwoqO3UE",
    service: { label: "Event videography", href: "/services/event-videography" },
  },
  {
    id: "apartment-tour",
    title: "Styled apartment",
    kind: "Property tour",
    note: "Warm interiors filmed for a short-stay brand.",
    poster: "/images/work/apartment-tour.webp",
    length: "0:20",
    orientation: "vertical",
    source: { type: "file", id: "/videos/apartment-tour-v1.mp4" },
    instagram: "DhID8PSI5sg",
    service: { label: "Real estate video", href: "/services/real-estate" },
  },
  {
    id: "before-after",
    title: "Before and after",
    kind: "Interior reel",
    note: "The same apartment empty, then styled.",
    poster: "/images/work/before-after.webp",
    length: "0:08",
    orientation: "vertical",
    source: { type: "file", id: "/videos/before-after-v1.mp4" },
    instagram: "DhMxcLTvJ84",
    service: { label: "Real estate video", href: "/services/real-estate" },
  },
  {
    id: "pro-fitness",
    title: "Pro Fitness",
    kind: "Gym reel",
    note: "Real training in a working gym, filmed vertical for Reels and Shorts.",
    poster: "/images/work/pro-fitness.webp",
    length: "Short",
    orientation: "vertical",
    source: { type: "youtube", id: "x6ypXL1ke3s" },
    service: { label: "Reels production", href: "/services/reels" },
  },
  {
    id: "wedding-film",
    title: "Wedding film",
    kind: "Weddings",
    note: "Moments from the weddings we film.",
    poster: "/images/work/wedding-film.webp",
    length: "Film",
    orientation: "landscape",
    source: { type: "vimeo", id: "1194038751" },
    service: { label: "Wedding videography", href: "/services/wedding-videography" },
  },
  {
    id: "couple-film",
    title: "Couple shoot",
    kind: "Pre-wedding film",
    note: "A couple session, filmed and graded by our team.",
    poster: "/images/work/couple-film.webp",
    length: "Film",
    orientation: "landscape",
    source: { type: "vimeo", id: "1194038771" },
    service: { label: "Pre-wedding shoots", href: "/services/pre-wedding-shoot" },
  },
  {
    id: "fashion-film",
    title: "Fashion shoot",
    kind: "Fashion film",
    note: "Movement, styling and light from a fashion shoot.",
    poster: "/images/work/fashion-film.webp",
    length: "Film",
    orientation: "landscape",
    source: { type: "vimeo", id: "1194038719" },
    service: { label: "Fashion shoots", href: "/services/fashion-shoots" },
  },
  {
    id: "corporate-gala",
    title: "Corporate gala",
    kind: "Event highlight",
    note: "A short highlight cut from a Dubai corporate event.",
    poster: "/images/work/corporate-gala.webp",
    length: "0:16",
    orientation: "landscape",
    source: { type: "youtube", id: "LBcSVVddEU8" },
    service: { label: "Event videography", href: "/services/event-videography" },
  },
  {
    id: "total-parco",
    title: "Total PARCO with Shoaib Akhtar",
    kind: "Digital commercial",
    note: "A fuel commercial built around the fastest bowler in cricket.",
    poster: "/images/work/total-parco-dvc.webp",
    length: "0:19",
    orientation: "landscape",
    source: { type: "vimeo", id: "1197640824" },
    service: { label: "DVCs and TV commercials", href: "/services/dvcs" },
  },
  {
    id: "sadpara",
    title: "Sadpara",
    kind: "Documentary short",
    note: "A documentary short of two minutes and eighteen seconds.",
    poster: "/images/work/sadpara-documentary.webp",
    length: "2:18",
    orientation: "landscape",
    source: { type: "vimeo", id: "1195316550" },
    service: { label: "Documentary films", href: "/services/documentary" },
  },
  {
    id: "dubai",
    title: "Dubai",
    kind: "Destination film",
    note: "The city from the water, cut to sixteen seconds.",
    poster: "/images/work/dubai-destination.webp",
    length: "0:16",
    orientation: "landscape",
    source: { type: "vimeo", id: "1197642715" },
    service: { label: "Travel and lifestyle", href: "/services/travel-lifestyle" },
  },
  {
    id: "dking-combat",
    title: "DKing Combat and Aji Sharif",
    kind: "Sports collaboration",
    note: "A full boxing and combat training session, published by the client.",
    poster: "/images/work/dking-combat.webp",
    length: "34:14",
    orientation: "landscape",
    source: { type: "youtube", id: "lF3oJwM563k" },
    service: { label: "Sports production", href: "/industries/sports" },
  },
];

const pick = (...ids: string[]) => ids.map((id) => WORK.find((item) => item.id === id)!);

/** Homepage: one 2x2 lead, four vertical and four landscape films. */
export const HOME_WORK = pick("showreel", "restaurant-bts", "wedding-film", "total-parco", "marina-holiday-home", "show-jumping", "corporate-training", "sadpara", "fashion-film");

/** Films that show the service itself. Leave a service out if nothing fits. */
export const SERVICE_WORK: Record<string, WorkItem[]> = {
  "food": pick("restaurant-bts"),
  "real-estate": pick("marina-holiday-home", "apartment-tour", "before-after"),
  "hotel-photography": pick("marina-holiday-home", "apartment-tour"),
  "reels": pick("restaurant-bts", "marina-holiday-home", "pro-fitness", "show-jumping"),
  "same-day-reels": pick("restaurant-bts", "show-jumping", "on-location"),
  "social-media-content": pick("restaurant-bts", "marina-holiday-home", "pro-fitness"),
  "social-media-shoots": pick("on-location", "restaurant-bts", "show-jumping"),
  "event-videography": pick("showreel", "show-jumping", "on-location"),
  "live-streaming": pick("showreel"),
  "event-video-editing": pick("showreel", "show-jumping"),
  "brand-events": pick("showreel"),
  "corporate-films": pick("corporate-training", "showreel"),
  "corporate-videography": pick("corporate-training", "showreel"),
  "corporate-brand-films": pick("corporate-training", "showreel"),
};

/** Shown on every emirate hub. */
export const CITY_WORK = pick("showreel", "corporate-training", "restaurant-bts", "marina-holiday-home");

export const HOLIDAY_HOME_WORK = pick("marina-holiday-home", "apartment-tour", "before-after");

export function playerUrl(item: WorkItem): string {
  if (item.source.type === "file") return item.source.id;
  return item.source.type === "vimeo"
    ? `https://player.vimeo.com/video/${item.source.id}?autoplay=1&color=d4a017&title=0&byline=0&portrait=0`
    : `https://www.youtube-nocookie.com/embed/${item.source.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

const SITE = "https://www.backyardstudioofficial.com";

/** Read from the Vimeo and YouTube APIs, 28 Dec 2026. Clips without a date get no VideoObject. */
const VIDEO_FACTS: Record<string, { uploadDate: string; duration?: string }> = {
  "showreel": { uploadDate: "2026-10-06T13:19:31+04:00", duration: "PT46S" },
  "pro-fitness": { uploadDate: "2026-08-24T14:29:08+04:00" },
  "total-parco": { uploadDate: "2026-06-02T04:32:53Z", duration: "PT19S" },
  "sadpara": { uploadDate: "2026-05-25T08:17:23Z", duration: "PT2M18S" },
  "dubai": { uploadDate: "2026-06-02T04:40:12Z", duration: "PT16S" },
  "dking-combat": { uploadDate: "2026-06-10T00:00:00+04:00", duration: "PT34M14S" },
};

/** ItemList of VideoObjects for the portfolio pages. */
export function workSchema(opts: { name: string; description: string; url: string; inLanguage: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...opts,
    numberOfItems: Object.keys(VIDEO_FACTS).length,
    itemListElement: WORK.filter((item) => VIDEO_FACTS[item.id]).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: item.title,
        description: `${item.kind}. ${item.note}`,
        thumbnailUrl: `${SITE}${item.poster}`,
        ...VIDEO_FACTS[item.id],
        embedUrl: item.source.type === "vimeo"
          ? `https://player.vimeo.com/video/${item.source.id}`
          : `https://www.youtube.com/embed/${item.source.id}`,
        publisher: { "@id": `${SITE}/#organization` },
      },
    })),
  };
}
