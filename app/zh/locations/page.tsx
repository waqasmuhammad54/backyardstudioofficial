import type { Metadata } from "next";
import { LocalizedLocations } from "@/components/shared/LocalizedSections";

export const metadata: Metadata = {
  title: "阿联酋七国拍摄服务",
  description: "覆盖阿联酋全部7个酋长国的视频和摄影服务。迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万。无出行费用。2小时免费报价。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh/locations",
    languages: {
      "en": "https://www.backyardstudioofficial.com/locations",
      "ar": "https://www.backyardstudioofficial.com/ar/locations",
      "ru": "https://www.backyardstudioofficial.com/ru/locations",
      "zh": "https://www.backyardstudioofficial.com/zh/locations",
      "x-default": "https://www.backyardstudioofficial.com/locations",
    },
  },
  openGraph: {
    title: "阿联酋全境视频制作 | Backyard Studio Official",
    description: "迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万专业视频摄影服务。无出行费用。2小时免费报价。",
    url: "https://www.backyardstudioofficial.com/zh/locations",
    locale: "zh_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "阿联酋视频制作 — Backyard Studio Official" }],
  },
};

const LOCATIONS_FAQS = [
  { q: "Backyard Studio 覆盖阿联酋全部7个酋长国吗？", a: "是的。Backyard Studio Official 在阿联酋全部7个酋长国提供专业视频和摄影服务：迪拜、阿布扎比、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万。我们可在24至48小时内将摄制团队部署至任何酋长国。" },
  { q: "迪拜以外的拍摄需要额外收取出行费用吗？", a: "不需要。Backyard Studio Official 在阿联酋境内拍摄不收取出行费用。无论拍摄地点在迪拜、阿布扎比还是哈伊马角，交通费用均已包含在制作报价中。" },
 { q: "在阿联酋全境提供哪些类型的制作服务？", a: "我们在所有酋长国提供完整的制作服务：活动摄像、婚礼摄影、DVC数字视频广告、Instagram Reels和TikTok内容、企业影片、无人机航拍、客户证言视频和广告拍摄。" },
];

export default function ZhLocationsPage() {
  return (
    <LocalizedLocations
      locale="zh"
      title="阿联酋七个酋长国摄影摄像"
      intro="我们在七个酋长国拍摄，起步价一致。基地在迪拜 Al Barsha，可前往阿布扎比、艾因、沙迦、阿治曼、哈伊马角、富查伊拉和乌姆盖万。各地的场地和许可不同，以下是预订前需要了解的要点。"
      faqs={LOCATIONS_FAQS}
    />
  );
}
