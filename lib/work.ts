/**
 * Published work: films the studio has already put on its own Vimeo and
 * YouTube channels. Every entry can be played on the page.
 *
 * This replaced a portfolio of 20 entries on 28 Dec 2026. Those used stock
 * library photographs with invented client labels ("Fortune 500 Client") and
 * no footage behind them, so a visitor asking to see the project could not be
 * shown one. Rules for adding to this list:
 *   - the film is public on a studio or client channel;
 *   - the title says what it is, the client is named only if already public;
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
  source: { type: "vimeo" | "youtube"; id: string };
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
  {
    id: "echoes",
    title: "Echoes of Untold Stories",
    kind: "B-roll film",
    note: "Thirty-eight seconds of observational footage.",
    poster: "/images/work/echoes-b-roll.webp",
    length: "0:38",
    orientation: "landscape",
    source: { type: "vimeo", id: "1197648921" },
    service: { label: "Corporate brand films", href: "/services/corporate-brand-films" },
  },
  {
    id: "golden-temple",
    title: "Golden Temple, Amritsar",
    kind: "Travel film",
    note: "A short travel film from India.",
    poster: "/images/work/golden-temple.webp",
    length: "0:22",
    orientation: "landscape",
    source: { type: "vimeo", id: "1197642639" },
    service: { label: "Travel and lifestyle", href: "/services/travel-lifestyle" },
  },
];

export function playerUrl(item: WorkItem): string {
  return item.source.type === "vimeo"
    ? `https://player.vimeo.com/video/${item.source.id}?autoplay=1&color=d4a017&title=0&byline=0&portrait=0`
    : `https://www.youtube-nocookie.com/embed/${item.source.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

const SITE = "https://www.backyardstudioofficial.com";

/** Upload dates and durations read from the Vimeo and YouTube APIs, 28 Dec 2026. */
const VIDEO_FACTS: Record<string, { uploadDate: string; duration?: string }> = {
  "showreel": { uploadDate: "2026-10-06T13:19:31+04:00", duration: "PT46S" },
  "pro-fitness": { uploadDate: "2026-08-24T14:29:08+04:00" },
  "total-parco": { uploadDate: "2026-06-02T04:32:53Z", duration: "PT19S" },
  "sadpara": { uploadDate: "2026-05-25T08:17:23Z", duration: "PT2M18S" },
  "dubai": { uploadDate: "2026-06-02T04:40:12Z", duration: "PT16S" },
  "dking-combat": { uploadDate: "2026-06-10T00:00:00+04:00", duration: "PT34M14S" },
  "echoes": { uploadDate: "2026-06-02T05:02:08Z", duration: "PT38S" },
  "golden-temple": { uploadDate: "2026-06-02T04:39:59Z", duration: "PT22S" },
};

/** ItemList of VideoObjects for the portfolio pages. */
export function workSchema(opts: { name: string; description: string; url: string; inLanguage: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...opts,
    numberOfItems: WORK.length,
    itemListElement: WORK.map((item, index) => ({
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
