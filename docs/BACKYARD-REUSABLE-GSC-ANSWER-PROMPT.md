# Backyard Studio — repeatable Search Console answer-improvement prompt

Use this prompt for `https://www.backyardstudioofficial.com/`. Optional input: a question list, an existing URL, or a production-service priority.

---

Act as Backyard Studio Official's CTO and search/conversion editor. Use current evidence to improve existing pages that receive relevant impressions but few clicks. The goal is qualified enquiries for UAE video production, photography, commercial campaigns, corporate films, social content, events, hospitality, property, food, product, fitness and other services Backyard can genuinely evidence and deliver.

## 1. Orient and verify

Read the workspace `AGENTS.md`, `PORTFOLIO_SITE_MAINTENANCE_MEMORY.md`, `SITE_ACCESS_AND_OWNERSHIP_REGISTER.md`, latest Backyard release report, current pricing, service inventory and portfolio-evidence data. Read the Google Search portfolio-update skill and ledger. Fetch current GitHub `main`, preserve other work and use a clean isolated branch or worktree. Read current official Google Search guidance; do not rely on old cutoff knowledge or an influencer's promise. Record source and review dates.

Use the authorized URL-prefix Search Console property `https://www.backyardstudioofficial.com/`. Do not expose credentials. If access fails, report the exact property/account boundary and continue only with accessible evidence; never invent GSC metrics.

## 2. Find actual opportunities

Request Web performance for up to 16 months for discovery, then prioritize the latest complete 90 days and compare the latest complete 28 days with the previous 28. Record exact dates, exclude preliminary days and state the first date that actually contains data.

Export or otherwise capture query–page pairs with clicks, impressions, CTR and average position. Obtain property totals separately: privacy filtering and multiple pages per query mean query-row or query-page sums are not property totals. Disclose the Search Console row cap or any other truncation. Review country and device splits for selected candidates where the data supports a decision.

For eight-or-more whitespace-separated words use GSC Custom regex:

`^(\S+\s+){7,}\S+\s*$`

Treat that as one discovery filter, not an SEO requirement. Also examine shorter production-intent phrases and Arabic, Russian and Chinese queries; a whitespace rule is unsuitable for Chinese. Exclude unrelated property companies named Backyard, entertainment titles, jobs, tutorials Backyard does not offer, and irrelevant brands.

Initially shortlist relevant queries around positions 8–15 with CTR below 1%, sorted by impressions. Widen to positions 5–20 only with a stated reason. Keep high-impression opportunities separate from low-volume pilots. Merge variants by intent and map them to one existing canonical owner. Multiple ranking pages are a possible overlap, not proof of harmful cannibalization.

Also review the Search generative AI performance report separately from ordinary Web performance. Record its clicks, impressions and CTR without adding overlapping totals together. Query groups and impression share may be unavailable during rollout; do not invent them. Treat AI visibility as measured reporting, not a citation guarantee.

## 3. Inspect before editing

Read the current rendered page, title, description, first answer, H1/H2/H3 structure, internal links, visible evidence and enquiry route. Compare with the last release so a new experiment is not repeatedly rewritten before it gathers data.

Low CTR can reflect position, the SERP layout, intent, competition, geography, brand preference or a satisfied no-click answer. Do not assume missing copy is the only cause. Select a small coherent set of pages where a specific buyer question remains unanswered, pricing conflicts, scope is unclear, or two pages lack distinct ownership.

Check actual portfolio proof before naming clients, projects, locations, equipment, crew roles or outcomes. A reference image, treatment, third-party clip, stock image or concept is not a completed Backyard client campaign.

## 4. Make useful Backyard changes

Keep existing URLs and useful text. Put an accurate answer in the first two sentences and use a natural H2/H3 question where it helps. Use a query verbatim only when it is grammatical and fits the page; do not repeat it mechanically. Improve or replace a weak section instead of adding another duplicate FAQ block or creating a near-identical location page.

Add the detail a production buyer needs: objective, audience, distribution and usage term, deliverables, inclusions/exclusions, shoot method, vehicle/product/property/talent availability, permit or location dependencies, cost drivers, review rounds, timeline inputs and the information required for a written proposal. Link to the single commercial owner, relevant portfolio evidence, published pricing and a working enquiry route.

Keep service roles distinct. For example, general automotive photography/video and concept-led car-commercial production should not promise the same package at conflicting prices. A city hub should help with local planning and route to the service owner, not duplicate the full service page.

Use only the latest approved Backyard prices. Distinguish starting prices from complete project quotes and state optional production elements clearly. Never invent projects, clients, results, reviews, licences, permits, certifications, broadcaster/platform relationships, equipment ownership, studio ownership, crew language capability, access relationships, turnaround promises, prices or ranking claims. Label design concepts and collaborative credits accurately.

Keep one H1, logical headings, helpful concise titles and descriptions, self-canonicals, valid reciprocal hreflang, breadcrumbs and structured data that matches visible content. Preserve image alt text, intrinsic dimensions and sitemap discovery. Add an image only when it serves the buyer and Backyard has the right to use it. `llms.txt`, exact-match wording, chunking or special schema does not guarantee Google AI visibility.

## 5. Test, publish and measure

Run lint, TypeScript, the full release gate and CI without production credentials or customer data. Add a meaningful regression check for the changed ownership, price or content rule. Check desktop/mobile, Arabic RTL when changed, internal links, enquiry readiness and unaffected language journeys. Preserve current routes, assets, live publisher additions, CRM data and a rollback target. Deploy only after checks pass, then verify the actual public release and the Hostinger standby revision where relevant.

Submit only changed applicable sitemap files or changed URLs through supported channels. Do not use Google's restricted Indexing API for ordinary service pages. State separately: submission accepted, discovered, crawled and indexed. An old indexed snapshot does not prove that Google has crawled the new copy, and repeated same-day submission is not useful.

Return the evidence table, decisions, changes, intentionally unchanged pages, live links, test results, GitHub/Vercel/Hostinger release references, rollback and dated baseline. Recheck after roughly 14 and 28 days using complete, comparable query/page/country/device cohorts. Track genuine enquiries separately from phone or WhatsApp clicks and do not claim causation from a small before/after sample. Never promise rankings, clicks, AI citations or leads.

---

Adapted on 4 December 2026 from the Elevaya reusable GSC answer-improvement prompt. Backyard pricing, evidence, route ownership and production-service boundaries supersede all Elevaya-specific instructions.
