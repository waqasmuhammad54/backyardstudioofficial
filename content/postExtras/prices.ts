import type { Locale } from "@/lib/hreflang";

/**
 * The published packages, worded for the translated articles.
 * /pricing is the reference: change a figure there first, then here.
 * scripts/check-prices.mjs compares these amounts with /pricing data.
 */
export type PriceKey =
  | "weddingPhoto" | "weddingFilm" | "weddingTop" | "session" | "headshot" | "eventHalf" | "eventDay" | "eventLarge"
  | "contentHalf" | "contentDay" | "contentMonth" | "food" | "product" | "fashion" | "property" | "hotel"
  | "corporate" | "testimonial" | "brandFilm" | "dvc" | "tv" | "youtube" | "podcast" | "edit" | "live";

export const PACKAGE_AMOUNTS: Record<PriceKey, number> = {
  weddingPhoto: 3500, weddingFilm: 7500, weddingTop: 65000, session: 1500, headshot: 500, eventHalf: 2500, eventDay: 7500, eventLarge: 20000,
  contentHalf: 2500, contentDay: 5500, contentMonth: 8000, food: 1500, product: 150, fashion: 1950, property: 800, hotel: 8000,
  corporate: 5000, testimonial: 3500, brandFilm: 15000, dvc: 15000, tv: 45000, youtube: 3500, podcast: 4000, edit: 800, live: 20000,
};

export const PACKAGE_TEXT: Record<Locale, Record<PriceKey, [string, string]>> = {
  ar: {
    weddingPhoto: ["زفاف: صور فقط", "ثلاث ساعات تغطية"], weddingFilm: ["زفاف: صور وفيديو", "باقة Essential"], weddingTop: ["باقة الزفاف Platinum", "أعلى باقة منشورة"],
    session: ["جلسة تصوير", "عائلة أو أزواج أو مناسبة"], headshot: ["صورة رسمية", "للشخص، والفرق بسعر خاص"],
    eventHalf: ["فعالية نصف يوم", "4 ساعات، مصور صور أو فيديو"], eventDay: ["فعالية يوم كامل", "8 ساعات، صور وفيديو"], eventLarge: ["فعالية كبرى", "فريق متعدد الكاميرات"],
    contentHalf: ["نصف يوم محتوى", "3 إلى 4 ريلز و20 إلى 30 صورة"], contentDay: ["يوم محتوى كامل", "6 إلى 8 ريلز و50 إلى 80 صورة"], contentMonth: ["باقة شهرية", "يوما تصوير و12 إلى 16 ريلز"],
    food: ["تصوير طعام", "للجلسة"], product: ["تصوير منتجات", "للصورة الجاهزة"], fashion: ["تصوير أزياء", "للجلسة"], property: ["تصوير عقار", "للعقار الواحد"], hotel: ["تصوير فندق", "للمنشأة"],
    corporate: ["فيلم شركة", "موقع تصوير واحد"], testimonial: ["شهادة عميل", "للفيديو"], brandFilm: ["فيلم علامة تجارية", "بإخراج فني"], dvc: ["إعلان رقمي", "يوم تصوير واحد"], tv: ["إعلان تلفزيوني", "2 إلى 3 أيام تصوير"],
    youtube: ["فيديو يوتيوب", "مع المونتاج"], podcast: ["حلقة بودكاست", "2 إلى 4 كاميرات"], edit: ["مونتاج فقط", "للفيديو"], live: ["بث مباشر", "بعدة كاميرات"],
  },
  ru: {
    weddingPhoto: ["Свадьба, только фото", "до трёх часов съёмки"], weddingFilm: ["Свадьба, фото и видео", "пакет Essential"], weddingTop: ["Свадебный пакет Platinum", "самый полный пакет"],
    session: ["Фотосессия", "семья, пара или праздник"], headshot: ["Деловой портрет", "за человека, для команд отдельная цена"],
    eventHalf: ["Мероприятие, полдня", "4 часа, фотограф или видеограф"], eventDay: ["Мероприятие, полный день", "8 часов, фото и видео"], eventLarge: ["Крупное событие", "команда с несколькими камерами"],
    contentHalf: ["Контент, полдня", "3–4 Reels и 20–30 фото"], contentDay: ["Контент, полный день", "6–8 Reels и 50–80 фото"], contentMonth: ["Месячный пакет", "2 съёмочных дня, 12–16 Reels"],
    food: ["Фуд-съёмка", "за съёмку"], product: ["Предметная съёмка", "за готовое изображение"], fashion: ["Фэшн-съёмка", "за съёмку"], property: ["Фото недвижимости", "за объект"], hotel: ["Съёмка отеля", "за объект"],
    corporate: ["Корпоративный фильм", "одна локация"], testimonial: ["Видеоотзыв", "за ролик"], brandFilm: ["Имиджевый фильм", "с режиссурой"], dvc: ["Цифровая реклама", "один съёмочный день"], tv: ["ТВ-реклама", "2–3 съёмочных дня"],
    youtube: ["Видео для YouTube", "с монтажом"], podcast: ["Выпуск подкаста", "2–4 камеры"], edit: ["Только монтаж", "за ролик"], live: ["Прямая трансляция", "несколько камер"],
  },
  zh: {
    weddingPhoto: ["婚礼仅照片", "三小时跟拍"], weddingFilm: ["婚礼照片加影片", "Essential 套餐"], weddingTop: ["Platinum 婚礼套餐", "最高档套餐"],
    session: ["写真拍摄", "家庭、情侣或庆祝活动"], headshot: ["职业形象照", "每人，团队另议"],
    eventHalf: ["活动半天", "4 小时，摄影或摄像"], eventDay: ["活动全天", "8 小时，照片加视频"], eventLarge: ["大型活动", "多机位团队"],
    contentHalf: ["内容拍摄半天", "3 至 4 条短视频和 20 至 30 张照片"], contentDay: ["内容拍摄全天", "6 至 8 条短视频和 50 至 80 张照片"], contentMonth: ["月度套餐", "两天拍摄，12 至 16 条短视频"],
    food: ["美食摄影", "每次拍摄"], product: ["产品摄影", "每张成片"], fashion: ["时尚摄影", "每次拍摄"], property: ["房产照片", "每套"], hotel: ["酒店摄影", "每家"],
    corporate: ["企业宣传片", "单一地点"], testimonial: ["客户证言视频", "每支"], brandFilm: ["品牌形象片", "含导演统筹"], dvc: ["数字广告片", "一天拍摄"], tv: ["电视广告", "2 至 3 天拍摄"],
    youtube: ["YouTube 视频", "含剪辑"], podcast: ["视频播客", "2 至 4 机位"], edit: ["仅剪辑", "每支视频"], live: ["多机位直播", "每场"],
  },
};

type Group = "wedding" | "session" | "headshot" | "event" | "content" | "food" | "product" | "fashion" | "property" | "corporate" | "video" | "clip" | "birthday" | "personal" | "engagement" | "sport";

const GROUPS: Record<Group, PriceKey[]> = {
  wedding: ["weddingPhoto", "weddingFilm", "weddingTop"],
  session: ["session"],
  headshot: ["headshot", "session"],
  event: ["eventHalf", "eventDay", "eventLarge"],
  content: ["contentHalf", "contentDay", "contentMonth"],
  food: ["food", "contentHalf"],
  product: ["product", "contentHalf"],
  fashion: ["fashion", "contentHalf"],
  property: ["property", "contentHalf", "hotel"],
  corporate: ["corporate", "testimonial", "brandFilm"],
  video: ["edit", "contentHalf", "eventHalf", "testimonial", "youtube", "podcast", "corporate", "dvc", "tv"],
  clip: ["dvc", "edit"],
  birthday: ["session", "eventHalf"],
  personal: ["headshot", "session", "contentHalf"],
  engagement: ["session", "eventHalf"],
  sport: ["session", "eventHalf", "live"],
};

const POST_GROUP: Record<string, Group> = {
  "asear-tasswirvideo-dubai-2026": "video", "asear-video-sharkati-dubai-2026": "corporate", "baqat-taswir-zifaf-dubai-asaar-2026": "wedding", "intaj-klip-musiqi-dubai-2026": "clip",
  "musawir-eid-milad-dubai-2026": "birthday", "musawir-khetuba-ihtirafiya-dubai-2026": "engagement", "sani-muhtawa-shbaka-ijtimaia-dubai-2026": "content", "tasjil-video-faaliyat-dubai-2026": "event",
  "taswir-afraah-arabiya-dubai-2026": "wedding", "taswir-aqariya-dubai-2026": "property", "taswir-aris-hindi-dubai-2026": "wedding", "taswir-atfal-dubai-2026": "session", "taswir-atfal-ihtirafiya-dubai-2026": "session",
  "taswir-atfal-mawludeen-dubai-2026": "session", "taswir-brand-shakhsi-dubai-2026": "personal", "taswir-haml-dubai-2026": "session", "taswir-headshot-mihni-dubai-2026": "headshot", "taswir-intaj-dubai-2026": "product",
  "taswir-khetuba-dubai-2026": "engagement", "taswir-mataam-ihtirafi-dubai-2026": "food", "taswir-mawaalid-dubai-2026": "birthday", "taswir-moda-ihtirafiya-dubai-2026": "fashion", "taswir-muatamart-dubai-2026": "event",
  "taswir-muntajat-tijaria-dubai-2026": "product", "taswir-nikah-dubai-2026": "wedding", "taswir-nisa-dubai-2026": "session", "taswir-riyadi-dubai-2026": "sport", "taswir-taaam-dubai-2026": "food", "taswir-uslub-hayat-dubai-2026": "personal",
  "taswir-zifaf-arabi-dubai-2026": "wedding", "taswir-zifaf-emirati-dubai-2026": "wedding", "taswir-zifaf-hindi-dubai-2026": "wedding", "taswir-zifaf-wajiha-dubai-2026": "wedding", "taswirafidiyat-dubai-2026": "event",
  "taswiremolak-dubai-2026": "property", "taswirzifaf-dubai-2026": "wedding", "video-sharikaat-dubai-2026": "corporate",
  "arabskaya-svadba-fotografiya-dubai-2026": "wedding", "detskiy-fotograf-dubai-2026": "session", "fashion-fotografiya-dubai-2026": "fashion", "fotograf-na-den-rozhdeniya-dubai-2026": "birthday", "fotograf-na-pomolvku-dubai-2026": "engagement",
  "fotograf-novorozhdennykh-dubai-2026": "session", "fotograf-para-dubai-2026": "session", "fotografiya-beremennosti-dubai-2026": "session", "fotografiya-detey-dubai-2026": "session", "fotografiya-edy-dubai-2026": "food",
  "fotografiya-nedvizhimosti-dubai-2026": "property", "fotografiya-restoranov-dubai-2026": "food", "fotografiya-tovarov-dubai-2026": "product", "fotosessiya-beremennosti-dubai-2026": "session", "fotosessiya-novorozhdennykh-dubai-2026": "session",
  "fotosyomka-feropriiatiy-dubai-2026": "event", "headshot-fotografiya-dubai-2026": "headshot", "indiyskaya-svadba-fotografiya-dubai-2026": "wedding", "korporativnoe-video-dubai-2026": "corporate", "kreator-kontenta-sotssetey-dubai-2026": "content",
  "layfstayl-fotografiya-dubai-2026": "personal", "nikah-fotografiya-dubai-2026": "wedding", "personal-brending-fotografiya-dubai-2026": "personal", "predsvadebnaya-fotosessiya-dubai-2026": "session", "rily-socsietey-dubai-2026": "content",
  "semeinaya-fotosessiya-dubai-2026": "session", "semka-nedvizhimosti-dubai-2026": "property", "sportivnyi-fotograf-dubai-2026": "sport", "stoimost-videosemki-dubai-2026": "video", "svadebnyi-fotograf-abu-dhabi-2026": "wedding",
  "svadebnyi-fotograf-dubai-2026": "wedding", "svadebnyi-fotograf-indiyskaya-svadba-dubai-2026": "wedding", "vyezdnaya-svadba-dubai-2026": "wedding",
  "chanpin-sheying-dubai-2026": "product", "fangchan-paizhao-dubai-2026": "property", "hunli-sheying-dubai-2026": "wedding", "huodong-paizhao-dubai-2026": "event", "meishi-paizhao-dubai-2026": "food", "qiye-shipin-dubai-2026": "corporate",
  "qiye-shipin-zhizuo-dubai-2026": "corporate", "shejiao-meiti-neirong-dubai-2026": "content",
};

export function packagesFor(slug: string): PriceKey[] {
  const group = POST_GROUP[slug];
  return group ? GROUPS[group] : [];
}
