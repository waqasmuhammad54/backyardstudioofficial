/**
 * Entry prices, in AED and excluding VAT.
 *
 * The one place a "from" price is written down in code. The homepage rate card,
 * the service pages and their schema all read from here, so they cannot drift
 * apart. Before 28 Dec 2026 the service template held its own copy, and pages
 * such as /services/car-commercials showed AED 25,000 while /pricing said 8,000.
 *
 * /pricing is the public reference. Change a price there and here together.
 * `npm run check:links` runs scripts/check-prices.mjs, which compares the two.
 */
export type EntryPrice = {
  /** Digits only, for schema. */
  amount: number;
  /** What the entry price buys. Shown next to the number. */
  unit: string;
};

export const ENTRY_PRICES: Record<string, EntryPrice> = {
  "reels":                  { amount: 2500,  unit: "per half-day shoot" },
  "same-day-reels":         { amount: 2500,  unit: "per half-day shoot" },
  "social-media-content":   { amount: 2500,  unit: "per half-day shoot" },
  "social-media-shoots":    { amount: 2500,  unit: "per half-day shoot" },
  "event-videography":      { amount: 2500,  unit: "for a half day" },
  "event-video-editing":    { amount: 800,   unit: "per edit" },
  "live-streaming":         { amount: 20000, unit: "per event" },
  "brand-events":           { amount: 7500,  unit: "for a full day" },
  "wedding-photography":    { amount: 3500,  unit: "photo only, 3 hours" },
  "wedding-videography":    { amount: 7500,  unit: "photo and film" },
  "photo-shoots":           { amount: 1500,  unit: "per session" },
  "engagement-photography": { amount: 1500,  unit: "per session" },
  "anniversary-photoshoot": { amount: 1500,  unit: "per session" },
  "birthday-photography":   { amount: 1500,  unit: "per session" },
  "corporate-films":        { amount: 5000,  unit: "per film" },
  "corporate-videography":  { amount: 500,   unit: "for a headshot session" },
  "corporate-brand-films":  { amount: 15000, unit: "per film" },
  "dvcs":                   { amount: 15000, unit: "per commercial" },
  "tv-commercials":         { amount: 45000, unit: "for broadcast" },
  "ads-shooting":           { amount: 5000,  unit: "per shoot" },
  "car-commercials":        { amount: 8000,  unit: "for a dealership film" },
  "testimonial-videos":     { amount: 3500,  unit: "per video" },
  "youtube-content":        { amount: 3500,  unit: "per video" },
  "podcast":                { amount: 4000,  unit: "per episode" },
  "automotive":             { amount: 1500,  unit: "for car photography" },
  "real-estate":            { amount: 800,   unit: "per property" },
  "food":                   { amount: 1500,  unit: "per session" },
  "product-shoots":         { amount: 150,   unit: "per image" },
  "fashion-shoots":         { amount: 1950,  unit: "per session" },
  "hotel-photography":      { amount: 8000,  unit: "per property" },
};

export function formatAed(amount: number): string {
  return `AED ${amount.toLocaleString("en-US")}`;
}
