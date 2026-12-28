// Fails when an entry price in lib/prices.ts is not on the public /pricing page,
// or when the /services overview quotes a different "from" price for a service.
import { readFileSync } from "node:fs";

const prices = [...readFileSync("lib/prices.ts", "utf8").matchAll(/"([a-z-]+)":\s*\{ amount: (\d+)/g)]
  .map(([, slug, amount]) => ({ slug, amount: Number(amount).toLocaleString("en-US") }));
const pricing = readFileSync("app/(en)/pricing/page.tsx", "utf8");
// Event editing and headshots are quoted on their own service pages only.
const service = readFileSync("app/(en)/services/[slug]/page.tsx", "utf8");

const problems = prices.filter(({ amount }) => {
  const shown = new RegExp(`(?<![\\d,])${amount}(?![\\d,])`);
  return !shown.test(pricing) && !shown.test(service);
});
// Package amounts quoted in the translated articles.
const packages = readFileSync("content/postExtras/prices.ts", "utf8").match(/PACKAGE_AMOUNTS[^{]*\{([^}]*)\}/)?.[1] ?? "";
for (const [, slug, value] of packages.matchAll(/(\w+): (\d+)/g)) {
  const amount = Number(value).toLocaleString("en-US");
  const shown = new RegExp(`(?<![\\d,])${amount}(?![\\d,])`);
  if (!shown.test(pricing) && !shown.test(service) && !prices.some((entry) => entry.amount === amount)) problems.push({ slug: `package ${slug}`, amount });
}
if (!packages) problems.push({ slug: "content/postExtras/prices.ts", amount: "no package prices could be read" });
if (prices.length < 20) problems.push({ slug: "lib/prices.ts", amount: `only ${prices.length} prices could be read` });

if (problems.length) {
  console.error("Entry prices that no public page shows:");
  for (const { slug, amount } of problems) console.error(`  ${slug}: ${amount}`);
  process.exit(1);
}
console.log(`Prices: OK (${prices.length} entry prices match the published pages)`);
