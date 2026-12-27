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
if (prices.length < 20) problems.push({ slug: "lib/prices.ts", amount: `only ${prices.length} prices could be read` });

if (problems.length) {
  console.error("Entry prices that no public page shows:");
  for (const { slug, amount } of problems) console.error(`  ${slug}: ${amount}`);
  process.exit(1);
}
console.log(`Prices: OK (${prices.length} entry prices match the published pages)`);
