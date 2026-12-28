import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "Фотограф для пар в Дубае 2026",
  description:
    "Профессиональная фотосессия для пар в Дубае — годовщина, помолвка, романтическая сессия. Пляж, пустыня, городские локации. От 1 500 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/blog/fotograf-para-dubai-2026",
    languages: {
      ru: "https://www.backyardstudioofficial.com/ru/blog/fotograf-para-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/couple-photoshoot-dubai-2026",
    },
  },
  openGraph: {
    locale: "ru_RU",
    title: "Фотограф для пар в Дубае 2026",
    description: "Фотосессия для пар в Дубае — романтично, живо, без наигранности. Пляж, пустыня, закат, городские огни.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function CouplePhotographerRuPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/couple-film.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ru/blog/fotograf-para-dubai-2026" },
    headline: "Фотограф для пар в Дубае 2026 — живые кадры, настоящие эмоции",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Творческий директор — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-18",
    dateModified: "2026-06-18",
    inLanguage: "ru",
    url: "https://www.backyardstudioofficial.com/ru/blog/fotograf-para-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Главная\",\"item\":\"https://www.backyardstudioofficial.com/ru\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Блог\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Фотограф для пар в Дубае 2026\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog/fotograf-para-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "Inter, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.85" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ru" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Главная</a>{" / "}
          <a href="/ru/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Блог</a>{" / "}
          <span>Фотограф для пар в Дубае</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          ПАРНАЯ СЪЁМКА
        </span>

        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
          Фотограф для пар в Дубае 2026
          <br />
          <span style={{ color: "var(--gold)" }}>Живые кадры, настоящие эмоции</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Автор: Фахад Икбал Батт</span>
          <span>18 июня 2026</span>
          <span>5 минут чтения</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/couple-film.webp" alt="Фотограф для пар в Дубае 2026 Живые кадры, настоящие эмоции" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Дубай создан для романтических фотографий. Золотые дюны на закате, бирюзовый залив,
          мерцающие огни ночного города — фон, который превращает любую парную съёмку в произведение.
          Backyard Studio делает фотосессии для пар, которые хотят сохранить момент по-настоящему
          — без наигранных поз и пластиковых улыбок.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          Наш подход — направлять, а не ставить. Мы даём паре ситуации и движения, в которых
          рождаются настоящие реакции. Лучшие снимки получаются именно тогда, когда оба смеются
          над чем-то своим — и забывают про камеру.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          Форматы парных съёмок в Дубае
        </h2>

        {[
          { title: "Романтическая / годовщина", desc: "Снимки в честь важной даты — красивые, нежные, с правильным светом и атмосферой. Идеально для подарка партнёру." },
          { title: "Помолвочная", desc: "Момент сразу после или накануне официального предложения. Свежие эмоции, искреннее счастье в кадре." },
          { title: "Путешествие в Дубай", desc: "Туристические пары, которые хотят профессиональные снимки на фоне главных достопримечательностей города." },
          { title: "Студийная портретная", desc: "Чистый, современный минимализм. Фокус на вас, а не на фоне. Красивые совместные портреты для рамок и соцсетей." },
        ].map(({ title, desc }) => (
          <div key={title} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.3rem" }}>{title}</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(245,240,225,0.65)" }}>{desc}</div>
          </div>
        ))}

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem", marginTop: "3rem" }}>
          Пакеты парной съёмки в Дубае
        </h2>
        <PostPrices locale="ru" slug="fotograf-para-dubai-2026" />

        <PostExtras locale="ru" slug="fotograf-para-dubai-2026" />

        <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Записаться на парную фотосессию в Дубае</p>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1rem", fontSize: "0.9rem" }}>Напишите нам — обсудим локацию, дату и ваши пожелания.</p>
          <a href="https://wa.me/971585882685" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.75rem 2rem", borderRadius: "2px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            WhatsApp +971 58 588 2685
          </a>
        </div>
      </article>
    </>
  );
}
