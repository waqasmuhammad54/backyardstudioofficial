import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroMedia from "@/components/home/HeroMedia";
import { PROJECTS_DELIVERED_DISPLAY } from "@/lib/brandStats";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/googleReviews";

const SERVICES = [
  "Events", "Same-day Reels", "Commercials", "Corporate films", "Weddings",
  "Podcasts", "Food and restaurants", "Property tours", "Live streaming", "Aerial",
];

/** The studio's original hero lettering and service strip, over its own footage. */
export default function Hero() {
  return (
    <section id="hero" className="hero">
      <HeroMedia alt="Backyard Studio filming in the UAE" />
      <div className="container-xl">
        <p className="hero__eyebrow">Production company in Dubai</p>
        <h1 aria-label="Dubai video production company">
          <span>Dubai video</span>{" "}
          <span className="gold-text">Production</span>{" "}
          <span className="text-stroke">Company.</span>
        </h1>
        <div className="hero__row">
          <p className="hero__lead">
            Commercials, events, weddings and social content across all seven emirates, with prices you can see before you call.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-gold"><span>Get a quote</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
            <Link href="/portfolio" className="btn-outline"><span>Watch our work</span></Link>
          </div>
        </div>
        <p className="hero__facts">
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Rated {GOOGLE_RATING} on Google</a>
          <span>{PROJECTS_DELIVERED_DISPLAY} projects since 2019</span>
          <span>Reply within 2 hours</span>
        </p>
      </div>
      <div className="hero__strip" aria-hidden="true">
        <div className="marquee-track">
          {[...SERVICES, ...SERVICES].map((item, index) => <span key={index}>{item}<i>✦</i></span>)}
        </div>
      </div>
    </section>
  );
}
