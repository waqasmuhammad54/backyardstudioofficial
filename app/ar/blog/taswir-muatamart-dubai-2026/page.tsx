import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "تصوير المؤتمرات والفعاليات في دبي",
  description:
    "تصوير المؤتمرات والفعاليات في دبي من 2,500 درهم. تغطية DWTC وMadinat وAtlantis. هايلايت سوشيال في نفس اليوم. معارض، إطلاق منتجات، حفلات شركات.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ar/blog/taswir-muatamart-dubai-2026",
    languages: {
      en: "https://www.backyardstudioofficial.com/blog/conference-photographer-dubai-2026",
      ar: "https://www.backyardstudioofficial.com/ar/blog/taswir-muatamart-dubai-2026",
    },
  },
  openGraph: {
    locale: "ar_AE",
    title: "تصوير المؤتمرات في دبي 2026 | باكيارد ستوديو",
    description: "تصوير احترافي للمؤتمرات والفعاليات التجارية في دبي — DWTC، Madinat، Atlantis. أسعار تبدأ من 2,500 درهم.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ConferencePhotographyArPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/showreel.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ar/blog/taswir-muatamart-dubai-2026" },
    headline: "تصوير المؤتمرات والفعاليات في دبي 2026 — الدليل الكامل للشركات",
    author: {
      "@type": "Person",
      name: "Fahad Iqbal Butt",
      jobTitle: "المدير الإبداعي — باكيارد ستوديو أوفيشيال",
    },
    publisher: {
      "@type": "Organization",
      name: "باكيارد ستوديو أوفيشيال",
      url: "https://www.backyardstudioofficial.com",
    },
    datePublished: "2026-05-15",
    dateModified: "2026-06-01",
    inLanguage: "ar",
    url: "https://www.backyardstudioofficial.com/ar/blog/taswir-muatamart-dubai-2026",
    description: "دليل شامل لتصوير المؤتمرات والفعاليات في دبي — الأسعار، المواقع، وخدمات الهايلايت السريع من باكيارد ستوديو.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://www.backyardstudioofficial.com/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المدوّنة\",\"item\":\"https://www.backyardstudioofficial.com/ar/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"تصوير المؤتمرات والفعاليات في دبي\",\"item\":\"https://www.backyardstudioofficial.com/ar/blog/taswir-muatamart-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article dir="rtl" lang="ar" style={{ fontFamily: "Cairo, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.9" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ar" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>الرئيسية</a>{" / "}
          <a href="/ar/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>المدوّنة</a>{" / "}
          <span>تصوير المؤتمرات في دبي</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          تصوير المؤتمرات والفعاليات
        </span>

        <h1 style={{ fontFamily: "Cairo, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.3, marginBottom: "1rem" }}>
          تصوير المؤتمرات والفعاليات في دبي 2026
          <br />
          <span style={{ color: "var(--gold)" }}>هايلايت سريع، جودة احترافية، حضور كامل</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>بقلم: فهد إقبال بت</span>
          <span>15 مايو 2026</span>
          <span>8 دقائق للقراءة</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/showreel.webp" alt="تصوير المؤتمرات والفعاليات في دبي 2026 هايلايت سريع، جودة احترافية، حضور كامل" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          دبي من أكثر مدن العالم استضافةً للمؤتمرات والفعاليات التجارية — من قمم GITEX العالمية إلى حفلات
          الشركات الخاصة في القصور الفندقية. كل فعالية تمثل فرصة لبناء صورة الشركة وتوثيق إنجازاتها
          وخلق محتوى يُستخدم لأشهر بعد انتهاء الحدث.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          في باكيارد ستوديو، نفهم أن تصوير المؤتمرات يختلف تماماً عن أنواع التصوير الأخرى. المتحدث على
          المنصة، التفاعل بين الحضور، لحظة تسليم الجائزة، صافحة العقد بين المسؤولين — كل هذه لحظات
          لا تُعاد وتحتاج عيناً يقظة وكاميرا في المكان الصحيح.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          ما أنواع الفعاليات التي نُغطيها؟
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
          {[
            { type: "المؤتمرات والقمم", detail: "تصوير متعدد الكاميرات للمتحدثين والحضور، صور الكواليس، بورتريه احترافي" },
            { type: "حفلات الغالا والجوائز", detail: "تصوير ليلي في قاعات فندقية، لحظات تسليم الجوائز، البورتريه الرسمي" },
            { type: "إطلاق المنتجات والعلامات التجارية", detail: "تصوير وفيديو مع هايلايت 60-90 ثانية للسوشيال جاهز في اليوم ذاته" },
            { type: "المعارض والمؤتمرات التجارية", detail: "تصوير الأجنحة والزيارات والاجتماعات، صور ترويجية للشركة" },
            { type: "حفلات الشركات والتيم بيلدينج", detail: "توثيق الأنشطة الترفيهية والفعاليات الداخلية للموظفين" },
          ].map(({ type, detail }) => (
            <div key={type} style={{ display: "flex", gap: "1.5rem", padding: "1rem 1.25rem", background: "rgba(212,175,55,0.05)", borderRight: "3px solid var(--gold)", borderRadius: "2px" }}>
              <div>
                <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.25rem" }}>{type}</div>
                <div style={{ color: "rgba(245,240,225,0.65)", fontSize: "0.875rem" }}>{detail}</div>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          خبرتنا في مواقع دبي الكبرى
        </h2>
        <p style={{ marginBottom: "1.2rem" }}>
          سيد مظهر زيدي يشرح: "حين نتعامل مع DWTC أو مدينة جميرا أو أتلانتيس، لا نحتاج جولة استكشافية
          طويلة. نعرف أين تقع مخارج الطوارئ التي تصنع خلفية مميزة، ونعرف الزاوية التي تُظهر قاعة المؤتمر
          بامتلائها وليس بفراغها، ونعرف كيف نتعامل مع الإضاءة الخاضعة لشركات الإضاءة المسرحية المختلفة."
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          هذه المعرفة المسبقة تترجم إلى وقت أقل في الإعداد وصور أفضل في الخرج. لعملائنا المتكررين،
          نوفر ملفاً تقنياً لكل موقع يُحدَّث بعد كل فعالية.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.2rem", marginTop: "3rem" }}>
          أسعار تصوير المؤتمرات في دبي 2026
        </h2>
        <PostPrices locale="ar" slug="taswir-muatamart-dubai-2026" />


        <PostExtras locale="ar" slug="taswir-muatamart-dubai-2026" kept={[{"q": "هل توفرون هايلايت سوشيال بنفس اليوم؟", "a": "نعم، نقدم مقطع هايلايت جاهز للنشر خلال ساعات من انتهاء الفعالية كجزء من الحزمة المتكاملة."}, {"q": "هل تصوّرون في DWTC وأتلانتيس ومدينة جميرا؟", "a": "نعم، هذه من مواقعنا الأكثر تكراراً ونعرف تفاصيلها التقنية جيداً."}, {"q": "كم من الوقت مسبقاً يجب الحجز؟", "a": "نوصي بالحجز قبل أسبوعين لمؤتمرات العملاء الجدد. للعملاء المتكررين نقبل حجوزات يومين مسبقاً."}]} />

        <div style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(10,10,10,0.5) 100%)", border: "1px solid rgba(212,175,55,0.25)", borderRadius: "4px", padding: "2.5rem", textAlign: "center", marginTop: "3rem" }}>
          <h3 style={{ color: "var(--gold)", fontWeight: 800, fontSize: "1.3rem", marginBottom: "0.75rem" }}>احجز فريق التصوير لفعاليتك</h3>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1.5rem" }}>أرسل تفاصيل الفعالية ونُرسل عرضاً خلال ساعتين.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://wa.me/971585882685" style={{ background: "var(--gold)", color: "#000", padding: "0.8rem 2rem", borderRadius: "2px", textDecoration: "none", fontWeight: 700, fontFamily: "Cairo, sans-serif" }}>تواصل عبر واتساب</a>
            <a href="/ar/pricing" style={{ border: "1px solid var(--gold)", color: "var(--gold)", padding: "0.8rem 2rem", borderRadius: "2px", textDecoration: "none", fontWeight: 600, fontFamily: "Cairo, sans-serif" }}>عرض الأسعار</a>
          </div>
        </div>
      </article>
    </>
  );
}
