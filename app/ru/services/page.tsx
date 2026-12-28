import type { Metadata } from "next";
import NextLinks from "@/components/shared/NextLinks";
import { LocalizedServiceIndex } from "@/components/shared/LocalizedSections";

export const metadata: Metadata = {
  title: "Услуги видеосъёмки в Дубае | от 2 500 AED",
  description: "Все услуги фото- и видеосъёмки в Дубае с ценами: Reels и мероприятия от 2 500 AED, корпоративный фильм от 5 000, товары от 150 за фото, реклама от 15 000 AED.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/services",
    languages: {
      "en": "https://www.backyardstudioofficial.com/services",
      "ar": "https://www.backyardstudioofficial.com/ar/services",
      "ru": "https://www.backyardstudioofficial.com/ru/services",
      "zh": "https://www.backyardstudioofficial.com/zh/services",
      "x-default": "https://www.backyardstudioofficial.com/services",
    },
  },
  openGraph: {
    title: "Услуги видеосъёмки в Дубае — Backyard Studio Official",
    description: "Корпоративное видео, свадьбы от 7 500 AED, мероприятия от 2 500 AED, аэросъёмка и контент для соцсетей от 2 500 AED.",
    url: "https://www.backyardstudioofficial.com/ru/services",
    siteName: "Backyard Studio Official",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Услуги видеосъёмки — Backyard Studio Official Дубай" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Услуги видеосъёмки в Дубае — Backyard Studio Official",
    description: "Корпоративное видео, свадьбы, мероприятия и аэросъёмка. Соцсети от 2 500 AED.",
    images: ["/og-image.jpg"],
  },
};

const SERVICES = [
  { icon: "🎬", title: "Корпоративное видео", desc: "Корпоративные фильмы, бренд-документалки, ролики для инвесторов и рекламные видео. Профессиональная команда, кинематографическое качество.", price: "от 5 000 AED, реклама от 15 000" },
  { icon: "💍", title: "Свадебная съёмка", desc: "Кинематографическая фото- и видеосъёмка свадеб любого формата — арабских, индийских, русских, международных.", price: "от 7 500 AED" },
  { icon: "🎉", title: "Съёмка мероприятий", desc: "Конференции, гала-вечера, презентации, корпоративные события — полная профессиональная видеосъёмка по всем эмиратам ОАЭ.", price: "от 2 500 AED" },
  { icon: "🚁", title: "Аэросъёмка дроном", desc: "Аэросъёмка доступна в рамках производства и выполняется по лицензии гражданской авиации; разрешения для локаций оформляются заранее.", price: "в рамках проекта" },
  { icon: "📱", title: "Контент для соцсетей", desc: "Instagram Reels, TikTok, YouTube Shorts — контент, заточенный под алгоритмы платформ и реальный охват.", price: "от 2 500 AED" },
  { icon: "🛍️", title: "Предметная и фэшн-съёмка", desc: "Профессиональная фотосъёмка товаров и одежды для e-commerce, каталогов и соцсетей.", price: "товары от 150 AED за фото, фэшн от 1 950" },
  { icon: "🏢", title: "Съёмка недвижимости", desc: "Фото и видео для жилой и коммерческой недвижимости в Дубае — интерьер, экстерьер, аэросъёмка для крупных объектов.", price: "от 800 AED" },
  { icon: "🍽️", title: "Фудфотография", desc: "Профессиональная съёмка блюд и интерьеров для ресторанов и отелей — меню, соцсети, рекламные кампании.", price: "от 1 500 AED" },
];

const SERVICES_FAQS = [
  {
    q: "Какие услуги видеопроизводства предлагает Backyard Studio в Дубае?",
    a: "Мы предлагаем полный спектр услуг: корпоративное видео, свадебная съёмка, съёмка мероприятий, аэросъёмка в рамках производства, контент для соцсетей, фотосъёмка недвижимости, фудфотография и предметная съёмка. Более 2,400 проектов по всем ОАЭ.",
  },
  {
    q: "Сколько стоит корпоративное видео в Дубае?",
    a: "Корпоративный фильм в Дубае стоит от 5 000 AED, цифровой рекламный ролик (DVC) от 15 000 AED. Стоимость зависит от хронометража, локаций и сложности постпродакшна. Свяжитесь с нами для бесплатной оценки вашего проекта.",
  },
  {
    q: "Есть ли у вас лицензия на аэросъёмку дроном в ОАЭ?",
    a: "Да. Аэросъёмка доступна в рамках производства и выполняется по нашей лицензии гражданской авиации, с предварительным оформлением разрешений для каждой локации во всех эмиратах ОАЭ.",
  },
  {
    q: "Работаете ли вы за пределами Дубая?",
    a: "Да. Мы работаем во всех 7 эмиратах ОАЭ: Дубай, Абу-Даби, Шарджа, Аджман, Рас-эль-Хайма, Фуджейра и Умм-эль-Кайвайн. Без дополнительной платы за выезд.",
  },
];

export default function RuServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Главная", "item": "https://www.backyardstudioofficial.com/ru" },
          { "@type": "ListItem", "position": 2, "name": "Услуги", "item": "https://www.backyardstudioofficial.com/ru/services" },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": SERVICES_FAQS.map((f) => ({
          "@type": "Question", "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      }) }} />

      <section style={{ background: "#111", padding: "4rem 2rem 3rem", textAlign: "center" }}>
        <h1 style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, color: "var(--cream)", marginBottom: "1rem" }}>
          Наши услуги в Дубае и ОАЭ
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.6)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.7 }}>
          Комплексные решения для брендов, компаний и частных лиц. От корпоративного видео до свадебной съёмки.
        </p>
      </section>
      <section style={{ padding: "4rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {SERVICES.map((s) => (
            <div key={s.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.12)", borderRadius: "4px", padding: "2rem" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{s.icon}</div>
              <h2 style={{ fontFamily: "Inter, sans-serif", color: "var(--gold)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.6rem" }}>{s.title}</h2>
              <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.65)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1rem" }}>{s.desc}</p>
              <span style={{ fontFamily: "Inter, sans-serif", color: "var(--gold)", fontWeight: 600, fontSize: "0.9rem" }}>{s.price}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <a href="/ru/contact" style={{ background: "var(--gold)", color: "#000", padding: "0.9rem 2.5rem", borderRadius: "2px", textDecoration: "none", fontFamily: "Inter, sans-serif", fontWeight: 700 }}>
            Получить бесплатное предложение
          </a>
        </div>
      </section>

      <LocalizedServiceIndex locale="ru" />

      {/* FAQ Section */}
      <section style={{ padding: "5rem 2rem", background: "#111" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, color: "var(--cream)", textAlign: "center", marginBottom: "3rem" }}>
            Вопросы об услугах
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {SERVICES_FAQS.map((f) => (
              <div key={f.q} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.12)", borderRadius: "4px", padding: "1.5rem" }}>
                <h3 style={{ fontFamily: "Inter, sans-serif", color: "var(--gold)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>{f.q}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.7)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
              </div>
            ))}
            {[
              {
                q: "В чём разница между корпоративным видео и рекламным роликом DVC?",
                a: "Корпоративное видео предназначено для стейкхолдеров, партнёров и прямых клиентов — фильм о компании, презентация для инвесторов, внутренние обучающие материалы. Рекламный ролик DVC — это рекламный контент для широкой аудитории через цифровые платформы и телевидение. Он требует более высокого уровня производства и бюджета. Оба направления входят в специализацию Backyard Studio.",
              },
              {
                q: "Какое оборудование вы используете для съёмки в Дубае?",
 a: "Мы снимаем на камеры Sony FX серии и Blackmagic Cinema, используем световое оборудование Aputure и беспроводные микрофоны Sennheiser. Для аэросъёмки — дроны DJI Inspire и Mavic серии. Оборудование подбирается под требования каждого конкретного проекта.",
              },
              {
                q: "Работаете ли вы с государственными структурами в ОАЭ?",
 a: "Да. Мы имеем опыт работы с государственными и полугосударственными структурами в ОАЭ. Соблюдаем все необходимые процедуры и получаем требуемые разрешения для проектов государственного сектора, включая разрешения на съёмку на государственных объектах и полёты дрона в зонах.",
              },
              {
                q: "Каковы сроки сдачи проектов в Backyard Studio?",
                a: "Контент для соцсетей (Reels, TikTok): 24-48 часов. Свадебная съёмка (хайлайт): 48 часов, полный альбом: 2 недели. Съёмка мероприятий (хайлайт): 24-48 часов. Корпоративное видео и рекламные ролики: 2-3 недели в зависимости от сложности постпродакшна. Все сроки фиксируются письменно до начала съёмок.",
              },
            ].map((f) => (
              <div key={f.q} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.12)", borderRadius: "4px", padding: "1.5rem" }}>
                <h3 style={{ fontFamily: "Inter, sans-serif", color: "var(--gold)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>{f.q}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.7)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section style={{ padding: "5rem 2rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--cream)", textAlign: "center", marginBottom: "3rem" }}>Как мы работаем</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {[
              { num: "01", title: "Брифинг", desc: "Начинаем с бесплатной сессии брифинга для понимания задач проекта: кто ваша аудитория, какое послание вы хотите донести, на каких платформах будет использоваться контент. Этот этап определяет всё творческое направление." },
              { num: "02", title: "Препродакшн", desc: "Пишем сценарий, создаём раскадровку, выбираем локации и команду. Съёмки начинаются только после того, как клиент утверждает все детали препродакшна." },
              { num: "03", title: "Съёмочный день", desc: "Наша команда приезжает с полным комплектом оборудования точно в срок и реализует план съёмки. Мы управляем всеми аспектами продакшна на площадке: свет, звук, режиссура, при необходимости аэросъёмка." },
              { num: "04", title: "Постпродакшн и сдача", desc: "Команда постпродакшна выполняет монтаж, цветокоррекцию, звуковой дизайн и подбор музыки. Первая версия передаётся в согласованные сроки. Два раунда правок включены бесплатно, после чего — финальная передача файлов." },
            ].map((step) => (
              <div key={step.num} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "2rem", fontWeight: 800, color: "var(--gold)", lineHeight: 1, flexShrink: 0, minWidth: "3rem" }}>{step.num}</div>
                <div>
                  <h3 style={{ fontFamily: "Inter, sans-serif", color: "var(--cream)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>{step.title}</h3>
                  <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.7)", fontSize: "0.9rem", lineHeight: 1.8, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="/ru/contact" style={{ background: "var(--gold)", color: "#000", padding: "0.9rem 2.5rem", borderRadius: "2px", textDecoration: "none", fontFamily: "Inter, sans-serif", fontWeight: 700 }}>
              Начать проект
            </a>
          </div>
        </div>
      </section>
      <NextLinks heading="Что посмотреть дальше" links={[{"label": "О студии", "href": "/ru/about"}, {"label": "Отзывы клиентов", "href": "/ru/testimonials"}, {"label": "Цены и пакеты", "href": "/ru/pricing"}, {"label": "Наши фильмы", "href": "/ru/portfolio"}, {"label": "Работа во всех эмиратах", "href": "/ru/locations"}]} />
    </>
  );
}
