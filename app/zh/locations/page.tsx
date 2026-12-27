import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "阿联酋七国拍摄服务",
  description: "覆盖阿联酋全部7个酋长国的视频和摄影服务。迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万。无出行费用。2小时免费报价。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh/locations",
    languages: {
      "en": "https://www.backyardstudioofficial.com/locations",
      "ar": "https://www.backyardstudioofficial.com/ar/locations",
      "ru": "https://www.backyardstudioofficial.com/ru/locations",
      "zh": "https://www.backyardstudioofficial.com/zh/locations",
      "x-default": "https://www.backyardstudioofficial.com/locations",
    },
  },
  openGraph: {
    title: "阿联酋全境视频制作 | Backyard Studio Official",
    description: "迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万专业视频摄影服务。无出行费用。2小时免费报价。",
    url: "https://www.backyardstudioofficial.com/zh/locations",
    locale: "zh_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "阿联酋视频制作 — Backyard Studio Official" }],
  },
};

const LOCATIONS_FAQS = [
  { q: "Backyard Studio 覆盖阿联酋全部7个酋长国吗？", a: "是的。Backyard Studio Official 在阿联酋全部7个酋长国提供专业视频和摄影服务：迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万。我们可在24至48小时内将摄制团队部署至任何酋长国。" },
  { q: "迪拜以外的拍摄需要额外收取出行费用吗？", a: "不需要。Backyard Studio Official 在阿联酋境内拍摄不收取出行费用。无论拍摄地点在迪拜、阿布扎比还是哈伊马角，交通费用均已包含在制作报价中。" },
 { q: "在阿联酋全境提供哪些类型的制作服务？", a: "我们在所有酋长国提供完整的制作服务：活动摄像、婚礼摄影、DVC数字视频广告、Instagram Reels和TikTok内容、企业影片、无人机航拍、客户证言视频和广告拍摄。" },
];

const EMIRATES = [
  { name: "迪拜",    slug: "dubai",          image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80", areas: 25, desc: "Downtown市中心、Marina、JBR、DIFC、棕榈岛、商业湾、JLT等。" },
  { name: "阿布扎比", slug: "abu-dhabi",      image: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=800&q=80", areas: 10, desc: "亚斯岛、萨迪亚特岛、海滨大道、里姆岛、ADGM等。" },
  { name: "艾因",    slug: "al-ain",         image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80", areas: 12, desc: "艾因绿洲、贾希利城堡、希利、杰贝哈菲特山等。" },
  { name: "沙迦",    slug: "sharjah",         image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80", areas: 5,  desc: "Al Majaz、Al Qasba、沙迦滨水区、Al Khan。" },
  { name: "阿治曼",  slug: "ajman",           image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28f8e?w=800&q=80", areas: 4,  desc: "阿治曼海滨大道、Al Jurf、Al Rashidiya。" },
  { name: "哈伊马角", slug: "ras-al-khaimah", image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=800&q=80", areas: 4,  desc: "哈伊马角市区、Al Hamra村、杰贝尔贾伊斯山。" },
  { name: "富查伊拉", slug: "fujairah",       image: "https://images.unsplash.com/photo-1590004987778-bece5c9adab6?w=800&q=80", areas: 3,  desc: "富查伊拉市区、迪巴、霍尔法坎海岸线。" },
  { name: "乌姆盖万", slug: "umm-al-quwain",  image: "https://images.unsplash.com/photo-1597773150796-e5c14ebecbf5?w=800&q=80", areas: 2,  desc: "乌姆盖万市区、梦幻乐园水上公园区域。" },
];

export default function ZhLocationsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": LOCATIONS_FAQS.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <div style={{ fontFamily: "'Noto Sans SC', sans-serif", paddingTop: "6rem" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <div style={{ background: "#111", padding: "4rem 2rem", textAlign: "center" as const, borderBottom: "1px solid #2a2a2a" }}>
        <p style={{ color: "rgba(212,175,55,0.8)", fontSize: "0.7rem", letterSpacing: "0.3em", marginBottom: "0.75rem", textTransform: "uppercase" as const }}>全国覆盖</p>
        <h1 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "clamp(2.5rem,8vw,5rem)", fontWeight: 900, color: "var(--cream)", marginBottom: "1rem" }}>阿联酋全境服务</h1>
        <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.68)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.8, fontSize: "0.9rem" }}>
          覆盖阿联酋全部7个酋长国——每座城市、每个社区、每一种创意愿景。
        </p>
      </div>

      {/* Grid */}
      <section style={{ padding: "4rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }}>
          {EMIRATES.map((e) => (
            <a key={e.slug} href={`/locations/${e.slug}`} style={{ display: "block", border: "1px solid #2a2a2a", borderRadius: "2px", overflow: "hidden", background: "#1a1a1a", textDecoration: "none" }}>
              <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                <img src={e.image} alt={`${e.name}视频制作`} style={{ width: "100%", height: "100%", objectFit: "cover" as const, display: "block" }} loading="lazy" />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
                <div style={{ position: "absolute", bottom: "0.75rem", left: "0.75rem" }}>
                  <span style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "0.65rem", fontWeight: 700, color: "var(--gold)", background: "rgba(0,0,0,0.7)", padding: "0.2rem 0.5rem", borderRadius: "2px" }}>{e.areas}+ 区域</span>
                </div>
              </div>
              <div style={{ padding: "1rem" }}>
                <h2 style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "var(--cream)", fontWeight: 700, marginBottom: "0.4rem", fontSize: "0.95rem" }}>{e.name}</h2>
                <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.62)", fontSize: "0.75rem", lineHeight: 1.6, margin: 0 }}>{e.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Per-emirate substance in Chinese. Added 9 Oct 2026: this page measured
          ~149 words of total text including nav and footer. The facts here are
          the Chinese counterpart of lib/emirateFacts.ts — permit authorities
          named ONLY where confirmed (Dubai, Abu Dhabi, RAK); Sharjah, Ajman,
          Fujairah and UAQ deliberately unnamed because sources conflict. Do not
          fill those in from a blog post. */}
      <section style={{ padding: "4rem 2rem", borderTop: "1px solid #2a2a2a", background: "#111" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", fontFamily: "'Noto Sans SC', sans-serif" }}>
          <h2 style={{ fontSize: "clamp(1.4rem,3.5vw,2rem)", fontWeight: 800, color: "var(--cream)", marginBottom: "2rem" }}>
            七个酋长国，拍摄条件各不相同
          </h2>
          <div style={{ color: "rgba(245,240,225,0.72)", lineHeight: 2, fontSize: "0.95rem", display: "flex", flexDirection: "column" as const, gap: "1.4rem" }}>
            <p>
              <strong style={{ color: "var(--gold)" }}>迪拜</strong>——
              审批流程最规范。商业拍摄由迪拜电影与游戏委员会（DFGC，前身为迪拜影视委员会）统一受理，依据2024年第67号法令为唯一主管机构，申请须通过在阿联酋持牌的制作公司提交。优点是档期可控。实际拍摄中最大的变量不是距离而是交通：同一段路早上25分钟，傍晚要一小时以上，所以当天的拍摄点按地理位置排序，而不是按分镜顺序。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>阿布扎比</strong>——
              由阿布扎比影视委员会（ADFC）受理，申请方需持有媒体自贸区执照，这一点经常被只持迪拜执照的团队忽略。地形比迪拜开阔，海滨大道和跨岛通道的视线很长，适合大景别。这里距离是真实成本：亚斯岛、萨迪亚特岛到市区和沙漠都是实打实的车程，多场景当天需要按行车时间排期。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>哈伊马角</strong>——
              北部酋长国中审批最清晰的一个，由哈伊马角旅游发展局（TDA）主管。全阿联酋唯一有真正山地景观的地方，红岩、高差、光线更通透，山上气温也明显更低。但从迪拜过去路程长，山区进场还要再加时间，所以这里按整天起排，半天预约通常不划算。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>沙迦、阿治曼、富查伊拉、乌姆盖万</strong>——
              这四个酋长国的拍摄许可我们按项目向当地主管部门逐一确认，不在此处列出具体机构名称：第三方代办机构的公开说法互相矛盾，我们没有查证到官方来源，与其写错不如写清楚流程。北部酋长国的审批周期普遍比迪拜长，这是排期时要预留的时间，不是障碍。沙迦另有自己的着装与内容规范，会影响服装、场面调度和团队构成，属于前期需要确认的事项。富查伊拉是阿联酋唯一位于阿曼湾一侧的酋长国，也是全国唯一太阳从海面升起的地方。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "4rem 2rem", borderTop: "1px solid #2a2a2a", background: "var(--ink)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "clamp(1.5rem,4vw,2.5rem)", fontWeight: 900, color: "var(--cream)", textAlign: "center" as const, marginBottom: "2.5rem" }}>服务覆盖常见问题</h2>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
            {LOCATIONS_FAQS.map((faq) => (
              <div key={faq.q} style={{ borderBottom: "1px solid #2a2a2a", paddingBottom: "1.25rem" }}>
                <h3 style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "var(--cream)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.5rem" }}>{faq.q}</h3>
                <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.68)", fontSize: "0.85rem", lineHeight: 1.8, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" as const, marginTop: "2.5rem" }}>
            <a href="/zh/contact" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.9rem 2.5rem", fontFamily: "'Noto Sans SC', sans-serif", fontWeight: 700, borderRadius: "2px", textDecoration: "none", fontSize: "0.9rem" }}>获取全阿联酋报价 →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
