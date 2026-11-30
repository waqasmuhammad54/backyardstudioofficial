# Backyard Studio Google Search and AI review — 30 November 2026

## Decision summary

Backyard Studio is technically eligible for normal Google Search and Google's generative search experiences after this release. The production candidate keeps Googlebot access open, provides indexable HTML, canonical URLs, sitemaps, visible first-party content and supported structured data. No implementation can guarantee ranking, indexing or an AI citation.

There was no new Google Search documentation entry dated 30 November 2026. The latest documented changes available on the audit date were published on 27 November and clarified sitemap and 404 guidance. Google announced a December 2026 core update on 24 November, but the official incident record still described it as scheduled; it had not started on 30 November. Accordingly, this release fixes current, demonstrable defects and does not attempt speculative tuning for an update that is not yet running.

## Official evidence used

- Google Search documentation updates: https://developers.google.com/search/updates
- December 2026 core update incident: https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X
- AI search optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Generative AI attribution and factuality: https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality
- Generative AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Localized versions and language signals: https://developers.google.com/search/docs/specialty/international/localized-versions
- Structured data policy: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Speakable structured data scope: https://developers.google.com/search/docs/appearance/structured-data/speakable

## Verified baseline

- The sitemap contains 506 canonical URLs; every URL returned HTTP 200 in the pre-release crawl.
- The crawl found 549 unique internal targets, zero broken internal links and zero internal links pointing through redirects.
- No exact duplicate title, meta-description or H1 groups were found.
- No sitemap page fell below 120 comparable text tokens. The shortest portfolio pages still contained more than 1,000 measured words/width units, so they were not classified as thin pages.
- Five portfolio similarity clusters reached at most 70% similarity, but each retained unique project descriptions and more than 1,000 words. No consolidation or canonical removal was justified without Search Console performance evidence.
- `robots.txt`, the XML sitemap, image sitemap and public pages were reachable. Googlebot, Googlebot-Image, Google-Extended, OAI-SearchBot and Claude-SearchBot were not blocked from public content.

## Corrections in this release

1. **Correct document language.** English, Arabic, Russian and Simplified Chinese route groups now render `lang="en"`, `lang="ar"`, `lang="ru"` and `lang="zh-Hans"` at the root HTML element. Arabic also renders right-to-left direction.
2. **Removed unsupported Speakable markup.** Commercial service, pricing, guide, wedding and journal pages no longer emit `SpeakableSpecification`. Google's documented Speakable feature remains a limited beta for topical news answers and was not appropriate for Backyard's commercial pages.
3. **Removed hidden FAQ markup.** Seventy-one translated articles no longer emit FAQPage structured data when the questions and answers are not visible to readers. Five translated articles with genuinely visible FAQ sections retain matching FAQPage data.
4. **Corrected city-hub claims and markup.** City hubs no longer emit a hidden FAQPage or a keyword-stuffed block containing unverified superlatives, relationship claims and blanket permit assertions. They now describe real service categories, quote inputs, location checks and conditional aerial-permit checks in concise visible copy. Breadcrumb data remains.
5. **Added a repeatable AI/search audit.** The project now includes a crawler that checks every sitemap URL for status, canonical, language, noindex, structured-data parsing, hidden FAQs, unsupported markup and critical crawler access.

## Validation results

- ESLint: passed.
- TypeScript: passed.
- Internal link and inventory regressions: passed.
- Next.js production build: passed; 609 static pages generated.
- Growth-page verification: passed; 506 sitemap URLs and 86 new-page internal targets checked.
- Post-build Google AI/search audit: 506 URLs checked, zero hard issues.
- Critical crawler access: passed for Googlebot, Google-Extended, OAI-SearchBot and Claude-SearchBot.
- Unsupported Speakable, SearchAction and HowTo output in the audited pages: none.
- Hidden FAQPage output: none.

The audit records advisory Article fields on legacy pages: 54 lack a matching Article image field, nine lack `dateModified`, and 53 lack `mainEntityOfPage`. These are recommended fields, not required eligibility failures. They were not filled with invented dates, generic images or invisible data because Google's policy requires structured data to represent visible page content accurately.

## Search Console limitation

The signed-in Chrome account `waqasmuhammad54@gmail.com` did not have access to the `backyardstudioofficial.com` domain property on 30 November 2026. Therefore this review could not verify the account-level Search generative AI inclusion control, current query performance, or request individual recrawls. The public technical audit and sitemap checks were completed independently. Restoring Search Console access is required before performance-led consolidation of translated or similar pages.

## Deliberate non-actions

- `llms.txt` is retained for non-Google consumers, but it is not treated as a Google ranking, indexing or citation control.
- Google-Extended remains separate from Google Search ranking and Googlebot crawling; allowlisting it is not represented as a ranking benefit.
- No mass creation of near-duplicate service/location pages was performed.
- No existing translated page was removed or noindexed without Search Console evidence about traffic and query ownership.
- No FAQ, HowTo, review or Article data was invented to chase a rich result.
- No claim is made that this release guarantees inclusion in AI Overviews, AI Mode, rankings or citations.

## Follow-up after the December update starts

When Google marks the December 2026 core update as started, record its actual dates and wording, avoid changes during the rollout unless a user-facing defect exists, and compare Search Console query/page data only after the rollout completes and data stabilizes. Prioritize longer and complex-question coverage using real first-hand production evidence, not generic rewrites.
