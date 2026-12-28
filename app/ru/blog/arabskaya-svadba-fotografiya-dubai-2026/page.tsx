import type { Metadata } from "next";
import { PostExtras, PostHero, PostPrices } from "@/components/blog/LocalizedPostParts";

export const metadata: Metadata = {
  title: "Арабская свадьба фотосъёмка в Дубае 2026",
  description:
    "Профессиональная фотосъёмка арабских свадеб в Дубае — вечер хны, мужской маджлис, женский зал. Культурная экспертиза и деликатный подход. От 3 500 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/blog/arabskaya-svadba-fotografiya-dubai-2026",
    languages: {
      ru: "https://www.backyardstudioofficial.com/ru/blog/arabskaya-svadba-fotografiya-dubai-2026",
      en: "https://www.backyardstudioofficial.com/blog/arabic-wedding-photography-dubai-2026",
    },
  },
  openGraph: {
    locale: "ru_RU",
    title: "Арабская свадьба фотосъёмка в Дубае 2026",
    description: "Фотосъёмка арабской свадьбы в Дубае с полным пониманием культурных традиций и деликатных требований.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ArabicWeddingPhotoRuPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: "https://www.backyardstudioofficial.com/images/work/wedding-film.webp",
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.backyardstudioofficial.com/ru/blog/arabskaya-svadba-fotografiya-dubai-2026" },
    headline: "Арабская свадьба фотосъёмка в Дубае 2026",
    author: { "@type": "Person", name: "Fahad Iqbal Butt", jobTitle: "Творческий директор — Backyard Studio Official" },
    publisher: { "@type": "Organization", name: "Backyard Studio Official", url: "https://www.backyardstudioofficial.com" },
    datePublished: "2026-06-19",
    dateModified: "2026-06-19",
    inLanguage: "ru",
    url: "https://www.backyardstudioofficial.com/ru/blog/arabskaya-svadba-fotografiya-dubai-2026",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Главная\",\"item\":\"https://www.backyardstudioofficial.com/ru\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Блог\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Арабская свадьба фотосъёмка в Дубае 2026\",\"item\":\"https://www.backyardstudioofficial.com/ru/blog/arabskaya-svadba-fotografiya-dubai-2026\"}]}" }} />

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article style={{ fontFamily: "Inter, sans-serif", maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem", color: "var(--cream)", lineHeight: "1.85" }}>
        <nav style={{ fontSize: "0.8rem", color: "rgba(245,240,225,0.62)", marginBottom: "2rem" }}>
          <a href="/ru" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Главная</a>
          {" / "}
          <a href="/ru/blog" style={{ color: "rgba(245,240,225,0.62)", textDecoration: "none" }}>Блог</a>
          {" / "}
          <span>Фотосъёмка арабской свадьбы в Дубае</span>
        </nav>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "var(--gold)", padding: "0.3rem 0.9rem", borderRadius: "2px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          СВАДЕБНАЯ СЪЁМКА
        </span>

        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.25, marginBottom: "1rem" }}>
          Арабская свадьба: фотосъёмка в Дубае 2026
          <br />
          <span style={{ color: "var(--gold)" }}>Культурная деликатность и профессиональное качество</span>
        </h1>

        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "rgba(245,240,225,0.68)", marginBottom: "3rem", flexWrap: "wrap" }}>
          <span>Автор: Фахад Икбал Батт</span>
          <span>19 июня 2026</span>
          <span>7 минут чтения</span>
        </div>

        <div style={{ width: "100%", height: "420px", borderRadius: "4px", marginBottom: "3rem", overflow: "hidden", position: "relative" }}>
        <PostHero src="/images/work/wedding-film.webp" alt="Арабская свадьба: фотосъёмка в Дубае 2026 Культурная деликатность и профессиональное качес" />
        </div>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Арабская свадьба в Дубае объединяет богатые культурные традиции с современной роскошью.
          Раздельные торжества для мужчин и женщин, традиционные ритуалы хны, величественный выход
          невесты — каждый момент несёт глубокий смысл, требующий фотографа с культурной грамотностью.
        </p>
        <p style={{ marginBottom: "2.5rem" }}>
          Backyard Studio Official работала на десятках эмиратских и арабских свадеб в роскошных отелях
          Дубая. Мы понимаем требования раздельных торжеств, уважаем культурные нормы и обеспечиваем
          профессиональное покрытие обоих залов.
        </p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1rem", marginTop: "3rem" }}>
          Что включает наша съёмка арабской свадьбы
        </h2>

        {[
          { title: "Вечер хны (Лейлат аль-Хинна)", detail: "Тёплая, интимная атмосфера — нанесение хны, семейные перфомансы, традиционные костюмы." },
          { title: "Мужской маджлис", detail: "Наш фотограф документирует встречу гостей, поздравления и традиционные обряды." },
          { title: "Женский зал", detail: "Наша фотограф-женщина снимает выход невесты, танцы, наряды и семейные портреты." },
          { title: "Валима и семейные фото", detail: "Документирование банкета и создание официальных семейных портретов для обеих семей." },
        ].map(({ title, detail }) => (
          <div key={title} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ fontWeight: 700, color: "var(--cream)", marginBottom: "0.3rem" }}>{title}</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(245,240,225,0.65)" }}>{detail}</div>
          </div>
        ))}

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem", marginTop: "3rem" }}>
          Пакеты фотосъёмки арабской свадьбы в Дубае
        </h2>
        <PostPrices locale="ru" slug="arabskaya-svadba-fotografiya-dubai-2026" />

        <PostExtras locale="ru" slug="arabskaya-svadba-fotografiya-dubai-2026" />

        <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>Забронировать фотографа на арабскую свадьбу в Дубае</p>
          <p style={{ color: "rgba(245,240,225,0.7)", marginBottom: "1rem", fontSize: "0.9rem" }}>Свяжитесь с нами для обсуждения деталей — ответим в течение 2 часов.</p>
          <a href="https://wa.me/971585882685" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.75rem 2rem", borderRadius: "2px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            WhatsApp +971 58 588 2685
          </a>
        </div>
      </article>
    </>
  );
}
