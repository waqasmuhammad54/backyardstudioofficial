import type { Metadata } from "next";
import AnswerSummary from "@/components/shared/AnswerSummary";
import { alternatesFor } from "@/lib/hreflang";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { CATEGORY_SLUGS, CATEGORY_META, postDate, postExcerpt } from "@/lib/blogPosts";
import { getAllBlogPosts } from "@/lib/blogInventory";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: { absolute: "Production Blog Dubai | Video & Photography Guides" },
  description:
    "Expert production guides for UAE brands — DVC costs, wedding photography, drone regulations, filming locations, Instagram Reels strategy and more.",
  keywords: [
    "video production blog Dubai",
    "production company blog UAE",
    "wedding photography tips Dubai",
    "DVC cost UAE guide",
    "social media content Dubai",
    "filming locations Dubai",
    "drone videography UAE rules",
    "Instagram Reels strategy UAE brands",
  ],
  alternates: alternatesFor("/blog"),
  openGraph: {
    title: "Production Blog Dubai — Video & Photography Guides UAE 2026",
    description: "Expert production guides from a Dubai studio — DVC costs, wedding tips, drone regulations, filming locations & social media strategy.",
    type: "website",
    url: "https://www.backyardstudioofficial.com/blog",
    siteName: "Backyard Studio Official",
    locale: "en_AE",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Backyard Studio Blog — Dubai Production Tips" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Production Blog Dubai | Backyard Studio Official",
    description: "Expert guides on DVC costs, weddings, drone rules & social media content from a Dubai production studio.",
    images: ["/og-image.jpg"],
  },
};

const HUB_CATEGORIES = CATEGORY_SLUGS.map((slug) => ({
  slug,
  label: CATEGORY_META[slug].label,
}));

export default function BlogPage() {
  // Retired slugs now 301 elsewhere — linking to them from the index would send both
  // users and crawlers through a redirect and dilute the consolidation.
  const allPosts = getAllBlogPosts().sort((a, b) => {
    // `date` is optional (16 posts carry only dateISO), so coalesce to "" —
    // Date.parse("") is NaN, which the guard below already handles by sorting
    // the post last rather than throwing or landing it at epoch 0.
    const aTime = Date.parse(a.dateISO || a.date || "");
    const bTime = Date.parse(b.dateISO || b.date || "");
    return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
  });
  const featured = allPosts[0];
  // Pictures for the latest posts only. The page used to load all 206 of them.
  const rest = allPosts.slice(1, 25);
  const older = allPosts.slice(25);

  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: "Home", url: "https://www.backyardstudioofficial.com" },
        { name: "Blog", url: "https://www.backyardstudioofficial.com/blog" },
      ])) }} />
      <div className="bg-[#111111] py-16 text-center border-b border-[#2a2a2a]">
        <p className="text-[#e8c547] text-xs tracking-[0.4em] uppercase font-semibold mb-3">STUDIO JOURNAL</p>
        <h1 className="font-display text-6xl md:text-7xl text-white">BLOG</h1>
        <p className="text-[#a0a0a0] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
          Expert insights on video production costs, UAE filming locations, wedding photography, social media strategy
          and brand storytelling from a working Dubai production studio.
        </p>
      </div>

      <div className="container-xl pt-10">
        <AnswerSummary
          answer="The Backyard Studio journal publishes practical guidance on UAE production costs, filming locations, photography, video and content planning."
          takeaways={["Use category pages to narrow the journal by production topic.", "Buyer guides link to relevant service, pricing and planning pages.", "Regulatory guidance distinguishes official sources from studio recommendations.", "Articles are written for UAE clients planning real production briefs."]}
        />
      </div>

      <section className="section-pad bg-[#0a0a0a]">
        <div className="container-xl">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid md:grid-cols-2 gap-8 mb-14 pb-14 border-b border-[#2a2a2a]"
          >
            <div className="aspect-video relative overflow-hidden rounded-sm">
              <Image
                src={featured.image} alt={featured.title} fill priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-[#e8c547] text-[#0a0a0a] text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">
                  {featured.category}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-sm">
                <span className="text-white text-[10px] font-semibold">FEATURED</span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 text-[#9a9a9a] text-xs mb-4">
                <span>{featured.date}</span>
                <span>&#183;</span>
                <Clock size={11} />
                <span>{featured.readTime} read</span>
              </div>
              <h2 className="text-white font-bold text-2xl leading-snug mb-3 group-hover:text-[#e8c547] transition-colors">
                {featured.title}
              </h2>
              <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">{postExcerpt(featured)}</p>
              <span className="inline-flex items-center gap-1 text-[#e8c547] text-sm font-semibold">
                Read Article <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          <div className="flex flex-wrap gap-2 mb-10">
            <Link href="/blog"
              className="px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-sm border border-[#e8c547] text-[#e8c547] transition-all">
              All
            </Link>
            {HUB_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/blog/category/${c.slug}`}
                className="px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-sm border border-[#2a2a2a] text-[#a0a0a0] hover:border-[#e8c547] hover:text-[#e8c547] transition-all">
                {c.label}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link prefetch={false} key={post.slug} href={`/blog/${post.slug}`}
                className="group block border border-[#2a2a2a] rounded-sm overflow-hidden bg-[#1a1a1a] card-glow">
                <div className="aspect-video relative overflow-hidden">
                  <Image src={post.image} alt={post.title} fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#e8c547] text-[#0a0a0a] text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#9a9a9a] text-xs mb-3">
                    <span>{postDate(post)}</span><span>&#183;</span><Clock size={10} /><span>{post.readTime}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-2 group-hover:text-[#e8c547] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[#9a9a9a] text-xs leading-relaxed line-clamp-2">{postExcerpt(post)}</p>
                </div>
              </Link>
            ))}
          </div>

          <h2 className="font-display text-3xl text-white mt-16 mb-6">All other articles</h2>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {older.map((post) => (
              <li key={post.slug}>
                <Link prefetch={false} href={`/blog/${post.slug}`} className="block border-b border-[#2a2a2a] py-3 text-base leading-snug text-[#d6d6d6] hover:text-[#e8c547] transition-colors">{post.title}</Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-sm text-center">
            <p className="text-[#e8c547] text-xs tracking-[0.4em] uppercase font-semibold mb-3">READY TO PRODUCE?</p>
            <h2 className="font-display text-3xl md:text-4xl text-white mb-3">Start Your Project Today</h2>
            <p className="text-[#a0a0a0] text-sm mb-6 max-w-md mx-auto">
              Get a custom production plan delivered within 2 hours.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact" className="btn-gold">Get a Free Quote</Link>
              <a href="https://wa.me/971585882685" target="_blank" rel="noreferrer" className="btn-outline">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
