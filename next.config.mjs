/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",     value: "nosniff" },
          { key: "X-Frame-Options",            value: "SAMEORIGIN" },
          { key: "X-XSS-Protection",           value: "1; mode=block" },
          { key: "Referrer-Policy",            value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security",  value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy",         value: "camera=(), microphone=(), geolocation=(self), interest-cohort=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Correct two portfolio slugs linked by the former home-page preview.
      // Preserve any links already discovered while consolidating them onto the
      // canonical project records used by the portfolio and sitemap.
      { source: "/portfolio/office-celebration-shoot", destination: "/portfolio/office-celebration", permanent: true },
      { source: "/portfolio/studio-fashion-series", destination: "/portfolio/studio-fashion-vol1", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "backyardstudioofficial.com" }],
        destination: "https://www.backyardstudioofficial.com/:path*",
        permanent: true,
      },
      // Dead service pages — 301 to nearest live equivalent.
      // NOTE: /services/wedding-photography, /wedding-videography, /pre-wedding-shoot,
      // /flying-dress-photoshoot, /affordable-wedding-photography and the six
      // /wedding-photography-<emirate> pages are REAL static route folders under
      // app/(en)/services/ — they do NOT come from [slug]/generateStaticParams.
      // Never add a redirect whose `source` is one of those, it would kill a live page.
      // Merged 9 Oct 2026. GSC 90d: event-shoots had 0 clicks / 47 impressions /
      // position 37.4 against event-videography's 1 / 389 / 35.5, with 54.3%
      // content overlap and titles that were the same words reordered. Neither
      // page was cited in Bing AI Performance, so no citation equity was lost.
      // Internal links in all four footers and the homepage were repointed in
      // the same commit rather than left to hop through this redirect.
      //
      // The locale copies go too: hreflang pointing at a redirect is an invalid
      // annotation, and the clusters were made reciprocal on 8 Oct.
      // 13 Dec 2026: /services/reels-production duplicated /services/reels and the
      // two split "reels production dubai" impressions (GSC: pos 19.6 vs 23.8).
      // Consolidated into /services/reels, which absorbed its unique FAQs.
      { source: "/services/reels-production",    destination: "/services/reels",    permanent: true },
      { source: "/ar/services/reels-production", destination: "/ar/services/reels", permanent: true },
      { source: "/ru/services/reels-production", destination: "/ru/services/reels", permanent: true },
      { source: "/zh/services/reels-production", destination: "/zh/services/reels", permanent: true },
      { source: "/services/event-shoots",    destination: "/services/event-videography",    permanent: true },
      { source: "/ar/services/event-shoots", destination: "/ar/services/event-videography", permanent: true },
      { source: "/ru/services/event-shoots", destination: "/ru/services/event-videography", permanent: true },
      { source: "/zh/services/event-shoots", destination: "/zh/services/event-videography", permanent: true },
      { source: "/services/luxury-lifestyle-photography",   destination: "/services/wedding-photography", permanent: true },
      { source: "/services/documentary-production",         destination: "/services/corporate-films",     permanent: true },
      // Drone no longer offered as a service — 301 to related services (preserve link equity)
      { source: "/services/aerial-drone",                   destination: "/services/real-estate",         permanent: true },
      // Consolidate the stale, unsourced rules article onto the maintained,
      // source-backed checklist. This preserves any links while giving users
      // one current canonical owner for commercial drone-filming requirements.
      { source: "/blog/drone-videography-rules-dubai-2026", destination: "/guides/drone-filming-checklist-dubai", permanent: true },
      // Legacy generic slug shells that predate the service catalogue. No route file
      // ever existed for either; both resolve to the [slug] template today. Consolidate
      // to the same target the drone family already uses (see above) rather than
      // leaving indexable generic shells live.
      { source: "/services/drone",                           destination: "/services/real-estate",         permanent: true },
      { source: "/services/aerial",                          destination: "/services/real-estate",         permanent: true },
      // City-abbreviated slugs generated by older "Other Emirates" arrays
      // ("RAK"/"UAQ" → /locations/rak, /locations/uaq). The arrays are fixed in the
      // routes; these redirects close the loop for Google-held URLs.
      { source: "/locations/rak",                            destination: "/locations/ras-al-khaimah",     permanent: true },
      { source: "/locations/uaq",                            destination: "/locations/umm-al-quwain",     permanent: true },
      // Food-photography slug never had its own route; /services/food is the real
      // service page (Food Photography & Videography Dubai). Redirect preserves
      // any acquired links while the 8 internal hrefs are updated directly.
      { source: "/services/food-photography",                destination: "/services/food",               permanent: true },
      // ⚠️ REMOVED 13 Oct 2026 — do not reinstate without checking the licence.
      //
      // This wildcard 301 was added during the August "keep the aviation
      // regulator silent" period, when drone could not be asserted as a
      // bookable service. It swallowed EVERY /locations/:city/drone-videography
      // URL — including two fully written pages (~580 and ~604 words, own H1,
      // pricing, FAQs) sitting in the PAGES map of
      // app/(en)/locations/[city]/[service]/page.tsx, which have been serving a
      // 308 to the city hub ever since.
      //
      // The premise expired on 8 Oct 2026, when the owner confirmed the civil
      // aviation licence is issued and in hand (lib/aviationStatus.ts). The
      // site already sells aerial in (en)/layout.tsx and the services template,
      // the aerial blog cluster is live, and Instagram advertises drone as
      // bookable — so this redirect was the last thing suppressing a service
      // the business is licensed to sell, on two high-intent commercial queries
      // ("drone videography Dubai" / "Abu Dhabi").
      //
      // Both pages were rewritten in the same commit before being un-retired:
      // they previously named DTCM (wrong — DFTC is Dubai's sole authority
      // since the 2014 decree) and "Abu Dhabi Civil Aviation Authority (ADAC)"
      // (unconfirmed remit), and claimed permits in hand for restricted zones,
      // past shoots near the Burj Khalifa and SZGM, a named government tourism
      // client, and invented permit lead times. None of that was evidenced by
      // the one fact the owner confirmed. If this is reinstated, re-check that
      // the pages have not reverted to those claims.
      //
      // If the licence ever lapses: set HOLDS_AVIATION_LICENCE = false in
      // lib/aviationStatus.ts first — the copy switches to accurate "pending"
      // wording — rather than reaching for this redirect again.
      { source: "/ar/services/aerial-drone",                destination: "/ar/services",                  permanent: true },
      { source: "/ru/services/aerial-drone",                destination: "/ru/services",                  permanent: true },
      { source: "/zh/services/aerial-drone",                destination: "/zh/services",                  permanent: true },

      // ─── URLs that AI engines are actively citing, which were 404ing ──────
      //
      // Found 20 Aug 2026 in Bing Webmaster → AI Performance. Of 238 Copilot
      // citations in three months, **90 (38%) pointed at these three dead URLs.**
      // They were removed in the 5 Aug cannibalisation cleanup without redirects,
      // and nothing surfaced it because GSC only reports 404s it has recrawled —
      // an AI engine citing a dead URL is invisible to every other report we watch.
      //
      // /blog/how-to-choose-production-company-uae-2026 alone had **86 citations,
      // 36% of the site's total**, and was the single most-cited URL on the domain.
      // Every one of those sent a real person to a 404.
      //
      // Lesson for future consolidation work: before retiring any URL, check the
      // AI Performance page report, not just GSC. Citation equity is separate from
      // link equity and is not visible in Search Console at all.
      { source: "/blog/how-to-choose-production-company-uae-2026", destination: "/how-to-choose-a-production-company-in-dubai", permanent: true },
      { source: "/blog/cost-video-production-dubai-2026", destination: "/blog/how-much-does-video-production-cost-dubai-2026", permanent: true },
      { source: "/blog/drone-videography-jebel-jais-ras-al-khaimah-2026", destination: "/locations/ras-al-khaimah", permanent: true },

      // Historical URLs reported by GSC — preserve relevance and link equity
      // GSC 404 Sep 2026: year-renamed cost report (live page is 2026)
      { source: "/uae-video-production-cost-report-2025", destination: "/uae-video-production-cost-report-2026", permanent: true },
      { source: "/blog/how-much-does-dvc-cost-uae-2026", destination: "/blog/how-much-does-video-production-cost-dubai-2026", permanent: true },
      { source: "/blog/car-commercial-production-dubai-2026", destination: "/blog/car-commercial-dubai-2026", permanent: true },
      { source: "/blog/instagram-reels-strategy-uae-brands-2026", destination: "/blog/instagram-reels-strategy-uae-2026", permanent: true },
      { source: "/blog/corporate-video-production-guide-dubai", destination: "/blog/corporate-video-production-dubai-2026", permanent: true },
      { source: "/blog/wedding-photography-dubai-2026", destination: "/blog/best-wedding-photographers-dubai-2026", permanent: true },
      { source: "/blog/video-production-agency-dubai-2026", destination: "/blog/best-production-companies-dubai-2026", permanent: true },
      // Points straight at the surviving URL — /social-media-content-creation- is now
      // itself redirected, and chaining two 301s leaks authority and slows crawling.
      { source: "/blog/content-creation-agency-dubai-2026", destination: "/blog/social-media-content-creator-dubai-2026", permanent: true },
      { source: "/industries/technology", destination: "/industries/tech", permanent: true },
      // GSC 404: Google discovered this city+service combo by pattern (it exists for
      // Dubai and Abu Dhabi but was never built for Sharjah). Send it to the Sharjah hub.
      { source: "/locations/sharjah/personal-branding-photography", destination: "/locations/sharjah", permanent: true },
      // Ajman offers 8 photography sub-services; product-photography is not one
      // of them (only Dubai and Abu Dhabi have it). Nothing on the site links
      // here and it is not in the sitemap, but Google still re-crawled it on
      // 7 Aug 2026 and logged a 404 — it is a URL from an older version of the
      // site that Google has not forgotten. `dynamicParams = false` on the
      // [service] route correctly 404s unknown combinations, and that stays.
      // This just converts one known historical URL into a useful landing.
      { source: "/locations/ajman/product-photography", destination: "/locations/ajman", permanent: true },
      { source: "/zh/blog/yewu-shipin-dubai-2026", destination: "/zh/blog/qiye-shipin-zhizuo-dubai-2026", permanent: true },
      { source: "/zh/blog/dubai-hunjia-sheying-2026", destination: "/zh/blog/hunli-sheying-dubai-2026", permanent: true },
      { source: "/zh/blog/dubai-qiye-shipin-2026", destination: "/zh/blog/qiye-shipin-dubai-2026", permanent: true },

      // Blog URLs seen in GA4 before/while posts were being published.
      // Keep real visitors and any acquired links instead of serving a 404.
      { source: "/blog/comparing-video-production-agencies-in-the-uae-for-a-product-launch-2026-guide-2026", destination: "/blog/comparing-video-production-agencies-in-the-uae-for-a-product-launch-2026", permanent: true },
      { source: "/blog/event-videography-uae-pricing-process-booking-guide-2026", destination: "/blog/event-videography-dubai-2026", permanent: true },
      { source: "/blog/event-videography-uae-pricing-process-booking-guide-2026-2026", destination: "/blog/event-videography-dubai-2026", permanent: true },
      { source: "/blog/newborn-photographer-ajman-2026", destination: "/locations/ajman/newborn-photography", permanent: true },
      { source: "/blog/new", destination: "/blog", permanent: true },

      // ─── Keyword-cannibalisation consolidation (Aug 2026) ──────────────────
      // GSC showed 191 blog URLs producing 163 topic collisions at an average
      // position of 22.5 — multiple pages competing for the same query, so none
      // of them ranked. Each retired URL 301s to the single surviving page for
      // that query. Generated by scripts/consolidate.mjs; see lib/retiredSlugs.ts,
      // which keeps these out of the sitemap.
      //
      // Group A — admin-published slugs renamed (malformed -2026-2026 from the old
      // slug generator, or far too long). The richer article kept, URL cleaned up.
      { source: "/blog/tvc-production-uae-tv-commercial-costs-process-guide-2026", destination: "/blog/tvc-production-dubai-2026", permanent: true },
      { source: "/blog/music-video-production-uae-pricing-process-guide-2026", destination: "/blog/music-video-production-dubai-2026", permanent: true },
      { source: "/blog/best-video-production-company-in-dubai-for-corporate-video-2026-guide-2026", destination: "/blog/corporate-video-production-dubai-2026", permanent: true },
      { source: "/blog/product-video-production-uae-pricing-process-guide-2026", destination: "/blog/product-videography-dubai-2026", permanent: true },
      { source: "/blog/video-podcast-production-dubai-uae-setup-pricing-full-guide-2026-2026", destination: "/blog/video-podcast-production-dubai-2026", permanent: true },
      // These two were consolidated into blog posts during the cannibalisation
      // cleanup, which was right at the time — the service was not active and the
      // two pages were competing for one intent. Live multi-camera match coverage
      // became an active service in Aug 2026, so the commercial intent behind
      // these URLs now has a real service page to land on. Pointing them at
      // /services/live-streaming rather than at blog posts, because someone
      // searching "sports broadcast production UAE" wants to hire, not to read.
      //
      // Note the old slug advertised "from AED 25,000". Current published entry
      // price is AED 20,000 — the destination page carries the correct figure,
      // which is another reason not to leave these pointing at stale posts.
      { source: "/blog/sports-production-company-in-the-uae-football-cricket-basketball-fight-night-coverage-2026-2026", destination: "/services/live-streaming", permanent: true },
      { source: "/blog/sports-broadcast-production-uae-full-match-coverage-from-aed-25-000-2026-2026", destination: "/services/live-streaming", permanent: true },
      { source: "/blog/sports-production-company-uae-2026", destination: "/services/live-streaming", permanent: true },
      { source: "/blog/sports-broadcast-production-uae-2026", destination: "/services/live-streaming", permanent: true },
      { source: "/blog/car-commercial-production-studio-in-the-uae-full-capability-guide-2026-2026", destination: "/blog/car-commercial-production-uae-2026", permanent: true },
      // Duplicate Russian maternity article, resolved on GSC evidence 14 Oct.
      // Two RU posts translated the same English page and both declared the
      // same `en` alternate; hreflang is 1:1 so one cluster was always going
      // to be dropped. GSC put this one in "Crawled - currently not indexed"
      // (fetched and declined) while fotosessiya is in no not-indexed bucket,
      // so the survivor is decided by data rather than by which Russian
      // phrasing reads better. Removed from the sitemap in the same commit.
      { source: "/ru/blog/fotografiya-beremennosti-dubai-2026", destination: "/ru/blog/fotosessiya-beremennosti-dubai-2026", permanent: true },

      // ─── 20 URLs Google still holds as 404, found 14 Oct 2026 in GSC ─────
      //
      // GSC "Not found (404)" listed 35 URLs. Checking each live split them
      // 15 / 20: fifteen are ALREADY fixed and the report is simply stale
      // (/terms returns 200, the ar/zh event-shoots redirects work). These
      // twenty are real, and they are almost all city+niche blog posts for the
      // northern emirates — removed during the northern-emirate consolidation
      // WITHOUT redirects.
      //
      // That is the precise mistake this file already documents further up:
      // 90 of 238 Copilot citations (38%) once pointed at URLs retired without
      // redirects. A 404 throws away every link and every citation pointing at
      // it. **Before retiring any URL, add the redirect in the same commit.**
      //
      // Targets follow the consolidation that removed them: a city+niche post
      // for a consolidated emirate goes to that emirate hub, because the
      // emirate is the stronger intent in "maternity photography Fujairah" and
      // because every /locations/<northern-city>/<service> already resolves
      // there. Where an exact city+service page exists, that wins instead.
      { source: "/blog/engagement-photographer-ajman-2026", destination: "/locations/ajman", permanent: true },
      { source: "/blog/headshot-photographer-ajman-2026", destination: "/locations/ajman", permanent: true },
      { source: "/blog/maternity-photography-ajman-2026", destination: "/locations/ajman", permanent: true },
      { source: "/blog/product-photography-ajman-free-zone-2026", destination: "/locations/ajman", permanent: true },
      { source: "/blog/engagement-photographer-fujairah-2026", destination: "/locations/fujairah", permanent: true },
      { source: "/blog/headshot-photographer-fujairah-2026", destination: "/locations/fujairah", permanent: true },
      { source: "/blog/maternity-photography-fujairah-2026", destination: "/locations/fujairah", permanent: true },
      { source: "/blog/engagement-photographer-umm-al-quwain-2026", destination: "/locations/umm-al-quwain", permanent: true },
      { source: "/blog/maternity-photography-umm-al-quwain-2026", destination: "/locations/umm-al-quwain", permanent: true },
      { source: "/blog/newborn-photographer-umm-al-quwain-2026", destination: "/locations/umm-al-quwain", permanent: true },
      { source: "/blog/headshot-photographer-ras-al-khaimah-2026", destination: "/locations/ras-al-khaimah", permanent: true },
      { source: "/blog/newborn-photographer-ras-al-khaimah-2026", destination: "/locations/ras-al-khaimah", permanent: true },
      { source: "/blog/maternity-photography-sharjah-2026", destination: "/locations/sharjah", permanent: true },
      { source: "/blog/food-photography-sharjah-restaurants-2026", destination: "/locations/sharjah", permanent: true },
      { source: "/blog/event-photography-expo-centre-sharjah-2026", destination: "/locations/sharjah", permanent: true },
      // Exact city+service pages exist for these two, so they beat the hub.
      { source: "/blog/wedding-photographer-waldorf-astoria-ras-al-khaimah-2026", destination: "/services/wedding-photography-ras-al-khaimah", permanent: true },
      { source: "/blog/wedding-photography-abu-dhabi-2026", destination: "/services/wedding-photography-abu-dhabi", permanent: true },
      { source: "/blog/food-photography-restaurant-dubai-2026", destination: "/locations/dubai/food-photography", permanent: true },
      // "best production studio dubai" is a choosing query, and this is the
      // page AI engines already cite for it.
      { source: "/blog/best-production-studio-dubai-2026", destination: "/how-to-choose-a-production-company-in-dubai", permanent: true },
      // Pre-dates the -2026 rename; its sibling already redirects here.
      { source: "/blog/how-much-does-dvc-cost-uae", destination: "/blog/how-much-does-video-production-cost-dubai-2026", permanent: true },

      // Group B — same-query duplicates merged into one winner.
      { source: "/blog/headshot-photography-dubai-2026", destination: "/blog/headshot-photographer-dubai-2026", permanent: true },
      { source: "/blog/business-headshots-dubai-2026", destination: "/blog/headshot-photographer-dubai-2026", permanent: true },
      { source: "/blog/baby-photographer-dubai-2026", destination: "/blog/newborn-photographer-dubai-2026", permanent: true },
      { source: "/blog/maternity-photography-dubai-2026", destination: "/blog/maternity-photographer-dubai-2026", permanent: true },
      { source: "/blog/pregnancy-photoshoot-dubai-2026", destination: "/blog/maternity-photographer-dubai-2026", permanent: true },
      { source: "/blog/kids-photography-dubai-2026", destination: "/blog/kids-photographer-dubai-2026", permanent: true },
      { source: "/blog/birthday-party-photographer-dubai-2026", destination: "/blog/birthday-photographer-dubai-2026", permanent: true },
      { source: "/blog/car-photography-dubai-2026", destination: "/blog/automotive-photography-dubai-2026", permanent: true },
      { source: "/blog/indian-wedding-photography-dubai", destination: "/blog/indian-wedding-photographer-dubai-2026", permanent: true },
      { source: "/blog/indian-wedding-photography-dubai-2026", destination: "/blog/indian-wedding-photographer-dubai-2026", permanent: true },
      { source: "/blog/social-media-content-creation-dubai-2026", destination: "/blog/social-media-content-creator-dubai-2026", permanent: true },
      { source: "/blog/best-social-media-content-creators-dubai-2026", destination: "/blog/social-media-content-creator-dubai-2026", permanent: true },
      { source: "/blog/commercial-production-dubai-2026", destination: "/blog/tv-commercial-dubai-2026", permanent: true },
      { source: "/blog/drone-photography-dubai-2026", destination: "/blog/aerial-videography-dubai-2026", permanent: true },
      // Edge redirects mirror fallbackFor() for the five consolidated emirates.
      // Exact historic redirects above retain precedence. Keep the wedding
      // exception before each wildcard and never swallow a live service page.
      { source: "/locations/sharjah/wedding-photography", destination: "/services/wedding-photography-sharjah", permanent: true },
      { source: "/locations/sharjah/:service", destination: "/locations/sharjah", permanent: true },
      { source: "/locations/ajman/wedding-photography", destination: "/services/wedding-photography-ajman", permanent: true },
      { source: "/locations/ajman/:service", destination: "/locations/ajman", permanent: true },
      { source: "/locations/ras-al-khaimah/wedding-photography", destination: "/services/wedding-photography-ras-al-khaimah", permanent: true },
      { source: "/locations/ras-al-khaimah/:service", destination: "/locations/ras-al-khaimah", permanent: true },
      { source: "/locations/fujairah/wedding-photography", destination: "/services/wedding-photography-fujairah", permanent: true },
      { source: "/locations/fujairah/:service", destination: "/locations/fujairah", permanent: true },
      { source: "/locations/umm-al-quwain/wedding-photography", destination: "/services/wedding-photography-umm-al-quwain", permanent: true },
      { source: "/locations/umm-al-quwain/:service", destination: "/locations/umm-al-quwain", permanent: true },
    ];
  },
};

export default nextConfig;
