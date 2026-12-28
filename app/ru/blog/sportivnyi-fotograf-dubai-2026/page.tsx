import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "Спортивный фотограф в Дубае 2026",
  description:
 "Профессиональный спортивный фотограф в Дубае. Съёмка футбола, крикета, тенниса, фитнеса, марафонов и боевых искусств.. Аэросъёмка. От 1 500 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/blog/sportivnyi-fotograf-dubai-2026",
    languages: {
      ru: "https://www.backyardstudioofficial.com/ru/blog/sportivnyi-fotograf-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/sports-photography-dubai-2026",
    },
  },
  openGraph: {
    locale: "ru_RU",
    title: "Спортивный фотограф в Дубае 2026",
    description: "Фотосъёмка спортивных событий и тренировок в Дубае — футбол, фитнес, марафон, единоборства. Быстрая съёмка, честный динамизм.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function SportsPhotographerRuPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/show-jumping.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ru/blog/sportivnyi-fotograf-dubai-2026" },
    headline: "Спортивный фотограф в Дубае 2026",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Творческий директор — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-18",
    dateModified: "2026-06-18",
    inLanguage: "ru",
    url: "https://www.backyardstudioofficial.com/ru/blog/sportivnyi-fotograf-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Главная\",\"item\":\"https://www.backyardstudioofficial.com/ru\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Блог\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Спортивный фотограф в Дубае 2026\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog/sportivnyi-fotograf-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "Inter, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.85" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ru" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Главная</a>{" / "}
          <a href="/ru/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Блог</a>{" / "}
          <span>Спортивный фотограф в Дубае</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          СПОРТИВНАЯ СЪЁМКА
        </span>

        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
          Спортивный фотограф в Дубае 2026
          <br />
          <span style={{ color: "var(--gold)" }}>Динамика, сила, настоящий момент</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Автор: Фахад Икбал Батт</span>
          <span>18 июня 2026</span>
          <span>6 минут чтения</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/show-jumping.webp" alt="Спортивный фотограф в Дубае 2026 Динамика, сила, настоящий момент" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Дубай — спортивная столица Ближнего Востока. Чемпионат по теннису Dubai Duty Free,
          крикетные матчи DSC, гонки Формулы E, марафоны Run Dubai, международные соревнования по
          падел-теннису и ММА — всё это происходит здесь. И всё это требует профессиональной съёмки.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          Backyard Studio Official снимает спорт в Дубае с 2017 года — профессиональные матчи,
          клубные турниры, персональные сессии атлетов и контент для фитнес-брендов. Наши фотографы
          понимают физику спорта и умеют поймать кульминационный момент раньше, чем он случится.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          Спорт, который мы снимаем в Дубае
        </h2>

        {[
          { sport: "Футбол и пляжный футбол", detail: "Матчи, тренировки, портреты команд. Стадионы Аль-Макту́ма и крытые манежи ОАЭ." },
          { sport: "Крикет", detail: "ICC Academy Dubai, турниры DSC. Большой аудитория среди южноазиатской общины Дубая." },
          { sport: "Теннис", detail: "Dubai Duty Free Tennis Stadium, частные клубы. Академические и профессиональные матчи." },
          { sport: "Фитнес и кроссфит", detail: "Съёмка тренеров, залов, соревнований. Контент для Instagram и TikTok." },
          { sport: "Марафон и бег", detail: "Dubai Marathon, Run Series, трейлраннинг в горах Хатта. Дроновая съёмка трасс." },
          { sport: "Боевые искусства (BJJ, MMA, бокс)", detail: "Ринг, клетка, спарринги. Съёмка чемпионов и академий." },
        ].map(({ sport, detail }) => (
          <div key={sport} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1rem", marginBottom: "1.2rem" }}>
            <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.2rem" }}>{sport}</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(245,240,225,0.65)" }}>{detail}</div>
          </div>
        ))}

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem", marginTop: "3rem" }}>
          Пакеты спортивной съёмки в Дубае
        </h2>
        <PostPrices locale="ru" slug="sportivnyi-fotograf-dubai-2026" />

        <PostExtras locale="ru" slug="sportivnyi-fotograf-dubai-2026" />

        <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Заказать спортивного фотографа в Дубае</p>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1rem", fontSize: "0.9rem" }}>Свяжитесь с нами — подберём дату, локацию и формат под ваше событие.</p>
          <a href="https://wa.me/971585882685" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.75rem 2rem", borderRadius: "2px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            WhatsApp +971 58 588 2685
          </a>
        </div>
      </article>
    </>
  );
}
