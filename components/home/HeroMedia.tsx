import HeroVideo from "@/components/home/HeroVideo";

/** Hero still plus loop. Phones get a vertical cut, unfolded phones and tablets a square one, wide screens 16:9. */
export default function HeroMedia({ alt, pauseLabel, playLabel }: { alt: string; pauseLabel?: string; playLabel?: string }) {
  return (
    <>
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet="/images/hero/hero-tall-v1.webp" width={720} height={1280} />
        <source media="(max-aspect-ratio: 5/4)" srcSet="/images/hero/hero-square-v1.webp" width={1000} height={1000} />
        {/* Already compressed for its one use, so it skips the image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero/hero-wide-v1.webp" width={1600} height={900} alt={alt} fetchPriority="high" decoding="async" className="hero__media" />
      </picture>
      <HeroVideo pauseLabel={pauseLabel} playLabel={playLabel} />
    </>
  );
}
