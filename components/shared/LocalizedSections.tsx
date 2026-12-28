import FaqList from "@/components/shared/FaqList";
import { EMIRATES, PAGE_DEPTH } from "@/content/localePages";
import { SERVICE_COPY } from "@/content/services";
import { BASE_URL, type Locale } from "@/lib/hreflang";
import { ENTRY_PRICES } from "@/lib/prices";
import { breadcrumbSchema, faqSchema, itemListSchema } from "@/lib/structuredData";

const UI = {
  ar: { home: "الرئيسية", areas: "المناطق", ask: "خدمات مطلوبة هنا", faq: "أسئلة عن التغطية", quote: "اطلب عرض سعر", prices: "الأسعار", locations: "التغطية", all: "جميع خدمات التصوير والإنتاج", from: (n: string) => `من ${n} درهم`, en: "صفحة الإمارة بالإنجليزية" },
  ru: { home: "Главная", areas: "Районы", ask: "Что здесь чаще заказывают", faq: "Вопросы о выезде", quote: "Получить расчёт", prices: "Цены", locations: "География", all: "Все услуги съёмки и производства", from: (n: string) => `от ${n.replace(/,/g, " ")} AED`, en: "Подробнее на английском" },
  zh: { home: "首页", areas: "区域", ask: "当地常见服务", faq: "服务范围问题", quote: "获取报价", prices: "价格", locations: "服务范围", all: "全部拍摄与制作服务", from: (n: string) => `${n} 迪拉姆起`, en: "英文详情" },
} as const;

/** Every emirate with its own copy, areas and links to the services booked there. */
export function LocalizedLocations({ locale, title, intro, faqs }: { locale: Locale; title: string; intro: string; faqs: { q: string; a: string }[] }) {
  const ui = UI[locale];
  const questions = faqs.map(({ q, a }) => ({ question: q, answer: a }));
  const url = `${BASE_URL}/${locale}/locations`;
  const schema = [
    faqSchema(questions),
    breadcrumbSchema([{ name: ui.home, url: `${BASE_URL}/${locale}` }, { name: title, url }]),
    itemListSchema(EMIRATES[locale].map((item) => ({ name: item.name, url: `${url}#${item.slug}` }))),
  ];
  return (
    <article className="svc container-xl">
      {schema.map((item, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />)}
      <header className="loc__top">
        <h1>{title}</h1>
        <p className="svc__answer speakable">{intro}</p>
        <ul className="loc__jump">{EMIRATES[locale].map((item) => <li key={item.slug}><a href={`#${item.slug}`}>{item.name}</a></li>)}</ul>
      </header>
      <div className="svc__body">
        {EMIRATES[locale].map((item) => (
          <section key={item.slug} id={item.slug}>
            <h2>{item.name}</h2>
            {item.text.map((text) => <p key={text.slice(0, 24)}>{text}</p>)}
            <h3>{ui.areas}</h3>
            <p>{item.areas}</p>
            <h3>{ui.ask}</h3>
            <ul className="svc__ticks loc__links">
              {item.services.map((slug) => <li key={slug}><a href={`/${locale}/services/${slug}`}>{SERVICE_COPY[locale][slug].t}</a></li>)}
              <li><a href={`/locations/${item.slug}`} hrefLang="en">{ui.en}</a></li>
            </ul>
          </section>
        ))}
        <section>
          <h2>{ui.faq}</h2>
          <FaqList items={questions} />
          <p className="svc__reply"><a href={`/${locale}/contact`}>{ui.quote}</a> · <a href={`/${locale}/pricing`}>{ui.prices}</a></p>
        </section>
      </div>
    </article>
  );
}

/** Extra sections and onward links for the contact and reviews pages. */
export function LocalizedDepth({ locale, page }: { locale: Locale; page: "contact" | "testimonials" | "portfolio" }) {
  const { s, f, links } = PAGE_DEPTH[page][locale];
  return (
    <div className="svc container-xl">
      <div className="svc__body">
        {s.map(([heading, paragraphs]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => <p key={text.slice(0, 24)}>{text}</p>)}
          </section>
        ))}
        {f && (
          <section>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(f.q)) }} />
            <h2>{f.t}</h2>
            <FaqList items={f.q} />
          </section>
        )}
        <section>
          <ul className="svc__ticks loc__links">{links.map(([label, href]) => <li key={href}><a href={`/${locale}${href}`}>{label}</a></li>)}</ul>
        </section>
      </div>
    </div>
  );
}

/** Links to all translated service pages, with the published entry price. */
export function LocalizedServiceIndex({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const services = Object.entries(SERVICE_COPY[locale]);
  return (
    <section className="svc container-xl section-pad">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(services.map(([slug, copy]) => ({ name: copy.t, url: `${BASE_URL}/${locale}/services/${slug}`, description: copy.md })))) }} />
      <h2 className="svc__h2">{ui.all}</h2>
      <ul className="svc-index">
        {services.map(([slug, copy]) => (
          <li key={slug}>
            <a href={`/${locale}/services/${slug}`}>
              <h3>{copy.t}</h3>
              {ENTRY_PRICES[slug] && <span>{ui.from(ENTRY_PRICES[slug].amount.toLocaleString("en-US"))}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
