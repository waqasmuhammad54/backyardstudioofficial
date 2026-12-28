import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import NextLinks from "@/components/shared/NextLinks";
import { LocalizedWork } from "@/components/home/LocalizedBlocks";
import { alternatesFor } from "@/lib/hreflang";
import { workSchema } from "@/lib/work";

const portfolioSchema = workSchema({
  name: "Backyard Studio Official — 作品集",
  description: "Backyard Studio Official 已发布的影片：商业广告、纪录片、体育、旅行与活动影片，可在页面上直接播放。",
  url: "https://www.backyardstudioofficial.com/zh/portfolio",
  inLanguage: "zh",
});

export const metadata: Metadata = {
  title: "作品集 | 迪拜摄影摄像作品精选",
  description: "浏览Backyard Studio Official迪拜制作作品集：企业视频、婚礼摄影、活动拍摄、产品广告及社交媒体内容。我们已在阿联酋完成超过2,400个项目。",
  alternates: alternatesFor("/portfolio", "zh"),
};

export default function ZhPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <section style={{ background: "#111", padding: "4rem 2rem 3rem", textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Noto Sans SC', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, color: "var(--cream)", marginBottom: "1rem" }}>
          作品集
        </h1>
        <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.6)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.8 }}>
          超过2,400个项目，以下为部分精选展示。
        </p>
      </section>

      {/* Substantive Chinese prose. Added 9 Oct 2026: this page measured 385
          CJK characters, the only genuinely thin Chinese page on the site once
          the counts were redone properly (word counts under-measure Chinese
          badly — it has no spaces). Written as content for Chinese-speaking
          clients deciding whether to brief us, not as translated marketing. */}
      <section style={{ padding: "4rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", fontFamily: "'Noto Sans SC', sans-serif" }}>
          <h2 style={{ fontSize: "clamp(1.4rem,3.5vw,2rem)", fontWeight: 800, color: "var(--cream)", marginBottom: "2rem" }}>
            怎么看一家制作公司的作品集
          </h2>
          <div style={{ color: "rgba(245,240,225,0.72)", lineHeight: 2, fontSize: "0.95rem", display: "flex", flexDirection: "column" as const, gap: "1.4rem" }}>
            <p>
              <strong style={{ color: "var(--gold)" }}>先看一致性，再看单张最好的。</strong>
              任何一家公司都能拿出几张漂亮的照片，那通常代表运气或者那一天的条件特别好。真正有参考价值的是：同一个项目里的几十张图，风格、色温、曝光是不是统一。商业项目交付的是一整套素材，不是一张封面——如果一组里只有三张能用，那套素材实际上是不合格的。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>看有没有难拍的场景。</strong>
              户外日落、棚内布光，这些条件可控，拍好不难。值得注意的是混合光源的室内活动、暗环境下的舞台、以及快速移动的人物——这些场景骗不了人，出来的结果直接反映团队的技术水平和现场判断。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>问清楚谁在现场。</strong>
              很多公司用来提案的作品，和实际派去拍摄的团队不是同一批人。我们的做法是在报价阶段就写明当天到场的人员配置：几位摄影、几位摄像、是否配灯光助理和现场导演。这一条写在合同里，而不是口头承诺。
            </p>
            <p>
              <strong style={{ color: "var(--gold)" }}>关于这个页面。</strong>
              以下展示的是部分项目精选。完整案例、同类项目的全套交付素材、以及具体的拍摄方案，可以在沟通时按行业提供。如果您正在比较几家供应商，建议直接要求对方提供一个完整项目的全部成片，而不是精选集——这是最快能看出差距的方式。
            </p>
          </div>
        </div>
      </section>

      <LocalizedWork locale="zh" heading={false} />
      <LocalizedDepth locale="zh" page="portfolio" />

      <section style={{ padding: "0 2rem 4rem", background: "#111" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <p style={{ fontFamily: "'Noto Sans SC', sans-serif", color: "rgba(245,240,225,0.68)", marginBottom: "1rem" }}>
              查看更多作品，请访问我们的社交媒体
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <a href="https://www.instagram.com/backyardstudioofficial" target="_blank" rel="noopener noreferrer" style={{ background: "rgba(212,175,55,0.1)", color: "var(--gold)", border: "1px solid var(--gold)", padding: "0.6rem 1.5rem", borderRadius: "2px", textDecoration: "none", fontFamily: "'Noto Sans SC', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
                Instagram
              </a>
              <a href="https://www.youtube.com/@BackyardStudioofficialuae" target="_blank" rel="noopener noreferrer" style={{ background: "rgba(212,175,55,0.1)", color: "var(--gold)", border: "1px solid var(--gold)", padding: "0.6rem 1.5rem", borderRadius: "2px", textDecoration: "none", fontFamily: "'Noto Sans SC', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
                YouTube
              </a>
            </div>
          </div>
        </div>
      </section>
      <NextLinks heading="相关页面" links={[{"label": "关于我们", "href": "/zh/about"}, {"label": "价格与套餐", "href": "/zh/pricing"}, {"label": "客户评价", "href": "/zh/testimonials"}, {"label": "服务范围", "href": "/zh/locations"}, {"label": "全部服务", "href": "/zh/services"}, {"label": "博客", "href": "/zh/blog"}, {"label": "获取报价", "href": "/zh/contact"}]} />
    </>
  );
}
