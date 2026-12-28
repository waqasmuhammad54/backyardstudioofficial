import WorkGrid from "@/components/shared/WorkGrid";
import { ENTRY_PRICES } from "@/lib/prices";
import { HOME_WORK, WORK, type WorkItem } from "@/lib/work";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_EXTRACTS, GOOGLE_REVIEWS_URL } from "@/lib/googleReviews";
import { waLink } from "@/lib/whatsapp";

export type Locale = "ar" | "ru" | "zh";

const HEADING = {
  fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
  fontWeight: 700,
  lineHeight: 1.2,
  color: "var(--cream)",
} as const;

/* ── Prices ─────────────────────────────────────────────────────────── */

const PRICE_COPY: Record<Locale, {
  heading: string; intro: string; currency: (amount: string) => string; all: string;
  rows: { slug: string; name: string; desc: string; unit: string }[];
}> = {
  ar: {
    heading: "كم تبلغ التكلفة؟",
    intro: "أسعار البداية لأكثر خدماتنا طلباً، غير شاملة ضريبة القيمة المضافة. الأسعار نفسها في جميع الإمارات، وعرض السعر يوضح كل بند على حدة.",
    currency: (a) => `${a} درهم`,
    all: "جميع الباقات والأسعار",
    rows: [
      { slug: "reels", name: "ريلز ومحتوى التواصل الاجتماعي", desc: "من 3 إلى 4 مقاطع ريلز و20 إلى 30 صورة معدّلة من جلسة واحدة.", unit: "نصف يوم تصوير" },
      { slug: "event-videography", name: "تغطية الفعاليات", desc: "مؤتمرات وإطلاقات وحفلات ومناسبات خاصة، صور أو فيديو.", unit: "نصف يوم" },
      { slug: "wedding-photography", name: "حفلات الزفاف", desc: "تصوير فوتوغرافي فقط، أو صور وفيديو معاً من 7,500 درهم.", unit: "صور فقط، 3 ساعات" },
      { slug: "corporate-films", name: "الأفلام المؤسسية", desc: "أفلام تعريفية ومقابلات ومحتوى داخلي للشركات.", unit: "للفيلم" },
      { slug: "dvcs", name: "الإعلانات التجارية", desc: "إعلانات رقمية مكتوبة، والإعلانات التلفزيونية من 45,000 درهم.", unit: "للإعلان" },
      { slug: "podcast", name: "بودكاست الفيديو", desc: "تصوير بعدة كاميرات ومونتاج كامل ومقاطع قصيرة.", unit: "للحلقة" },
      { slug: "product-shoots", name: "تصوير المنتجات", desc: "صور بخلفية بيضاء وصور استخدام جاهزة لمتجرك.", unit: "للصورة" },
      { slug: "real-estate", name: "تصوير العقارات", desc: "صور للإعلانات العقارية، والفيديو يُسعّر حسب العقار.", unit: "للعقار" },
    ],
  },
  ru: {
    heading: "Сколько это стоит",
    intro: "Стартовые цены на самые востребованные услуги, без НДС. Они одинаковы во всех эмиратах, а в смете каждая позиция указана отдельно.",
    currency: (a) => `${a.replace(/,/g, " ")} AED`,
    all: "Все пакеты и цены",
    rows: [
      { slug: "reels", name: "Reels и контент для соцсетей", desc: "3–4 готовых ролика и 20–30 обработанных фото за одну съёмку.", unit: "полдня съёмки" },
      { slug: "event-videography", name: "Съёмка мероприятий", desc: "Конференции, презентации, гала-ужины и частные события, фото или видео.", unit: "полдня" },
      { slug: "wedding-photography", name: "Свадьбы", desc: "Только фото или фото и фильм вместе от 7 500 AED.", unit: "только фото, 3 часа" },
      { slug: "corporate-films", name: "Корпоративные фильмы", desc: "Фильм о компании, интервью, обучающие и внутренние видео.", unit: "за фильм" },
      { slug: "dvcs", name: "Рекламные ролики", desc: "Цифровая реклама по сценарию. ТВ-реклама от 45 000 AED.", unit: "за ролик" },
      { slug: "podcast", name: "Видеоподкасты", desc: "Съёмка на несколько камер, полный монтаж и короткие клипы.", unit: "за выпуск" },
      { slug: "product-shoots", name: "Предметная съёмка", desc: "Фото на белом фоне и в интерьере, готовые для магазина.", unit: "за изображение" },
      { slug: "real-estate", name: "Съёмка недвижимости", desc: "Фото для объявлений. Видео рассчитывается по объекту.", unit: "за объект" },
    ],
  },
  zh: {
    heading: "价格一览",
    intro: "以下是最常预订服务的起步价，不含增值税。七个酋长国价格一致，报价单会逐项列明。",
    currency: (a) => `${a} 迪拉姆`,
    all: "查看全部套餐与价格",
    rows: [
      { slug: "reels", name: "Reels 与社交媒体内容", desc: "一次拍摄交付 3 至 4 条短视频和 20 至 30 张精修照片。", unit: "半天拍摄" },
      { slug: "event-videography", name: "活动拍摄", desc: "会议、发布会、晚宴和私人活动，照片或视频。", unit: "半天" },
      { slug: "wedding-photography", name: "婚礼", desc: "可只拍照片，照片加影片套餐 7,500 迪拉姆起。", unit: "仅照片，3 小时" },
      { slug: "corporate-films", name: "企业影片", desc: "公司介绍、人物访谈和内部培训影片。", unit: "每部" },
      { slug: "dvcs", name: "广告片", desc: "有脚本的数字广告。电视广告 45,000 迪拉姆起。", unit: "每支" },
      { slug: "podcast", name: "视频播客", desc: "多机位录制、完整剪辑和短视频片段。", unit: "每集" },
      { slug: "product-shoots", name: "产品摄影", desc: "白底图和场景图，精修后可直接上架。", unit: "每张" },
      { slug: "real-estate", name: "房产摄影", desc: "房源照片。视频按房产单独报价。", unit: "每套" },
    ],
  },
};

export function LocalizedRateCard({ locale }: { locale: Locale }) {
  const copy = PRICE_COPY[locale];
  return (
    <section id="prices" className="section-pad" style={{ background: "#0a0a0a" }}>
      <div className="container-xl">
        <h2 style={HEADING}>{copy.heading}</h2>
        <p className="lead mt-4 mb-10">{copy.intro}</p>
        <ul className="rate-card" role="list">
          {copy.rows.map((row) => (
            <li key={row.slug}>
              {/* The six emirate wedding pages and /wedding-photography are English only */}
              <a href={row.slug === "wedding-photography" ? `/${locale}/pricing` : `/${locale}/services/${row.slug}`}>
                <span className="rate-card__name">{row.name}</span>
                <span className="rate-card__price" style={{ fontFamily: "inherit", fontSize: "1.25rem", fontWeight: 700, letterSpacing: 0 }}>
                  {copy.currency(ENTRY_PRICES[row.slug].amount.toLocaleString("en-US"))}
                </span>
                <span className="rate-card__desc">{row.desc}</span>
                <span className="rate-card__unit">{row.unit}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={`/${locale}/pricing`} className="mt-8 inline-block text-base font-semibold underline underline-offset-4" style={{ color: "var(--gold-light)" }}>{copy.all}</a>
      </div>
    </section>
  );
}

/* ── Films ──────────────────────────────────────────────────────────── */

const WORK_COPY: Record<Locale, { heading: string; intro: string; play: string; close: string; sound: string; kinds: Record<string, string>; notes: Record<string, string>; titles: Record<string, string> }> = {
  ar: {
    heading: "شاهد أعمالنا",
    intro: "كل ما يظهر هنا من تصويرنا ومنشور على قنواتنا. اضغط على أي فيلم لمشاهدته.",
    play: "تشغيل", close: "إغلاق الفيديو",
    sound: "شاهده مع الصوت على إنستغرام",
    titles: { "before-after": "قبل وبعد", "wedding-film": "فيلم زفاف", "couple-film": "جلسة تصوير ثنائي", "fashion-film": "جلسة أزياء", "corporate-gala": "حفل شركات", "restaurant-bts": "تصوير مطعم", "marina-holiday-home": "شقة عطلات في المارينا", "show-jumping": "قفز الحواجز ليلاً", "corporate-training": "ورشة السلامة في العمل", "on-location": "في موقع التصوير", "apartment-tour": "شقة مفروشة", showreel: "العرض التعريفي للاستوديو", dubai: "دبي" },
    kinds: { "before-after": "ريلز ديكور", "wedding-film": "حفلات زفاف", "couple-film": "ما قبل الزفاف", "fashion-film": "فيلم أزياء", "corporate-gala": "أبرز لقطات فعالية", "restaurant-bts": "ريلز طعام وكواليس", "marina-holiday-home": "جولة عقارية", "show-jumping": "ريلز فروسية", "corporate-training": "فيلم تدريب مؤسسي", "on-location": "كواليس", "apartment-tour": "جولة عقارية", showreel: "فعاليات وشركات وأسلوب حياة", "total-parco": "إعلان رقمي", sadpara: "فيلم وثائقي قصير", dubai: "فيلم وجهة سياحية", "pro-fitness": "ريلز نادٍ رياضي", "dking-combat": "تعاون رياضي", echoes: "لقطات وثائقية", "golden-temple": "فيلم سفر" },
    notes: { showreel: "46 ثانية من أعمالنا في الإمارات." },
  },
  ru: {
    heading: "Наши фильмы",
    intro: "Здесь только наши собственные съёмки, опубликованные на наших каналах. Нажмите на любой фильм, чтобы посмотреть.",
    play: "Смотреть", close: "Закрыть видео",
    sound: "Смотреть со звуком в Instagram",
    titles: { "before-after": "До и после", "wedding-film": "Свадебный фильм", "couple-film": "Съёмка пары", "fashion-film": "Модная съёмка", "corporate-gala": "Корпоративный гала-вечер", "restaurant-bts": "Съёмка ресторана", "marina-holiday-home": "Апартаменты в Марине", "show-jumping": "Ночной конкур", "corporate-training": "Тренинг по безопасности", "on-location": "На площадке", "apartment-tour": "Апартаменты с дизайном", showreel: "Шоурил студии", dubai: "Дубай" },
    kinds: { "before-after": "Интерьерный ролик", "wedding-film": "Свадьбы", "couple-film": "Love story", "fashion-film": "Fashion-фильм", "corporate-gala": "Хайлайт мероприятия", "restaurant-bts": "Food-ролик и бэкстейдж", "marina-holiday-home": "Видеотур", "show-jumping": "Конный спорт, Reels", "corporate-training": "Корпоративный учебный фильм", "on-location": "Бэкстейдж", "apartment-tour": "Видеотур", showreel: "Мероприятия, бизнес, лайфстайл", "total-parco": "Рекламный ролик", sadpara: "Короткий документальный фильм", dubai: "Фильм о городе", "pro-fitness": "Reels для фитнес-клуба", "dking-combat": "Спортивная коллаборация", echoes: "Наблюдательная съёмка", "golden-temple": "Тревел-фильм" },
    notes: { showreel: "46 секунд из наших съёмок в ОАЭ." },
  },
  zh: {
    heading: "我们的影片",
    intro: "这里全部是我们自己拍摄并公开发布的作品，点击即可播放。",
    play: "播放", close: "关闭视频",
    sound: "在 Instagram 上观看有声版",
    titles: { "before-after": "改造前后", "wedding-film": "婚礼影片", "couple-film": "情侣拍摄", "fashion-film": "时尚拍摄", "corporate-gala": "企业晚宴", "restaurant-bts": "餐厅拍摄", "marina-holiday-home": "码头度假公寓", "show-jumping": "夜间马术障碍赛", "corporate-training": "职场安全培训", "on-location": "拍摄现场", "apartment-tour": "精装公寓", showreel: "工作室作品集锦", dubai: "迪拜" },
    kinds: { "before-after": "室内短视频", "wedding-film": "婚礼", "couple-film": "婚前影片", "fashion-film": "时尚影片", "corporate-gala": "活动精华", "restaurant-bts": "美食短视频与幕后", "marina-holiday-home": "房产导览", "show-jumping": "马术短视频", "corporate-training": "企业培训影片", "on-location": "幕后花絮", "apartment-tour": "房产导览", showreel: "活动、企业、生活方式", "total-parco": "数字广告", sadpara: "纪录短片", dubai: "目的地影片", "pro-fitness": "健身短视频", "dking-combat": "体育合作", echoes: "纪实素材", "golden-temple": "旅行影片" },
    notes: { showreel: "46 秒，来自我们在阿联酋的拍摄。" },
  },
};

/** Film tiles with their titles and labels in the visitor's language. */
export function localizeWork(items: WorkItem[], locale: Locale) {
  const copy = WORK_COPY[locale];
  return items.map((item) => ({
    ...item,
    title: copy.titles[item.id] ?? item.title,
    kind: copy.kinds[item.id] ?? item.kind,
    note: copy.notes[item.id] ?? copy.kinds[item.id] ?? "",
    length: item.length === "Short" ? "Shorts" : item.length,
    play: copy.play,
    close: copy.close,
    sound: copy.sound,
  }));
}

export function LocalizedWork({ locale, heading = true }: { locale: Locale; heading?: boolean }) {
  const copy = WORK_COPY[locale];
  const items = localizeWork(heading ? HOME_WORK : WORK, locale);
  return (
    <section id="work" className="section-pad" style={{ background: "#111" }}>
      <div className="container-xl">
        {heading && <h2 style={HEADING}>{copy.heading}</h2>}
        <p className="lead mt-4 mb-8">{copy.intro}</p>
        <WorkGrid items={items} playLabel={copy.play} closeLabel={copy.close} soundLabel={copy.sound} />
      </div>
    </section>
  );
}

/* ── Reviews ────────────────────────────────────────────────────────── */

const REVIEW_COPY: Record<Locale, { heading: string; rating: string; note: string; link: string; label: string; cta: string; wa: string }> = {
  ar: { heading: "آراء العملاء على Google", rating: `${GOOGLE_RATING} من ${GOOGLE_REVIEW_COUNT} تقييمات`, note: "مقتطفات بلغتها الأصلية. تم التحقق في 28 ديسمبر 2026.", link: "اقرأ التقييمات على Google", label: "تقييم على Google", cta: "تواصل معنا عبر واتساب", wa: "مرحباً باكيارد ستوديو، أرغب في عرض سعر." },
  ru: { heading: "Отзывы клиентов в Google", rating: `${GOOGLE_RATING} на основе ${GOOGLE_REVIEW_COUNT} отзывов`, note: "Фрагменты на языке оригинала. Проверено 28 декабря 2026 года.", link: "Читать отзывы в Google", label: "Отзыв в Google", cta: "Написать в WhatsApp", wa: "Здравствуйте, Backyard Studio! Хочу узнать стоимость съёмки." },
  zh: { heading: "Google 客户评价", rating: `${GOOGLE_RATING} 分，共 ${GOOGLE_REVIEW_COUNT} 条评价`, note: "以下为原文摘录，2026 年 12 月 28 日核对。", link: "在 Google 上查看", label: "Google 评价", cta: "通过 WhatsApp 联系", wa: "您好 Backyard Studio，我想咨询报价。" },
};

export function LocalizedReviews({ locale, as: Tag = "h2" }: { locale: Locale; as?: "h1" | "h2" }) {
  const copy = REVIEW_COPY[locale];
  return (
    <section id="reviews" className="section-pad" style={{ background: "#0a0a0a" }}>
      <div className="container-xl grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Tag style={HEADING}>{copy.heading}</Tag>
          <p className="mt-5 text-lg font-semibold" style={{ color: "var(--cream)" }}>
            <span aria-hidden="true" style={{ color: "var(--gold)" }}>★★★★★ </span>{copy.rating}
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--silver)" }}>{copy.note}</p>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-base font-semibold">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>{copy.link}</a>
            <a href={waLink(copy.wa)} target="_blank" rel="noreferrer" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>{copy.cta}</a>
          </p>
        </div>
        <ul role="list">
          {GOOGLE_REVIEW_EXTRACTS.map((quote) => (
            <li key={quote} className="border-t py-6 first:border-t-0 first:pt-0" style={{ borderColor: "var(--border)" }}>
              <blockquote lang="en" dir="ltr" className="text-lg leading-relaxed md:text-xl" style={{ color: "var(--cream)" }}>&ldquo;{quote}&rdquo;</blockquote>
              <p className="mt-2 text-sm" style={{ color: "var(--silver)" }}>{copy.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
