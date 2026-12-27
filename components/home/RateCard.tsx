import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ENTRY_PRICES, formatAed } from "@/lib/prices";

const ROWS = [
  { slug: "reels", name: "Reels and social content", desc: "3 to 4 finished Reels and 20 to 30 edited photos from one session." },
  { slug: "same-day-reels", name: "Same-day Reels", desc: "Event and launch Reels, filmed and edited on the day." },
  { slug: "event-videography", name: "Event coverage", desc: "Conferences, launches, galas and private events, photo or film." },
  { slug: "wedding-photography", name: "Weddings", desc: "Photography alone, or photo and film together from AED 7,500." },
  { slug: "corporate-films", name: "Corporate films", desc: "Company profiles, interviews, culture and training films." },
  { slug: "dvcs", name: "Commercials", desc: "Scripted digital ads. Broadcast TV commercials from AED 45,000." },
  { slug: "podcast", name: "Video podcasts", desc: "Multi-camera recording, full edit, audio master and short clips." },
  { slug: "product-shoots", name: "Product photography", desc: "White-background and lifestyle images, retouched for your store." },
  { slug: "real-estate", name: "Real estate", desc: "Listing photography. Video walkthroughs quoted by property." },
  { slug: "food", name: "Food and restaurants", desc: "Menu, delivery-app and campaign photography." },
];

export function RateRows() {
  return (
    <div className="container-xl">
      <ul className="rate-card" role="list">
        {ROWS.map((row) => {
          const price = ENTRY_PRICES[row.slug];
          return (
            <li key={row.slug}>
              <Link prefetch={false} href={`/services/${row.slug}`}>
                <span className="rate-card__name">{row.name}</span>
                <span className="rate-card__price">{formatAed(price.amount)}</span>
                <span className="rate-card__desc">{row.desc}</span>
                <span className="rate-card__unit">{price.unit}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function RateCard() {
  return (
    <section id="prices" className="section-pad" style={{ background: "var(--black)" }}>
      <div className="container-xl">
        <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="h-section">What it costs</h2>
          <p className="lead">
            Starting prices for our most booked services, excluding VAT. Your quote lists each item separately.
          </p>
        </div>
      </div>
      <RateRows />
      <div className="container-xl">
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/pricing" className="btn-gold"><span>See full packages</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
          <Link href="/services" className="btn-outline"><span>All services</span></Link>
        </div>
      </div>
    </section>
  );
}
