import type { Metadata } from "next";
import NextLinks from "@/components/shared/NextLinks";
import { LocalizedServiceIndex } from "@/components/shared/LocalizedSections";

export const metadata: Metadata = {
  title: "摄影摄像服务 | 迪拜专业制作 2026",
  description: "迪拜摄影与视频制作全部服务及价格：短视频和活动 2,500 迪拉姆起，企业宣传片 5,000 起，产品图每张 150 起，广告片 15,000 起。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh/services",
    languages: {
      "en": "https://www.backyardstudioofficial.com/services",
      "ar": "https://www.backyardstudioofficial.com/ar/services",
      "ru": "https://www.backyardstudioofficial.com/ru/services",
      "zh": "https://www.backyardstudioofficial.com/zh/services",
      "x-default": "https://www.backyardstudioofficial.com/services",
    },
  },
  openGraph: {
    title: "摄影摄像服务 — 迪拜及阿联酋 | Backyard Studio Official",
    description: "企业视频、婚礼、活动、无人机航拍、社交媒体内容。透明定价，2小时免费报价。",
    url: "https://www.backyardstudioofficial.com/zh/services",
    siteName: "Backyard Studio Official",
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Backyard Studio Official 服务 — 迪拜" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "摄影摄像服务 — 迪拜 | Backyard Studio Official",
    description: "企业视频·婚礼·无人机·社交媒体内容。2小时免费报价。",
    images: ["/og-image.jpg"],
  },
};

const SERVICES = [
  {
    icon: "🎬",
    title: "企业视频制作",
    desc: "我们为品牌制作企业形象片、数字广告（DVC）、投资人影片及纪录片。专业视频不只是内容——它是您品牌形象的战略投资。",
    price: "5,000 迪拉姆起，广告片 15,000 起",
  },
  {
    icon: "💍",
    title: "婚礼摄影摄像",
    desc: "以电影级美学记录您婚礼最珍贵的瞬间——涵盖阿拉伯式、印度式及国际婚礼。迪拜及全阿联酋服务。",
    price: "起价 AED 7,500",
  },
  {
    icon: "🎪",
    title: "活动及发布会拍摄",
    desc: "企业年会、产品发布、峰会、展览、音乐节全程记录。多机位拍摄，同步直播，快速剪辑交付。",
    price: "起价 AED 2,500",
  },
  {
    icon: "✈️",
    title: "无人机航拍",
    desc: "航拍可作为制作的一部分提供，依据我们持有的民航局执照执行，拍摄地点许可提前安排。建筑、景观、活动全方位空中视角，影视级画质。",
    price: "随制作项目报价",
  },
  {
    icon: "📱",
    title: "社交媒体内容",
    desc: "为Instagram、TikTok、YouTube定制内容策略与拍摄制作。短视频、Reels、品牌故事，帮助您的账号快速增长。",
    price: "起价 AED 2,500",
  },
  {
    icon: "📦",
    title: "产品及电商摄影",
    desc: "高端产品棚拍、电商主图、生活方式场景拍摄。亚马逊、Noon、官网及品牌营销全套图片方案。",
    price: "每张 150 迪拉姆起",
  },
  {
    icon: "👗",
    title: "时尚与广告摄影",
    desc: "时装大片、编辑类摄影、品牌广告视觉内容创作。适合设计师、服装店和电商品牌。",
    price: "1,950 迪拉姆起",
  },
  {
    icon: "🏨",
    title: "酒店及房地产视觉",
    desc: "酒店宣传片、房地产项目摄影与视频制作。建筑外观、室内空间、配套设施全景展示，提升项目销售吸引力。",
    price: "房地产 AED 800 起 / 酒店 AED 8,000 起",
  },
];

const SERVICES_FAQS_ZH = [
  { q: "迪拜视频制作的价格是多少？", a: "迪拜社交媒体内容起价AED 2,500，活动拍摄起价AED 2,500，婚礼摄影摄像起价AED 7,500，企业宣传片起价AED 5,000，数字广告（DVC）起价AED 15,000。所有项目提供2小时内免费报价。" },
  { q: "你们的无人机航拍是否获得飞行许可？", a: "是的，航拍可作为制作的一部分提供，依据我们持有的民航局商业飞行执照执行，并在拍摄前为具体地点申请所需许可。" },
  { q: "你们是否覆盖迪拜以外的地区？", a: "我们服务阿联酋全境七个酋长国：迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富吉拉和乌姆盖万，48小时内可上门服务。" },
  { q: "是否可以用中文沟通？", a: "可以，我们提供全程中文服务，熟悉迪拜华人社区及中资企业的需求。" },
];

export default function ZhServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "首页", "item": "https://www.backyardstudioofficial.com/zh" },
          { "@type": "ListItem", "position": 2, "name": "服务", "item": "https://www.backyardstudioofficial.com/zh/services" },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": SERVICES_FAQS_ZH.map((f) => ({
          "@type": "Question", "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      }) }} />

      <section style={{ background: "#111", padding: "4rem 2rem 3rem", textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "var(--cream)", marginBottom: "1rem" }}>
          我们的服务
        </h1>
        <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.6)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.8 }}>
          迪拜及阿联酋全套创意制作服务，从策划到交付，一站式解决方案。
        </p>
      </section>

      <section style={{ padding: "5rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {SERVICES.map((s) => (
            <div key={s.title} style={{ background: "#111", border: "1px solid rgba(212,175,55,0.15)", borderRadius: "4px", padding: "2rem" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h2 style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "var(--cream)", fontWeight: 700, fontSize: "1.125rem", marginBottom: "0.75rem" }}>{s.title}</h2>
              <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.65)", lineHeight: 1.8, fontSize: "0.9rem", marginBottom: "1rem" }}>{s.desc}</p>
              <span style={{ color: "var(--gold)", fontFamily: "'Noto Sans SC', sans-serif", fontWeight: 700, fontSize: "0.95rem" }}>{s.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Substantive Chinese prose. Added 9 Oct 2026: this page measured ~169
          words of total text INCLUDING nav and footer, which is a shell, not a
          page. Written as real content for Chinese-speaking clients in the
          UAE — the practical differences they actually ask about — rather than
          translated English marketing copy. */}
      <LocalizedServiceIndex locale="zh" />

      <section style={{ padding: "5rem 2rem", background: "#111" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", fontFamily: "'Noto Sans SC', sans-serif" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "var(--cream)", marginBottom: "2rem" }}>
            在迪拜做拍摄，中国客户需要知道的几件事
          </h2>
          <div style={{ color: "rgba(245,240,225,0.72)", lineHeight: 2, fontSize: "0.95rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <p>
              <strong style={{ color: "var(--gold)" }}>拍摄许可不是走个形式。</strong>
              迪拜的商业拍摄由迪拜电影与游戏委员会（DFGC，前身为迪拜影视委员会）统一审批，依据2024年第67号法令为唯一主管机构。申请必须通过在阿联酋持牌的制作公司提交，客户本人无法直接申请；如果项目需要剧本审核，剧本在出证前就要定稿，之后不能更改。听起来严格，实际上反而让排期更可控——这也是为什么在迪拜拍摄的档期通常能按计划走完。阿布扎比由阿布扎比影视委员会受理，申请方需持有媒体自贸区执照，这一条经常被只有迪拜执照的团队忽略。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>光线决定排期，不是天气。</strong>
              每年10月到次年4月，全天候外景都比较舒适。6月到9月，室外实拍实际上只有日出后一小时和日落前一小时可用——不是因为画面不好看，而是因为人在镜头前的状态骗不了人。我们会把外景时段排在这两个窗口，其余时间安排室内或棚拍，而不是让团队和模特在40多度的环境里硬撑。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>在迪拜，堵车比距离更影响进度。</strong>
              早上十点跨城25分钟的路程，下午五点要走一个多小时。所以我们按地理位置而不是按分镜顺序来排当天的拍摄点，这一条对多场景的项目影响很大。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>沟通成本是真实成本。</strong>
              我们提供全程中文沟通，包括前期需求确认、拍摄现场、以及后期修改意见。对中资企业和华人客户来说，最常见的问题不是拍得好不好，而是改了三轮还没改到点上——中间隔了一层翻译，细节就丢了。直接用中文说清楚，比什么都快。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>报价方式。</strong>
              我们所有项目都提供书面逐项报价，列明拍摄天数、人员配置、交付内容和交付时间，不使用笼统的打包价。收到需求后2小时内回复。
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "5rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "var(--cream)", textAlign: "center", marginBottom: "3rem" }}>
            常见问题
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {SERVICES_FAQS_ZH.map((f) => (
              <div key={f.q} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.12)", borderRadius: "4px", padding: "1.5rem" }}>
                <h3 style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "var(--gold)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>{f.q}</h3>
                <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.7)", fontSize: "0.9rem", lineHeight: 1.8, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#111", padding: "4rem 2rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--cream)", marginBottom: "1rem" }}>
          获取免费报价
        </h2>
        <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.6)", marginBottom: "1.5rem" }}>2小时内回复</p>
        <a href="/zh/contact" style={{ background: "var(--gold)", color: "#000", padding: "0.9rem 2.5rem", borderRadius: "2px", textDecoration: "none", fontFamily: "'Noto Sans SC', sans-serif", fontWeight: 700 }}>
          立即咨询
        </a>
      </section>
      <NextLinks heading="相关页面" links={[{"label": "关于我们", "href": "/zh/about"}, {"label": "客户评价", "href": "/zh/testimonials"}, {"label": "价格与套餐", "href": "/zh/pricing"}, {"label": "影片作品", "href": "/zh/portfolio"}, {"label": "服务范围", "href": "/zh/locations"}]} />
    </>
  );
}
