import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "Выездная свадьба в Дубае 2026 — фотосъёмка",
  description: "Фотосъёмка выездных свадеб (destination wedding) в Дубае — роскошные отели, Бурдж-Халифа, Пальма, пустыня. От 3 500 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/blog/vyezdnaya-svadba-dubai-2026",
    languages: {
      ru: "https://www.backyardstudioofficial.com/ru/blog/vyezdnaya-svadba-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/destination-wedding-dubai-2026",
    },
  },
  openGraph: {
    locale: "ru_RU",
    title: "Выездная свадьба в Дубае 2026 — фотосъёмка",
    description: "Проведите свадьбу в Дубае и получите снимки, которые невозможно сделать нигде больше в мире.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function DestinationWeddingRuPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/wedding-film.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ru/blog/vyezdnaya-svadba-dubai-2026" },
    headline: "Выездная свадьба в Дубае 2026 — фотосъёмка и локации",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Творческий директор — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-19",
    dateModified: "2026-06-19",
    inLanguage: "ru",
    url: "https://www.backyardstudioofficial.com/ru/blog/vyezdnaya-svadba-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Главная\",\"item\":\"https://www.backyardstudioofficial.com/ru\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Блог\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Выездная свадьба в Дубае 2026 — фотосъёмка\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog/vyezdnaya-svadba-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "Inter, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.85" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ru" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Главная</a>
          {" / "}
          <a href="/ru/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Блог</a>
          {" / "}
          <span>Выездная свадьба в Дубае</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          ВЫЕЗДНАЯ СВАДЬБА
        </span>

        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
          Выездная свадьба в Дубае 2026
          <br />
          <span style={{ color: "var(--gold)" }}>Роскошные локации, кинематографические кадры</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Автор: Фахад Икбал Батт</span>
          <span>19 июня 2026</span>
          <span>7 минут чтения</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/wedding-film.webp" alt="Выездная свадьба в Дубае 2026 Роскошные локации, кинематографические кадры" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Дубай — это не просто город для свадьбы. Это декорация мирового масштаба. Пустыня в золоте
          заката, небоскрёбы марины, спокойные воды Персидского залива — здесь каждый кадр выглядит
          как из журнала Vogue Weddings. Русскоязычных пар, выбирающих Дубай для выездной свадьбы,
          становится всё больше — и мы работали с десятками из них.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          Backyard Studio Official специализируется на выездных свадьбах в Дубае для международных пар.
          Мы знаем лучшие точки для съёмки, оптимальное время для каждой локации и как сделать
          так, чтобы ваш особенный день был задокументирован на кинематографическом уровне.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          Лучшие локации для выездной свадьбы в Дубае
        </h2>

        {[
          { title: "Бурдж-Халифа и Даун-таун", detail: "Золотой час с самым высоким зданием мира на фоне — иконический кадр, который невозможно воспроизвести нигде." },
          { title: "Пальма Джумейра", detail: "Панорамные виды на море, пятизвёздочные отели прямо на берегу — идеал для пары, желающей роскоши." },
          { title: "Пустыня Дубая", detail: "Золотые барханы на закате, тишина, пространство — самые поэтические кадры получаются именно здесь." },
          { title: "Марина и набережная", detail: "Яхты, отражения в воде, современная архитектура — для пар с городским, современным стилем." },
          { title: "Роскошные отели", detail: "Burj Al Arab, Atlantis, Four Seasons — мы работаем в этих отелях регулярно и знаем каждую выгодную точку." },
        ].map(({ title, detail }) => (
          <div key={title} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.3rem" }}>{title}</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(245,240,225,0.65)" }}>{detail}</div>
          </div>
        ))}

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem", marginTop: "3rem" }}>
          Пакеты фотосъёмки выездной свадьбы в Дубае
        </h2>
        <PostPrices locale="ru" slug="vyezdnaya-svadba-dubai-2026" />

        <PostExtras locale="ru" slug="vyezdnaya-svadba-dubai-2026" />

        <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Планируете выездную свадьбу в Дубае?</p>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1rem", fontSize: "0.9rem" }}>Напишите нам — поможем с выбором локаций и пакета. Ответ в течение 2 часов.</p>
          <a href="https://wa.me/971585882685" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.75rem 2rem", borderRadius: "2px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            WhatsApp +971 58 588 2685
          </a>
        </div>
      </article>
    </>
  );
}
