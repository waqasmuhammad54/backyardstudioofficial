import Image from "next/image";
import Link from "next/link";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { PROJECTS_DELIVERED_DISPLAY } from "@/lib/brandStats";

// Sitewide footer links = the strongest internal-link signal on the site.
// Every href here must resolve 200 (no 404s, no redirect chains) and should point
// at a commercial/money page. Verified against services generateStaticParams().
const SERVICES = [
  { label: "Weddings",             href: "/weddings" },
  { label: "Wedding Photography",  href: "/services/wedding-photography" },
  { label: "Event Shoots",         href: "/services/event-videography" },
  { label: "Live Streaming",       href: "/services/live-streaming" },
  { label: "Event Video Editing",  href: "/services/event-video-editing" },
  { label: "DVCs",                 href: "/services/dvcs" },
  { label: "Reels & Short Films",  href: "/services/reels" },
  { label: "Photo Shoots",         href: "/services/photo-shoots" },
  { label: "Social Media Content", href: "/services/social-media-content" },
  { label: "Testimonial Videos",   href: "/services/testimonial-videos" },
  { label: "Ads Shooting",         href: "/services/ads-shooting" },
  { label: "Corporate Films",      href: "/services/corporate-films" },
  { label: "Pricing",              href: "/pricing" },
];

const COMPANY = [
  { label: "About Us",     href: "/about" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Portfolio by Industry", href: "/production-portfolio" },
  { label: "Pricing",      href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog",         href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Locations",    href: "/locations" },
  { label: "Contact",      href: "/contact" },
];

// Buyer-intent guides. Sitewide links so these two pages accumulate internal
// authority fast — they are the entry point for "how to choose" / "how much"
// queries and the assets most likely to be cited by AI search engines.
const GUIDES = [
  { label: "All Production Guides",               href: "/guides" },
  { label: "Dubai Filming Permit Guide",          href: "/guides/dubai-filming-permit" },
  { label: "Dubai Drone Filming Checklist",       href: "/guides/drone-filming-checklist-dubai" },
  { label: "Video Production Brief Template",     href: "/guides/video-production-brief-template" },
  { label: "Corporate Video ROI Calculator",      href: "/guides/corporate-video-roi" },
  { label: "How to Choose a Production Company", href: "/how-to-choose-a-production-company-in-dubai" },
  { label: "UAE Production Cost Report 2026",     href: "/uae-video-production-cost-report-2026" },
];

const INDUSTRIES = [
  { label: "Hospitality",    href: "/industries/hospitality" },
  { label: "Real Estate",    href: "/industries/real-estate" },
  { label: "Fashion",        href: "/industries/fashion" },
  { label: "Food & Beverage",href: "/industries/food-beverage" },
  { label: "Corporate",      href: "/industries/corporate" },
];

const CITIES = [
  { label: "Dubai",          href: "/locations/dubai" },
  { label: "Abu Dhabi",      href: "/locations/abu-dhabi" },
  { label: "Sharjah",        href: "/locations/sharjah" },
  { label: "Ajman",          href: "/locations/ajman" },
  { label: "Ras Al Khaimah", href: "/locations/ras-al-khaimah" },
  { label: "Fujairah",       href: "/locations/fujairah" },
  { label: "Umm Al Quwain",  href: "/locations/umm-al-quwain" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--black)", borderTop: "1px solid var(--border)" }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top, rgba(212,160,23,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Big CTA bar */}
      <div
        className="border-b py-20 text-center relative"
        style={{ borderColor: "var(--border)" }}
      >
        <p className="text-xs tracking-[0.5em] uppercase mb-6 font-medium" style={{ color: "var(--gold)" }}>
          ✦ Ready to Create?
        </p>
        <h2
          className="font-display leading-none mb-8"
          style={{ fontSize: "clamp(3rem,8vw,7rem)", color: "var(--cream)" }}
        >
          START YOUR PROJECT
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="btn-gold group inline-flex items-center gap-3 px-10 py-4 font-display tracking-[0.2em] text-sm transition-all"
            style={{ background: "var(--gold)", color: "var(--black)" }}
          >
            GET A FREE QUOTE
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="https://wa.me/971585882685?text=Hi%20Backyard%20Studio%2C%20I%27m%20interested%20in%20your%20services"
            target="_blank" rel="noreferrer"
            className="btn-gold group inline-flex items-center gap-3 px-10 py-4 font-display tracking-[0.2em] text-sm transition-all"
            style={{ background: "transparent", border: "1px solid var(--gold)", color: "var(--gold)" }}
          >
            WHATSAPP US
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-xl py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-6">
          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-4 mb-7 group">
              <div className="relative w-20 h-20 shrink-0 transition-all duration-300">
                <Image src="/logo-black-256.webp" alt="Backyard Studio Official Logo" fill sizes="80px" className="object-contain" style={{ mixBlendMode: "screen" }} />
              </div>
              <div>
                <p className="font-display tracking-[0.3em] leading-none text-base" style={{ color: "var(--gold)" }}>
                  BACKYARD
                </p>
                <p className="font-display tracking-[0.25em] leading-none text-[11px] mt-1" style={{ color: "var(--silver)" }}>
                  STUDIO OFFICIAL
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "var(--muted)" }}>
              Dubai&apos;s premier creative production studio. Cinematic content across every UAE emirate.
            </p>

            {/* Credentials */}
            <div className="flex flex-col gap-2 mb-6">
              {/* Policy tightened twice. The badge first named the regulator
                  (asserted a licence Backyard does not hold), then softened it (but still named the regulator). Per owner instruction 13 Aug 2026 the
                  aviation regulator is now NOT NAMED ANYWHERE in public copy, schema or metadata.
                  Backyard has the facility to deliver aerial work — state the capability, never
                  the credential. Do NOT reintroduce the regulator's name here or describe the
                  arrangement as partner- or third-party-operated. */}
              {["Aerial Coverage Available", "Pricing Published Openly", "UAE Operations Since 2023", `${PROJECTS_DELIVERED_DISPLAY} Projects Delivered`, "All 7 Emirates Covered"].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full shrink-0" style={{ background: "var(--gold)" }} />
                  <span className="text-xs" style={{ color: "var(--silver)" }}>{badge}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 flex-wrap">
              <a href="https://www.instagram.com/backyardstudioofficial/" target="_blank" rel="noreferrer"
                aria-label="Instagram" className="footer-social w-9 h-9 flex items-center justify-center border">
                <Instagram size={14} />
              </a>
              <a href="https://www.facebook.com/Backyardstudioofficial/" target="_blank" rel="noreferrer"
                aria-label="FB — Facebook" className="footer-social w-9 h-9 flex items-center justify-center border text-[10px] font-bold">
                FB
              </a>
              <a href="https://www.tiktok.com/@backyardstudio_official5" target="_blank" rel="noreferrer"
                aria-label="TT — TikTok" className="footer-social w-9 h-9 flex items-center justify-center border text-[10px] font-bold">
                TT
              </a>
              <a href="https://youtube.com/@BackyardStudioofficialuae" target="_blank" rel="noreferrer"
                aria-label="YouTube" className="footer-social w-9 h-9 flex items-center justify-center border">
                <Youtube size={14} />
              </a>
              <a href="https://www.linkedin.com/in/backyard-studio-508532417/" target="_blank" rel="noreferrer"
                aria-label="LI — LinkedIn" className="footer-social w-9 h-9 flex items-center justify-center border text-[10px] font-bold">
                LI
              </a>
              <a href="https://medium.com/@backyardstudioofficialuae" target="_blank" rel="noreferrer"
                aria-label="Medium" className="footer-social w-9 h-9 flex items-center justify-center border text-[10px] font-bold">
                M
              </a>
              <a href="https://wa.me/971585882685" target="_blank" rel="noreferrer"
                aria-label="WA — WhatsApp" className="footer-social w-9 h-9 flex items-center justify-center border text-[10px] font-bold">
                WA
              </a>
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>SERVICES</h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-xs transition-colors duration-200 hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Industries */}
          <div>
            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>INDUSTRIES</h3>
            <ul className="space-y-2.5 mb-8">
              {INDUSTRIES.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-xs transition-colors duration-200 hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>COMPANY</h3>
            <ul className="space-y-2.5 mb-8">
              {COMPANY.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-xs transition-colors duration-200 hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>GUIDES</h3>
            <ul className="space-y-2.5">
              {GUIDES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="text-xs transition-colors duration-200 hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + UAE Coverage */}
          <div>
            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>CONTACT</h3>
            <div className="space-y-2.5 mb-8">
              <a href="tel:+971585882685" className="block text-xs transition-colors hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                +971 58 588 2685
              </a>
              <a href="mailto:info@backyardstudioofficial.com" className="block text-xs transition-colors hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                info@backyardstudioofficial.com
              </a>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Dubai, United Arab Emirates</p>
              <a
                href="https://maps.google.com/?cid=5027158334939770142"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs transition-colors hover:text-[var(--gold)]"
                style={{ color: "var(--muted)" }}
              >
                View Google Business Profile ↗
              </a>
            </div>

            <h3 className="font-display text-sm tracking-[0.25em] mb-5" style={{ color: "var(--cream)" }}>UAE COVERAGE</h3>
            <ul className="space-y-2.5 mb-6">
              {CITIES.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-xs transition-colors duration-200 hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Response guarantee */}
            <div className="p-4 border" style={{ borderColor: "var(--border)" }}>
              <div className="w-1.5 h-1.5 rounded-full mb-2" style={{ background: "var(--gold)" }} />
              <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--gold)" }}>Response Time</p>
              <p className="font-display text-xl" style={{ color: "var(--cream)" }}>2 HOURS</p>
              <p className="text-[10px] mt-1" style={{ color: "var(--muted)" }}>Guaranteed reply on all briefs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-xl py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            © {new Date().getFullYear()} Backyard Studio Official. All Rights Reserved. Dubai, UAE.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms", href: "/terms" },
              { label: "Sitemap", href: "/sitemap" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-xs transition-colors hover:text-[var(--gold)]" style={{ color: "var(--muted)" }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
