# Backyard Vercel usage remediation — 28 November 2026

## Incident

Vercel emailed `waqasmuhammad54@gmail.com` on 28 November 2026 that the free team `waqas-muhammad-s-projects` had consumed 100% of its included Fluid Active CPU allowance (4 hours) and could be paused on 29 November 2026. Other current warnings were 75% of 300,000 Image Optimization cache reads, 75% of 5,000 image transformations, and an earlier 75% of 10 GB deployment storage warning.

## Verified causes

- The GitHub repository was connected to two Vercel projects. The canonical project `backyardstudioofficial` owns the business domains; `website` was a redundant mirror without a custom business domain or unique application data.
- Each repository update produced preview and production deployments in both projects. At review time the canonical project retained 28 deployments and the duplicate retained 27.
- Root layouts read request headers and middleware ran on almost every document request. The pre-correction build therefore contained only six prerendered routes, while the public content catalogue was served through Vercel Functions. Search crawlers and full-site verification could consume Fluid Active CPU even when human traffic was modest.

## Immediate containment

- Paused the redundant `website` project (`prj_XFWcaeaEIoYWPAelli6s2Zk5OhOP`). Its system URL returns 503 while `https://www.backyardstudioofficial.com/` remains 200 on the canonical project.
- Removed the sitewide middleware and request-header reads.
- Preserved admin behavior with a path-aware client shell so admin pages remain outside public navigation, public structured data and GA loading.
- Did not disable Next image optimization globally because the repository still contains several large source PNG/SVG assets; globally serving those originals would trade Vercel usage for slower pages and larger transfers.

## Verification

- ESLint passed.
- TypeScript passed.
- The complete production build passed and generated 608 pages.
- The prerender manifest increased from 6 static routes to 602 static routes. Public home, blog, service, guide, location, industry, portfolio and translation routes now build as static/SSG content.
- Only the intended API/CRM routes and `/studio/[[...tool]]` remain server-rendered.
- Internal-link, industry, service, translated-blog and Search Console question-growth regression checks passed.
- Local production responses for `/`, `/admin`, `/ar` and `/portfolio/corporate-gala-dubai` returned 200 with `x-nextjs-cache: HIT`. The public pages retained their structured data; `/admin` did not receive public Organization schema.

## Hosting decision

The active Hostinger browser session is `waqasmuhammad54@gmail.com`, with a Business plan containing `demielevator.com` and `dubailegalexpert.com`. It is not the owner-specified `Ragnarking786@gmail.com` account, so no Backyard migration or DNS change was made in the wrong account. A Hostinger migration remains a contingency after the correct account and its Node/Web App capability are verified.

The static correction prevents the same CPU pattern after a reset or paid-plan continuation, but it cannot reverse CPU already consumed in the current Vercel allowance period. Preventing the announced account pause still requires either a Vercel plan upgrade or completing a verified migration before the deadline. No paid upgrade was initiated.
