import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DELIVERED_DISPLAY } from "@/lib/brandStats";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/googleReviews";
import { waLink } from "@/lib/whatsapp";

/** Server-rendered and still: one frame from our own footage, no slider script. */
export default function Hero() {
  return (
    <section id="hero" className="hero">
      <Image
        src="/images/work/echoes-b-roll.webp"
        alt="A man lifting water from a river at sunset, from the Backyard Studio film Echoes of Untold Stories"
        fill
        priority
        className="hero__img"
        sizes="100vw"
        quality={70}
      />
      <div className="container-xl">
        <h1>Dubai video production company</h1>
        <p className="lead mt-6" style={{ color: "var(--cream)" }}>
          Commercials, events, weddings and social content, filmed across all seven emirates. Our prices are public, so you know the range before you call.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-gold"><span>Get a quote</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
          <a href={waLink("Hi Backyard Studio, I'd like a quote.")} target="_blank" rel="noreferrer" className="btn-outline"><span>Ask on WhatsApp</span></a>
        </div>
        <p className="hero__facts">
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Rated {GOOGLE_RATING} on Google</a>
          <span>{PROJECTS_DELIVERED_DISPLAY} projects since 2019</span>
          <span>Reply within 2 hours</span>
        </p>
      </div>
    </section>
  );
}
