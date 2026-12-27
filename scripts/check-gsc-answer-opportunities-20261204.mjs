import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const serviceFile = path.join(root, "app", "(en)", "services", "[slug]", "page.tsx");
const industryFile = path.join(root, "app", "(en)", "industries", "[industry]", "page.tsx");
const service = fs.readFileSync(serviceFile, "utf8");
const industry = fs.readFileSync(industryFile, "utf8");

function expect(label, condition) {
  if (!condition) throw new Error(`GSC answer-opportunity regression: ${label}`);
}

const carServiceStart = service.indexOf('  "car-commercials": {', service.indexOf("const SERVICE_DATA"));
const carServiceEnd = service.indexOf('  "corporate-brand-films": {', carServiceStart);
const carService = service.slice(carServiceStart, carServiceEnd);

const automotiveIndustryStart = industry.indexOf('  "automotive": {');
const automotiveIndustryEnd = industry.indexOf('  "healthcare": {', automotiveIndustryStart);
const automotiveIndustry = industry.slice(automotiveIndustryStart, automotiveIndustryEnd);

// Entry prices are checked by scripts/check-prices.mjs. The owner's price list of
// 25 Dec 2026 starts car photography at AED 1,500 and dealership films at AED 8,000.
expect("automotive photography must start at AED 1,500", fs.readFileSync("lib/prices.ts", "utf8").includes('"automotive":             { amount: 1500'));
expect(
  "car-commercial owner must answer the automotive brand-film production intent",
  carService.includes('title: "Car Commercial & Automotive Brand Film Production Dubai"'),
);
expect("car-commercial owner must state the AED 8,000 and AED 25,000 starts", carService.includes("AED 8,000") && carService.includes("AED 25,000"));
expect("car-commercial owner must explain that optional production elements are itemised", carService.toLowerCase().includes("not automatically"));
expect("car-commercial owner must not claim owned drive-in studio facilities", carService.includes("not a claim that every brief is filmed in an owned drive-in soundstage"));
expect("car-commercial owner must link back to the automotive decision hub", service.includes('["automotive", "car-commercials"].includes(params.slug)'));
expect("car-commercial owner must link to published pricing", service.includes('params.slug === "car-commercials"') && service.includes('href="/pricing"'));

expect("automotive hub must link to the commercial owner", automotiveIndustry.includes('href: "/services/car-commercials"'));
expect("automotive hub must link to the general automotive owner", automotiveIndustry.includes('href: "/services/automotive"'));
expect("automotive hub must distinguish AED 1,500 and AED 25,000 scopes", automotiveIndustry.includes("AED 1,500") && automotiveIndustry.includes("AED 25,000"));
expect("automotive hub must not retain the unsupported 1.8M campaign result", !automotiveIndustry.includes("1.8M"));
expect("automotive hub must not retain the unsupported 60% enquiry result", !automotiveIndustry.includes("60%"));
expect("automotive hub must not promise zero compliance risk", !automotiveIndustry.includes("zero compliance risk"));
expect("automotive hub must not promise a 24-hour turnaround", !automotiveIndustry.includes("guaranteed 24-hour"));

console.log("Backyard GSC answer-opportunity regression checks passed.");
