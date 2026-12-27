import { aerialCopy } from "@/lib/aviationStatus";
import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import RateCard from "@/components/home/RateCard";
import SelectedWork from "@/components/home/SelectedWork";
import HowItWorks from "@/components/home/HowItWorks";
import ContactSection from "@/components/home/ContactSection";
import GoogleReviews from "@/components/shared/GoogleReviews";
import FaqList from "@/components/shared/FaqList";
import { RESOURCE_GUIDES } from "@/lib/growthResources";
import Link from "next/link";
import { faqSchema, itemListSchema, personSchema } from "@/lib/structuredData";
import AnswerSummary from "@/components/shared/AnswerSummary";

export const metadata: Metadata = {
  // SERP reverse-engineering, Aug 2026. Every organic winner for "video production
  // company dubai" ranks with their HOMEPAGE, and each pairs the exact keyword with one
  // differentiator (studio52 uses "48+ Years Expertise"). We had the keyword but no
  // differentiator at all.
  //
  // Published pricing is the differentiator nobody else in this SERP has — most Dubai
  // studios quote privately, and a paid competitor is already bidding on "Clear Pricing,
  // No Hidden Costs", which proves the angle converts here. We actually publish ours.
  title: { absolute: "Video Production Company Dubai | Prices Published Upfront" },
  description: "Dubai production studio with prices published, not quoted privately. Social and events from AED 2,500, weddings from AED 3,500. Same rates in all 7 emirates.",
  keywords: [
    "production house Dubai",
    "video production company Dubai",
    "event production company Dubai",
    "wedding videographer Dubai",
    "wedding photography Dubai",
    "pre wedding photoshoot Dubai",
    "social media content creation Dubai",
    "Instagram reels production Dubai",
    "TikTok content creation Dubai",
    "corporate video production Dubai",
    "film production company Dubai",
    "event videographer Dubai",
    "video production company Dubai UAE",
    "commercial video production Dubai",
  ],
  // The AR/RU/ZH layouts each declare all four language variants, but the EN homepage
  // declared none — so the cluster was one-way and Google ignores one-way hreflang.
  // This closes the loop: every locale now points at every other, x-default to EN.
  alternates: {
    canonical: "https://www.backyardstudioofficial.com",
    languages: {
      "en":        "https://www.backyardstudioofficial.com",
      "ar":        "https://www.backyardstudioofficial.com/ar",
      "ru":        "https://www.backyardstudioofficial.com/ru",
      "zh":        "https://www.backyardstudioofficial.com/zh",
      "x-default": "https://www.backyardstudioofficial.com",
    },
  },
};

const HOME_FAQS = [
  {
    question: "How much does video production cost in Dubai?",
    answer: "At Backyard Studio Official a half-day social or event shoot starts from AED 2,500, a corporate film from AED 5,000, a digital commercial from AED 15,000 and a broadcast TV commercial from AED 45,000, all excluding VAT. Crew size, shoot days, locations, talent and editing decide the final figure, and the quote lists each one.",
  },
  {
    question: "How quickly can you start?",
    answer: "Most shoots can be crewed within 48 to 72 hours of a confirmed brief. Shorter notice is possible when a crew is free. Filming permits are often the slowest part, so check the location first.",
  },
  {
    question: "Do you film outside Dubai?",
    answer: "Yes. Backyard Studio Official covers all seven emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, at the same published prices.",
  },
  {
    question: "What do wedding packages include?",
    answer: "Photo-only coverage starts from AED 3,500 for one photographer and three hours. Photo and film together starts from AED 7,500, and larger packages add crew, albums and longer coverage. We photograph nikah ceremonies, engagements, pre-wedding sessions and receptions.",
  },
  {
    question: "Do you make Instagram Reels and TikTok videos?",
    answer: "Yes. A half-day shoot produces 3 to 4 finished Reels and 20 to 30 edited photos from AED 2,500. Monthly packages and same-day event Reels are also available.",
  },
  {
    question: "Can you film with a drone?",
    answer: aerialCopy("en"),
  },
  {
    question: "Do you have a studio for green screen and interviews?",
    answer: "Yes. Studio hire starts from AED 1,500 and includes lighting and a choice of backdrops. It suits ads, testimonials, product work and talking-head interviews.",
  },
  {
    question: "Which languages do you work in?",
    answer: "English, Arabic, Urdu, Hindi, Tagalog and Russian. This website is also available in Arabic, Russian and Chinese.",
  },
  {
    question: "Who runs Backyard Studio Official?",
    answer: "Fahad Iqbal Butt is Founder and CEO, and Syed Mazhar Zaidi is Co-Founder and Creative Head. The studio was founded in 2019 and has worked in the UAE since 2023. It is registered as Backyardstudio official For Commercial Photographs Production.",
  },
];

const HOME_SERVICES_LIST = [
  { name: "Event Photography & Videography Dubai", url: "https://www.backyardstudioofficial.com/services/event-videography", description: "Professional event photography and videography across Dubai and UAE from AED 2,500." },
  { name: "Wedding Photography & Videography Dubai", url: "https://www.backyardstudioofficial.com/services/wedding-photography", description: "Wedding photography from AED 3,500, photo and film from AED 7,500." },
  { name: "Digital Video Commercials (DVC) Dubai", url: "https://www.backyardstudioofficial.com/services/dvcs", description: "Professional DVC production in Dubai from AED 15,000. Social media, broadcast and digital." },
  { name: "Instagram Reels & TikTok Production Dubai", url: "https://www.backyardstudioofficial.com/services/reels", description: "Reels and TikTok content for UAE brands from AED 2,500." },
  { name: "Social Media Content Creation Dubai", url: "https://www.backyardstudioofficial.com/services/social-media-content", description: "Full-service social media content creation for UAE brands from AED 2,500." },
  { name: "Corporate Films Dubai", url: "https://www.backyardstudioofficial.com/services/corporate-films", description: "Brand documentaries and corporate films in Dubai from AED 5,000." },
  { name: "Real Estate Photography & Videography Dubai", url: "https://www.backyardstudioofficial.com/services/real-estate", description: "Professional real estate photo and video for Dubai property listings from AED 800." },
  { name: "Product Photography Dubai", url: "https://www.backyardstudioofficial.com/services/product-shoots", description: "Professional product photography for e-commerce and brands in Dubai from AED 150 per image." },
  { name: "Podcast Videography Dubai", url: "https://www.backyardstudioofficial.com/services/podcast", description: "Multi-camera video podcast production in Dubai from AED 4,000." },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(HOME_FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(HOME_SERVICES_LIST)) }}
      />
      {/* P4: homepage showreel is decorative — VideoObject reserved for /portfolio/[slug] watch pages */}
      {/* Person schemas — GEO/LLM entity signals for founders */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema({
            name: "Fahad Iqbal Butt",
            jobTitle: "Founder & CEO",
            description: "Fahad Iqbal Butt is the Founder and CEO of Backyard Studio Official. He founded the studio in 2019 and leads its production business and creative direction.",
            url: "https://www.backyardstudioofficial.com/about",
            sameAs: ["https://www.instagram.com/backyardstudioofficial/"],
          }))
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema({
            name: "Syed Mazhar Zaidi",
            jobTitle: "Co-Founder & Creative Head",
            description: "Syed Mazhar Zaidi is the Co-Founder and Creative Head of Backyard Studio Official. He leads cinematography, documentary storytelling, post-production, and creative craft.",
            url: "https://www.backyardstudioofficial.com/about",
            sameAs: ["https://www.imdb.com/name/nm14029494/"],
          }))
        }}
      />
      <Hero />
      <RateCard />
      <SelectedWork />
      <HowItWorks />
      <GoogleReviews />

      {/* The studio in brief. AnswerSummary is a fixed, server-rendered block. */}
      <section className="section-pad" style={{ background: "var(--black-2)" }} aria-label="About Backyard Studio">
        <div className="container-xl grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="h-section">The studio</h2>
            <p className="lead mt-6">
              Fahad Iqbal Butt and Syed Mazhar Zaidi started Backyard Studio in 2019. The team has worked from Al Barsha, Dubai, since 2023.
            </p>
            <Link href="/about" className="btn-outline mt-8"><span>Meet the team</span></Link>
          </div>
          <AnswerSummary
            answer="Backyard Studio Official is a Dubai production company creating commercial video, event coverage, wedding films, Reels and photography across all seven UAE emirates."
            takeaways={[
              <span key="pricing">Published packages start from AED 2,500. <Link href="/pricing" className="link-gold">Compare pricing</Link></span>,
              <span key="services">Each <Link href="/services" className="link-gold">service</Link> page lists its scope, price and turnaround.</span>,
              <span key="work">All <Link href="/portfolio" className="link-gold">portfolio films</Link> can be played on this site.</span>,
              <span key="locations">Crews travel to <Link href="/locations" className="link-gold">every emirate</Link>.</span>,
            ]}
          />
        </div>
      </section>

      {/* Visible FAQs must match the FAQPage JSON-LD above */}
      <section className="section-pad" style={{ background: "var(--black)" }} id="faqs">
        <div className="container-xl grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">Before you book</h2>
          <FaqList items={HOME_FAQS} />
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--black-2)" }} aria-labelledby="planning-guides">
        <div className="container-xl">
          <h2 id="planning-guides" className="h-section mb-8">Plan it properly</h2>
          <ul className="grid gap-x-10 md:grid-cols-2" role="list">
            {[
              ...RESOURCE_GUIDES.map((guide) => ({ href: `/guides/${guide.slug}`, label: guide.shortTitle })),
              { href: "/uae-video-production-cost-report-2026", label: "UAE video production cost report 2026" },
              { href: "/how-to-choose-a-production-company-in-dubai", label: "How to choose a production company in Dubai" },
              { href: "/blog/video-podcast-production-dubai-2026", label: "How to start a video podcast in the UAE" },
              { href: "/blog/filming-locations-dubai-2026", label: "Filming locations in Dubai" },
            ].map((item) => (
              <li key={item.href} className="border-t" style={{ borderColor: "var(--border)" }}>
                <Link prefetch={false} href={item.href} className="block py-4 text-lg text-cream transition-colors hover:text-[var(--gold-light)]">{item.label}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-base">
            <Link href="/guides" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>All guides</Link>
            <Link href="/blog" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>All articles</Link>
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          INTERNAL LINKS — Production Services Dubai & UAE
          Unblocks Google crawl of all service/location/industry pages.
          CRITICAL for indexing — do not remove.
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-16 border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl">
          <h2 className="text-lg font-semibold mb-8" style={{ color: "var(--cream)" }}>Production services in Dubai and the UAE</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">

            {/* Video Production */}
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "var(--cream)" }}>Video Production</p>
              <ul className="space-y-1">
                {[
                  ["Event Videography Dubai", "/services/event-videography"],
                  ["DVCs & TV Commercials", "/services/dvcs"],
                  ["Car Commercials Dubai", "/services/car-commercials"],
                  ["Corporate Films Dubai", "/services/corporate-films"],
                  ["Corporate Brand Films", "/services/corporate-brand-films"],
                  ["Documentary Films", "/services/documentary"],
                  ["Event Video Editing", "/services/event-video-editing"],
                  ["Video Editing Dubai", "/services/pre-post-production"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className="inline-block py-1 text-sm hover:underline" style={{ color: "var(--silver)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Photography */}
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "var(--cream)" }}>Photography</p>
              <ul className="space-y-1">
                {[
                  ["Wedding Photography Dubai", "/services/wedding-photography"],
                  ["Event Photography Dubai", "/locations/dubai/event-photography"],
                  ["Product Photography Dubai", "/services/product-shoots"],
                  ["Fashion Photography Dubai", "/services/fashion-shoots"],
                  ["Corporate Headshots Dubai", "/locations/dubai/headshot-photography"],
                  ["Food Photography Dubai", "/services/food"],
                  ["Automotive Photography Dubai", "/services/automotive"],
                  ["Hotel Photography Dubai", "/services/hotel-photography"],
                  ["Real Estate Photography Dubai", "/services/real-estate"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className="inline-block py-1 text-sm hover:underline" style={{ color: "var(--silver)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Digital */}
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "var(--cream)" }}>Social &amp; Digital</p>
              <ul className="space-y-1">
                {[
                  ["Instagram Reels Dubai", "/services/reels"],
                  ["Same-Day Reels Dubai", "/services/same-day-reels"],
                  ["Social Media Shoots Dubai", "/services/social-media-shoots"],
                  ["TikTok Content Dubai", "/services/social-media-content"],
                  ["Ads Production Dubai", "/services/ads-shooting"],
                  ["YouTube Video Production", "/services/youtube-content"],
                  ["Podcast Production Dubai", "/services/podcast"],
                  ["Testimonial Videos Dubai", "/services/testimonial-videos"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className="inline-block py-1 text-sm hover:underline" style={{ color: "var(--silver)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations & Industries */}
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "var(--cream)" }}>Locations &amp; Industries</p>
              <ul className="space-y-1">
                {[
                  ["Production Company Dubai", "/locations/dubai"],
                  ["Video Production Abu Dhabi", "/locations/abu-dhabi"],
                  ["Photography Sharjah", "/locations/sharjah"],
                  ["Production RAK", "/locations/ras-al-khaimah"],
                  ["Sports Production UAE", "/industries/sports"],
                  ["Automotive Production UAE", "/industries/automotive"],
                  ["Healthcare Content UAE", "/industries/healthcare"],
                  ["Tech Video Production UAE", "/industries/tech"],
                  ["Education Video UAE", "/industries/education"],
                  ["Holiday Home Photography", "/industries/hospitality/holiday-home-content"],
                  ["All UAE Locations", "/locations"],
                  ["Video Production Pricing", "/pricing"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className="inline-block py-1 text-sm hover:underline" style={{ color: "var(--silver)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>
      {/* ══ END INTERNAL LINKS ══════════════════════════════════════ */}

      <ContactSection />
    </>
  );
}
