import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "Предсвадебная фотосессия в Дубае 2026",
  description:
    "Профессиональная предсвадебная (love story) фотосессия в Дубае. Пляж, пустыня, городские локации. Романтичные снимки пары до свадьбы. От 1 500 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/blog/predsvadebnaya-fotosessiya-dubai-2026",
    languages: {
      ru: "https://www.backyardstudioofficial.com/ru/blog/predsvadebnaya-fotosessiya-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/pre-wedding-shoot-dubai-2026",
    },
  },
  openGraph: {
    locale: "ru_RU",
    title: "Предсвадебная фотосессия в Дубае 2026",
    description: "Love story фотосессия в Дубае — пляж, пустыня, Бурдж-Халифа. Романтичные кадры пары. Опытный фотограф. От 1 500 AED.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function PreWeddingRuPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/couple-film.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ru/blog/predsvadebnaya-fotosessiya-dubai-2026" },
    headline: "Предсвадебная фотосессия в Дубае 2026 — love story с видом на закат",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Творческий директор — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-18",
    dateModified: "2026-06-18",
    inLanguage: "ru",
    url: "https://www.backyardstudioofficial.com/ru/blog/predsvadebnaya-fotosessiya-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Главная\",\"item\":\"https://www.backyardstudioofficial.com/ru\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Блог\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Предсвадебная фотосессия в Дубае 2026\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog/predsvadebnaya-fotosessiya-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "Inter, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.85" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ru" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Главная</a>{" / "}
          <a href="/ru/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Блог</a>{" / "}
          <span>Предсвадебная фотосессия в Дубае</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          LOVE STORY / ПРЕДСВАДЕБНАЯ СЪЁМКА
        </span>

        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
          Предсвадебная фотосессия в Дубае 2026
          <br />
          <span style={{ color: "var(--gold)" }}>Love Story с видом на золотой закат</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Автор: Фахад Икбал Батт</span>
          <span>18 июня 2026</span>
          <span>5 минут чтения</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/couple-film.webp" alt="Предсвадебная фотосессия в Дубае 2026 Love Story с видом на золотой закат" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Предсвадебная фотосессия в Дубае — это не просто красивые снимки пары. Это возможность
          познакомиться с фотографом до свадьбы, расслабиться перед камерой и создать образы, которые
          будут жить на ваших свадебных приглашениях, в украшениях зала и в памяти навсегда.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          Дубай — один из лучших городов мира для love story съёмки. Золотые дюны пустыни,
          бирюзовое море, современная архитектура и тёплый закатный свет с октября по апрель
          создают условия, которых просто нет в большинстве других городов.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          Лучшие локации для love story в Дубае
        </h2>

        {[
          { loc: "Пустыня Аль-Куудра", desc: "Бесконечные дюны, тишина и золотой закат. Дроновая съёмка с высоты открывает масштаб и красоту пейзажа. Самая кинематографичная локация." },
          { loc: "Пляж JBR / Ла-Мер", desc: "Морской горизонт, мягкий песок, городской skyline на горизонте. Лёгкое, летнее настроение." },
          { loc: "Старый Дубай (Аль-Фахиди)", desc: "Традиционная арабская архитектура, деревянные абры на Дубай-Крик. Золотой час делает эти улочки волшебными." },
          { loc: "Даун-таун и Бурдж-Халифа", desc: "Иконичный небоскрёб, фонтаны, зеркальные фасады. Фото с Бурдж-Халифой в кадре — узнаваемая дубайская open-air локация." },
        ].map(({ loc, desc }) => (
          <div key={loc} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.3rem" }}>{loc}</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(245,240,225,0.65)" }}>{desc}</div>
          </div>
        ))}

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem", marginTop: "3rem" }}>
          Пакеты предсвадебной съёмки в Дубае
        </h2>
        <PostPrices locale="ru" slug="predsvadebnaya-fotosessiya-dubai-2026" />

        <PostExtras locale="ru" slug="predsvadebnaya-fotosessiya-dubai-2026" />

        <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Заказать предсвадебную съёмку в Дубае</p>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1rem", fontSize: "0.9rem" }}>Пишите нам — поможем выбрать локацию и время для вашего идеального заката.</p>
          <a href="https://wa.me/971585882685" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.75rem 2rem", borderRadius: "2px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            WhatsApp +971 58 588 2685
          </a>
        </div>
      </article>
    </>
  );
}
