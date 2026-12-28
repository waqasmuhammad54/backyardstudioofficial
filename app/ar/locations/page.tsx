import type { Metadata } from "next";
import { LocalizedLocations } from "@/components/shared/LocalizedSections";

export const metadata: Metadata = {
  title: "التصوير في جميع الإمارات السبع",
  description: "تصوير فيديو واحترافي في جميع الإمارات السبع. دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة وأم القيوين. بدون رسوم تنقل. عرض سعر مجاني في ساعتين.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ar/locations",
    languages: {
      "en": "https://www.backyardstudioofficial.com/locations",
      "ar": "https://www.backyardstudioofficial.com/ar/locations",
      "ru": "https://www.backyardstudioofficial.com/ru/locations",
      "zh": "https://www.backyardstudioofficial.com/zh/locations",
      "x-default": "https://www.backyardstudioofficial.com/locations",
    },
  },
  openGraph: {
    title: "تصوير فيديو في جميع الإمارات السبع | باكيارد ستوديو أوفيشيال",
    description: "تصوير فيديو وفوتوغرافي احترافي في دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة وأم القيوين. بدون رسوم تنقل. عرض سعر في ساعتين.",
    url: "https://www.backyardstudioofficial.com/ar/locations",
    locale: "ar_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "تصوير في الإمارات السبع — باكيارد ستوديو" }],
  },
};

const LOCATIONS_FAQS = [
  { q: "هل يغطي باكيارد ستوديو جميع الإمارات السبع؟", a: "نعم. يوفر باكيارد ستوديو أوفيشيال خدمات تصوير فيديو وفوتوغرافي احترافية في جميع الإمارات السبع: دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، وأم القيوين. يمكننا تجهيز فريق في أي إمارة خلال 24-48 ساعة." },
  { q: "هل هناك رسوم تنقل خارج دبي؟", a: "لا يتقاضى باكيارد ستوديو أوفيشيال رسوم تنقل للتصوير داخل الإمارات. سواء كانت مهمة التصوير في دبي أو أبوظبي أو رأس الخيمة، تشمل تكلفة الإنتاج المتفق عليها التنقل." },
 { q: "ما خدمات التصوير المتاحة في جميع أنحاء الإمارات؟", a: "نقدم كامل خدماتنا الإنتاجية في جميع الإمارات: تصوير الفعاليات، الأعراس، إعلانات DVC، محتوى إنستغرام والريلز، أفلام مؤسسية، تصوير جوي بطائرة مسيّرة ب الترخيص اللازم، فيديوهات الشهادات والإعلانات التجارية." },
];

export default function ArLocationsPage() {
  return (
    <LocalizedLocations
      locale="ar"
      title="تصوير وإنتاج فيديو في جميع إمارات الدولة"
      intro="نصوّر في الإمارات السبع بأسعار البداية نفسها. مقرنا في البرشاء بدبي، ونصل إلى أبوظبي والعين والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين. لكل إمارة أماكنها وتصاريحها، وهذه خلاصة ما تحتاج إلى معرفته قبل الحجز."
      faqs={LOCATIONS_FAQS}
    />
  );
}
