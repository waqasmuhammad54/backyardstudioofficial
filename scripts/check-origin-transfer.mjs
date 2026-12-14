import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import nextConfig from "../next.config.mjs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const routes = [
  "app/(en)/blog/[slug]/page.tsx",
  "app/(en)/blog/category/[category]/page.tsx",
];
for (const path of routes) {
  assert.match(read(path), /export const dynamicParams = false;/, path);
  assert.match(read(path), /export function generateStaticParams\(/, path);
}
assert.match(read("app/(en)/blog/page.tsx"), /<Link prefetch=\{false\} key=\{post\.slug\}/);
assert.match(read("app/(en)/blog/category/[category]/page.tsx"), /<Link prefetch=\{false\}\s+key=\{post\.slug\}/);
assert.match(read("app/(en)/blog/[slug]/page.tsx"), /<Link prefetch=\{false\} key=\{rp\.slug\}/);

const cities = ["sharjah", "ajman", "ras-al-khaimah", "fujairah", "umm-al-quwain"];
const cityServiceSource = read("app/(en)/locations/[city]/[service]/page.tsx");
const redirects = await nextConfig.redirects();
for (const city of cities) {
  // A newly authored city/service page must not be hidden by an edge wildcard.
  assert.ok(!new RegExp("^\\s*[\"']" + city + "/[a-z-]+[\"']\\s*:", "m").test(cityServiceSource), city + ": remove/update wildcard before adding a live city service");
  const wedding = redirects.findIndex(r => r.source === "/locations/" + city + "/wedding-photography" && r.destination === "/services/wedding-photography-" + city && r.permanent);
  const generic = redirects.findIndex(r => r.source === "/locations/" + city + "/:service" && r.destination === "/locations/" + city && r.permanent);
  assert.ok(wedding >= 0 && generic > wedding, city + ": redirect order");
}
console.log("Origin-transfer source guards passed. Run a preview build and HTTP regression tests before production.");
