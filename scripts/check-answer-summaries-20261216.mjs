import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const failures = [];

const requiredTemplates = [
  "app/(en)/page.tsx",
  "app/(en)/about/page.tsx",
  "app/(en)/pricing/page.tsx",
  "app/(en)/contact/page.tsx",
  "app/(en)/testimonials/page.tsx",
  "app/(en)/weddings/page.tsx",
  "app/(en)/wedding-packages/page.tsx",
  "app/(en)/how-to-choose-a-production-company-in-dubai/page.tsx",
  "app/(en)/uae-video-production-cost-report-2026/page.tsx",
  "app/(en)/services/page.tsx",
  "app/(en)/services/[slug]/page.tsx",
  "app/(en)/locations/page.tsx",
  "app/(en)/locations/[city]/page.tsx",
  "app/(en)/locations/[city]/[service]/page.tsx",
  "app/(en)/industries/page.tsx",
  "app/(en)/industries/[industry]/page.tsx",
  "app/(en)/industries/[industry]/[slug]/page.tsx",
  "app/(en)/blog/page.tsx",
  "app/(en)/blog/[slug]/page.tsx",
  "app/(en)/blog/category/[category]/page.tsx",
  "app/(en)/portfolio/page.tsx",
  "app/(en)/portfolio/[slug]/page.tsx",
  "app/(en)/case-studies/page.tsx",
  "app/(en)/case-studies/[slug]/page.tsx",
  "app/(en)/guides/page.tsx",
  "app/(en)/guides/[slug]/page.tsx",
  "app/(en)/production-portfolio/page.tsx",
  "app/(en)/production-portfolio/[sector]/page.tsx",
  "app/ar/services/[slug]/page.tsx",
  "app/ru/services/[slug]/page.tsx",
  "app/zh/services/[slug]/page.tsx",
];

const serviceRoot = path.join(root, "app", "(en)", "services");
const staticServicePages = fs.readdirSync(serviceRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "[slug]")
  .map((entry) => `app/(en)/services/${entry.name}/page.tsx`)
  .filter((file) => fs.existsSync(path.join(root, file)));

for (const file of [...requiredTemplates, ...staticServicePages]) {
  const source = read(file);
  if (!source.includes("<AnswerSummary")) failures.push(`${file}: missing AnswerSummary`);
}

const component = read("components/shared/AnswerSummary.tsx");
for (const marker of ["data-answer-summary", "<section", "<h2", "<ul", "speakable"]) {
  if (!component.includes(marker)) failures.push(`AnswerSummary component: missing ${marker}`);
}
if (component.includes("dangerouslySetInnerHTML")) {
  failures.push("AnswerSummary component must not inject HTML");
}

const footerFiles = [
  "components/layout/Footer.tsx",
  "components/layout/ArFooter.tsx",
  "components/layout/RuFooter.tsx",
  "components/layout/ZhFooter.tsx",
];
for (const file of footerFiles) {
  const source = read(file);
  if (!source.includes("5027158334939770142")) failures.push(`${file}: missing verified Google Business Profile link`);
  if (/<iframe\b/i.test(source)) failures.push(`${file}: sitewide map iframe is not allowed`);
}

const sitemap = read("app/sitemap.ts");
if (!sitemap.includes('new Date("2026-12-16T00:00:00+04:00")')) {
  failures.push("sitemap: missing accurate summary release lastmod");
}
if (!sitemap.includes("localizedServices")) {
  failures.push("sitemap: localized service pages are not declared");
}

const changedSources = [...requiredTemplates, ...staticServicePages, "components/shared/AnswerSummary.tsx"]
  .map(read)
  .join("\n");
if (/guarantee(?:s|d)?\s+(?:an?\s+)?AI\s+(?:citation|ranking)/i.test(changedSources)) {
  failures.push("unsupported AI citation or ranking guarantee found");
}

if (failures.length) {
  console.error("Answer-summary regression failed:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`Answer-summary regression passed for ${requiredTemplates.length + staticServicePages.length} route templates and ${footerFiles.length} locale footers.`);
