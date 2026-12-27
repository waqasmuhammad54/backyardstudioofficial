/** Shared by the English and the localized contact forms. */

/** Service options, with the service-page slugs that should preselect each one. */
export const CONTACT_SERVICES: { label: string; slugs: string[] }[] = [
  { label: "Event or conference", slugs: ["event-videography", "event-video-editing", "brand-events"] },
  { label: "Same-day Reels", slugs: ["same-day-reels"] },
  { label: "Reels and social content", slugs: ["reels", "social-media-content", "social-media-shoots", "youtube-content"] },
  { label: "Wedding or private party", slugs: ["wedding-photography", "wedding-videography", "engagement-photography", "anniversary-photoshoot", "birthday-photography", "flying-dress-photoshoot", "pre-wedding-shoot"] },
  { label: "Corporate film or headshots", slugs: ["corporate-films", "corporate-videography", "corporate-brand-films", "testimonial-videos"] },
  { label: "Commercial (TV or digital)", slugs: ["dvcs", "tv-commercials", "ads-shooting", "car-commercials"] },
  { label: "Podcast", slugs: ["podcast"] },
  { label: "Live streaming", slugs: ["live-streaming"] },
  { label: "Product, food or fashion photography", slugs: ["product-shoots", "food", "fashion-shoots", "photo-shoots", "automotive"] },
  { label: "Property or hotel", slugs: ["real-estate", "hotel-photography"] },
  { label: "Documentary or travel film", slugs: ["documentary", "travel-lifestyle"] },
  { label: "Editing only", slugs: ["pre-post-production"] },
  { label: "Something else", slugs: [] },
];

/** `/contact#podcast` → "Podcast". Empty when the hash is not a service. */
export function serviceFromHash(hash: string): string {
  const slug = hash.replace(/^#/, "");
  return CONTACT_SERVICES.find((service) => service.slugs.includes(slug))?.label ?? "";
}

/** Where the visitor came from: campaign tags if there are any, else the referring site. */
export function leadOrigin(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const tags = ["utm_source", "utm_medium", "utm_campaign"].map((key) => params.get(key)).filter(Boolean).join(" / ");
    if (tags) return tags;
    if (params.get("gclid")) return "Google Ads";
    const referrer = document.referrer ? new URL(document.referrer).hostname : "";
    return referrer === window.location.hostname ? "" : referrer;
  } catch {
    return "";
  }
}
