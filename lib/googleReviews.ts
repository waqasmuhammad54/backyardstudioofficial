/**
 * Reviews on the studio's Google Business Profile. Short extracts, copied
 * exactly. Update the count and the date together, from the live profile.
 *
 * These replaced named testimonials on 28 Dec 2026. The old ones carried
 * results such as "47% more conversions" and "120+ reviews" that no public
 * profile backed up, while Google showed eight reviews at 5.0. Do not add
 * Review or AggregateRating markup here: Google does not allow a business to
 * mark up reviews of itself on its own site.
 */
export const GOOGLE_REVIEWS_URL = "https://maps.google.com/?cid=5027158334939770142";
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 8;
export const GOOGLE_REVIEWS_CHECKED = "28 December 2026";

export const GOOGLE_REVIEW_EXTRACTS = [
  "The team was professional, responsive, and paid great attention to detail.",
  "We used them for our Restaurant campaign and also for a private party.",
  "Everything was completed on time, and the quality was excellent.",
] as const;
