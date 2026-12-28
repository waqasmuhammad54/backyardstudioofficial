import type { Metadata } from "next";
import PageDepth from "@/components/shared/PageDepth";
import Link from "next/link";
import { alternatesFor } from "@/lib/hreflang";
import { breadcrumbSchema } from "@/lib/structuredData";
import GoogleReviews from "@/components/shared/GoogleReviews";
import WorkGrid from "@/components/shared/WorkGrid";
import { WORK } from "@/lib/work";

const TITLE = "Backyard Studio Reviews | 5.0 on Google, Dubai";
const DESCRIPTION = "Backyard Studio Official holds 5.0 on Google from 8 client reviews. Read what clients say, check the live profile yourself, and watch the films we publish.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: alternatesFor("/testimonials"),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.backyardstudioofficial.com/testimonials",
    siteName: "Backyard Studio Official",
    locale: "en_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Backyard Studio Official, Dubai" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function TestimonialsPage() {
  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: "Home", url: "https://www.backyardstudioofficial.com" },
        { name: "Reviews", url: "https://www.backyardstudioofficial.com/testimonials" },
      ])) }} />
      <h1 className="sr-only">Backyard Studio Official client reviews</h1>
      <GoogleReviews />
      <section className="section-pad" style={{ background: "var(--black-2)" }}>
        <div className="container-xl">
          <h2 className="h-section">Judge the work too</h2>
          <p className="lead mt-6 mb-10">Reviews tell you how a team behaves. The films show what you get.</p>
          <WorkGrid items={WORK.slice(0, 3)} />
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-gold"><span>Get a quote</span></Link>
            <Link href="/portfolio" className="btn-outline"><span>See all films</span></Link>
          </div>
        </div>
      </section>
      <PageDepth page="testimonials" />
    </div>
  );
}
