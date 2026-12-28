import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "迪拜企业活动摄影指南2026",
  description:
    "迪拜专业活动摄影2,500 迪拉姆起——企业年会、展会、产品发布、颁奖典礼。DWTC、Madinat、Atlantis常驻拍摄团队，当天交付精选集锦。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh/blog/huodong-paizhao-dubai-2026",
    languages: {
      zh: "https://www.backyardstudioofficial.com/zh/blog/huodong-paizhao-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/conference-photographer-dubai-2026",
    },
  },
  openGraph: {
    locale: "zh_CN",
    title: "迪拜活动摄影2026 | Backyard Studio",
    description: "企业年会、展会、发布会——迪拜活动摄影2,500 迪拉姆起，当天交付。",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function EventsZhPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/showreel.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/zh/blog/huodong-paizhao-dubai-2026" },
    headline: "迪拜活动摄影2026：企业年会、展会与发布会拍摄",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Lead Photographer — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-06",
    dateModified: "2026-06-06",
    inLanguage: "zh",
    url: "https://www.backyardstudioofficial.com/zh/blog/huodong-paizhao-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"首页\",\"item\":\"https://www.backyardstudioofficial.com/zh\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"博客\",\"item\":\"https://www.backyardstudioofficial.com/zh/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"迪拜企业活动摄影指南2026\",\"item\":\"https://www.backyardstudioofficial.com/zh/blog/huodong-paizhao-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "'Noto Sans SC', 'Inter', sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.9" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/zh" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>首页</a> / <a href="/zh/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>博客</a> / <span>活动摄影</span>
        </nav>
        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>活动摄影</span>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 800, color: "#fff", lineHeight: 1.35, marginBottom: "1rem" }}>
          迪拜活动摄影2026<br /><span style={{ color: "var(--gold)" }}>展会 · 年会 · 发布会 · 颁奖典礼</span>
        </h1>
        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Fahad Iqbal Butt</span><span>2026年6月</span><span>6分钟阅读</span>
        </div>
        <PostHero src="/images/work/showreel.webp" alt="迪拜活动摄影2026 展会 · 年会 · 发布会 · 颁奖典礼" />
        <p style={{ fontSize: "1.05rem", marginBottom: "1.5rem" }}>每一场企业活动都是一笔投资。场地租赁、餐饮、布置、嘉宾——这一切的价值，最终体现在活动结束后能否留下有力的视觉记录。发布到领英的精选图、发给媒体的新闻稿配图、存入企业档案的历史影像——这些都从专业摄影师的镜头开始。</p>
        <p style={{ marginBottom: "2.5rem" }}>Backyard Studio的摄影团队长期服务迪拜企业活动市场，熟悉DWTC、Madinat Jumeirah、Atlantis等主要场馆的拍摄条件与工作流程。我们提供当天精选集锦交付，让您的内容在活动热度最高峰时即刻上线。</p>

        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>我们服务的活动类型</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.75rem", marginBottom: "2.5rem" }}>
          {["企业年会 / 颁奖典礼", "行业展会 / 博览会", "产品发布会", "投资者大会 / 论坛", "开业典礼 / 剪彩仪式", "企业晚宴 / Gala"].map((type) => (
            <div key={type} style={{ padding: "0.75rem 1rem", background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.1)", borderRadius: "2px", color: "rgba(245,240,225,0.75)", fontSize: "0.875rem", textAlign: "center" }}>
              {type}
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.2rem", marginTop: "3rem" }}>2026年活动摄影收费参考</h2>
        <PostPrices locale="zh" slug="huodong-paizhao-dubai-2026" />


        <PostExtras locale="zh" slug="huodong-paizhao-dubai-2026" kept={[{"q": "多久交付照片？", "a": "当天精选集锦4-6小时内交付。完整图库3-5个工作日。"}, {"q": "在GITEX等大型展会拍摄有经验吗？", "a": "是的，我们在DWTC的GITEX、Arab Health等大型行业展会积累了丰富经验。"}]} />

        <div style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(10,10,10,0.5) 100%)", border: "1px solid rgba(212,175,55,0.25)", borderRadius: "4px", padding: "2.5rem", textAlign: "center" }}>
          <h3 style={{ color: "var(--gold)", fontWeight: 800, fontSize: "1.3rem", marginBottom: "0.75rem" }}>有即将举办的活动？</h3>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1.5rem" }}>提前预约——迪拜旺季档期通常提前2-4周满档。</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://wa.me/971585882685" style={{ background: "var(--gold)", color: "#000", padding: "0.8rem 2rem", borderRadius: "2px", textDecoration: "none", fontWeight: 700 }}>WhatsApp咨询</a>
            <a href="/zh/pricing" style={{ border: "1px solid var(--gold)", color: "var(--gold)", padding: "0.8rem 2rem", borderRadius: "2px", textDecoration: "none", fontWeight: 600 }}>查看价格</a>
          </div>
        </div>
      </article>
    </>
  );
}
