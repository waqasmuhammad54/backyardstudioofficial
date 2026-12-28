import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import NextLinks from "@/components/shared/NextLinks";
import { LocalizedWork } from "@/components/home/LocalizedBlocks";
import { alternatesFor } from "@/lib/hreflang";
import { workSchema } from "@/lib/work";

const portfolioSchema = workSchema({
  name: "Backyard Studio Official — معرض الأعمال",
  description: "معرض أعمال باكيارد ستوديو — فيديو الشركات، تصوير حفلات الزفاف، العقارات ومحتوى السوشيال ميديا في دبي والإمارات. أكثر من 2,400 مشروع.",
  url: "https://www.backyardstudioofficial.com/ar/portfolio",
  inLanguage: "ar",
});

export const metadata: Metadata = {
  title: "معرض الأعمال | إنتاج فيديو وتصوير في دبي",
  description: "معرض أعمال باكيارد ستوديو — فيديو الشركات، تصوير الأعراس، العقارات، الفنادق والمحتوى الرقمي في دبي والإمارات.",
  alternates: alternatesFor("/portfolio", "ar"),
};

export default function ArPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />

      <section style={{ background: "#111", padding: "5rem 2rem 3rem", textAlign: "center" }}>
        <div style={{ fontFamily: "Cairo, sans-serif", color: "rgba(212,175,55,0.7)", fontSize: "0.85rem", marginBottom: "1rem", letterSpacing: "0.1em" }}>معرض الأعمال</div>
        <h1 style={{ fontFamily: "Cairo, sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "var(--cream)", marginBottom: "1rem" }}>أعمالنا</h1>
        <p style={{ fontFamily: "Cairo, sans-serif", color: "rgba(245,240,225,0.6)", maxWidth: "550px", margin: "0 auto", lineHeight: 1.8 }}>
          من الأفلام المؤسسية إلى تصوير حفلات الزفاف — أكثر من 2,400 مشروع منجز في جميع أنحاء الإمارات.
        </p>
      </section>

      <LocalizedWork locale="ar" heading={false} />
      <LocalizedDepth locale="ar" page="portfolio" />

      <section style={{ padding: "0 2rem 4rem", background: "#111" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: "6px", padding: "2.5rem", textAlign: "center" }}>
            <h2 style={{ fontFamily: "Cairo, sans-serif", color: "var(--cream)", fontWeight: 700, fontSize: "1.4rem", marginBottom: "1rem" }}>هل أنت مستعد لمناقشة مشروعك؟</h2>
            <p style={{ fontFamily: "Cairo, sans-serif", color: "rgba(245,240,225,0.6)", marginBottom: "1.5rem", lineHeight: 1.8 }}>تقييم مجاني للمشروع خلال ساعتين. تواصل معنا الآن.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/ar/contact" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.85rem 2rem", fontFamily: "Cairo, sans-serif", fontWeight: 700, borderRadius: "2px", textDecoration: "none" }}>تواصل معنا</a>
              <a href="/portfolio" style={{ display: "inline-block", border: "1px solid var(--gold)", color: "var(--gold)", padding: "0.85rem 2rem", fontFamily: "Cairo, sans-serif", fontWeight: 700, borderRadius: "2px", textDecoration: "none" }}>معرض الأعمال الكامل</a>
            </div>
          </div>
        </div>
      </section>
      <NextLinks heading="صفحات قد تهمك" links={[{"label": "من نحن", "href": "/ar/about"}, {"label": "الأسعار والباقات", "href": "/ar/pricing"}, {"label": "آراء العملاء", "href": "/ar/testimonials"}, {"label": "التغطية في الإمارات", "href": "/ar/locations"}, {"label": "جميع الخدمات", "href": "/ar/services"}, {"label": "المدونة", "href": "/ar/blog"}, {"label": "اطلب عرض سعر", "href": "/ar/contact"}]} />
    </>
  );
}
