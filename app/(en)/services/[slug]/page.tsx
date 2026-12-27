import type { Metadata } from "next";
import { alternatesFor } from "@/lib/hreflang";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ArrowUpRight, ChevronDown } from "lucide-react";
import VimeoEmbed from "@/components/shared/VimeoEmbed";
import VideoProofSection from "@/components/shared/VideoProofSection";
import { ENTRY_PRICES, formatAed } from "@/lib/prices";
import AnswerSummary, { firstParagraph, firstSentence } from "@/components/shared/AnswerSummary";
import { waLink } from "@/lib/whatsapp";
import type { VIDEOS } from "@/lib/videos";
import { breadcrumbSchema, faqSchema, servicePageSchema } from "@/lib/structuredData";
import { stripBrandSuffix, withBrand } from "@/lib/seoTitle";

/**
 * Our own YouTube footage, placed on the service page it is evidence for.
 *
 * Separate from SERVICE_VIDEOS above (which is Vimeo showreel content) because
 * these carry VideoObject schema and point at a public YouTube URL that Google
 * and Bing can independently verify. Only add a slug here when the footage is
 * genuinely that service — the schema asserts it is.
 */
const SERVICE_YOUTUBE: Record<
  string,
  { key: keyof typeof VIDEOS; heading: string; lead: string }
> = {
  "event-videography": {
    key: "corporateGala",
    heading: "A corporate gala, as we filmed it",
    lead:
      "Short highlight cut from a corporate gala dinner in Dubai. Awards nights and gala dinners are the hardest brief in event videography because the lighting is designed for the room rather than the sensor, and the moments that matter happen once. This is what our coverage of one looks like.",
  },
};

// Vimeo video embeds per service slug
const SERVICE_VIDEOS: Record<string, { id: string; title: string; poster: string }> = {
  "photo-shoots":          { id: "1194038771", title: "Couple Shoots",  poster: "/images/wedding/wedding-05.webp" },
  "reels":                 { id: "1194038719", title: "Fashion Shoots", poster: "/images/creative/creative-04.webp" },
  "dvcs":                  { id: "1197640824", title: "Total PARCO commercial with Shoaib Akhtar", poster: "/images/work/total-parco-dvc.webp" },
  "tv-commercials":        { id: "1197640824", title: "Total PARCO commercial with Shoaib Akhtar", poster: "/images/work/total-parco-dvc.webp" },
  "car-commercials":       { id: "1197640824", title: "Total PARCO commercial with Shoaib Akhtar", poster: "/images/work/total-parco-dvc.webp" },
  "documentary":           { id: "1195316550", title: "Sadpara, documentary short", poster: "/images/work/sadpara-documentary.webp" },
  "travel-lifestyle":      { id: "1197642715", title: "Dubai destination film", poster: "/images/work/dubai-destination.webp" },
  "social-media-content":  { id: "1194038719", title: "Fashion Shoots", poster: "/images/creative/creative-04.webp" },
};

// Map slug -> real hero + gallery images
const SERVICE_IMAGES: Record<string, { hero: string; gallery: string[] }> = {
  "same-day-reels": {
    hero: "/images/work/showreel.webp",
    gallery: [],
  },
  "live-streaming": {
    hero: "/images/work/showreel.webp",
    gallery: ["/images/events/event-02.webp", "/images/events/event-04.webp", "/images/events/event-01.webp", "/images/events/event-06.webp"],
  },
  "event-video-editing": {
    hero: "/images/events/event-03.webp",
    gallery: ["/images/events/event-01.webp", "/images/events/event-05.webp", "/images/events/event-06.webp"],
  },
  "dvcs": {
    hero: "/images/work/total-parco-dvc.webp",
    gallery: ["/images/creative/creative-05.webp", "/images/creative/creative-13.webp", "/images/creative/creative-10.webp", "/images/creative/creative-01.webp"],
  },
  "reels": {
    hero: "/images/creative/creative-13.webp",
    gallery: ["/images/creative/creative-24.webp", "/images/creative/creative-04.webp", "/images/creative/creative-10.webp", "/images/creative/creative-05.webp"],
  },
  "photo-shoots": {
    hero: "/images/creative/creative-04.webp",
    gallery: ["/images/wedding/wedding-06.webp", "/images/products/product-03.webp", "/images/creative/creative-13.webp", "/images/wedding/wedding-16.webp", "/images/products/product-01.webp", "/images/creative/creative-10.webp"],
  },
  "social-media-content": {
    hero: "/images/creative/creative-05.webp",
    gallery: ["/images/creative/creative-01.webp", "/images/creative/creative-04.webp", "/images/creative/creative-13.webp", "/images/creative/creative-24.webp"],
  },
  "testimonial-videos": {
    hero: "/images/events/event-04.webp",
    gallery: ["/images/events/event-01.webp", "/images/events/event-02.webp", "/images/events/event-06.webp"],
  },
  "ads-shooting": {
    hero: "/images/events/event-02.webp",
    gallery: ["/images/creative/creative-04.webp", "/images/products/product-03.webp", "/images/events/event-03.webp", "/images/creative/creative-13.webp"],
  },
  "aerial-drone": {
    hero: "/images/wedding/wedding-06.webp",
    gallery: ["/images/wedding/wedding-02.webp", "/images/wedding/wedding-16.webp"],
  },
  "corporate-films": {
    hero: "/images/events/event-05.webp",
    gallery: ["/images/events/event-01.webp", "/images/events/event-06.webp", "/images/events/event-03.webp"],
  },
  "social-media-shoots": {
    hero: "/images/creative/creative-05.webp",
    gallery: ["/images/creative/creative-01.webp", "/images/creative/creative-13.webp", "/images/creative/creative-24.webp", "/images/creative/creative-04.webp"],
  },
  "automotive": {
    hero: "/images/events/event-02.webp",
    gallery: ["/images/creative/creative-04.webp", "/images/events/event-03.webp", "/images/creative/creative-10.webp"],
  },
  "real-estate": {
    hero: "/images/events/event-05.webp",
    gallery: ["/images/events/event-01.webp", "/images/creative/creative-13.webp", "/images/wedding/wedding-06.webp"],
  },
  "corporate-videography": {
    hero: "/images/events/event-01.webp",
    gallery: ["/images/events/event-05.webp", "/images/events/event-03.webp", "/images/events/event-06.webp"],
  },
  "podcast": {
    hero: "/images/events/event-04.webp",
    gallery: ["/images/events/event-02.webp", "/images/creative/creative-01.webp"],
  },
  "youtube-content": {
    hero: "/images/creative/creative-01.webp",
    gallery: ["/images/creative/creative-04.webp", "/images/creative/creative-05.webp", "/images/creative/creative-13.webp"],
  },
  "event-videography": {
    hero: "/images/work/showreel.webp",
    gallery: ["/images/events/event-02.webp", "/images/events/event-03.webp", "/images/events/event-05.webp", "/images/events/event-06.webp"],
  },
  "food": {
    hero: "/images/products/product-03.webp",
    gallery: ["/images/products/product-01.webp", "/images/creative/creative-13.webp", "/images/creative/creative-04.webp"],
  },
  "product-shoots": {
    hero: "/images/products/product-01.webp",
    gallery: ["/images/products/product-03.webp", "/images/creative/creative-04.webp", "/images/creative/creative-10.webp"],
  },
  "fashion-shoots": {
    hero: "/images/creative/creative-13.webp",
    gallery: ["/images/creative/creative-24.webp", "/images/creative/creative-04.webp", "/images/creative/creative-10.webp", "/images/creative/creative-05.webp"],
  },
  "travel-lifestyle": {
    hero: "/images/work/dubai-destination.webp",
    gallery: ["/images/wedding/wedding-02.webp", "/images/events/event-05.webp", "/images/creative/creative-05.webp"],
  },
  "tv-commercials": {
    hero: "/images/work/total-parco-dvc.webp",
    gallery: ["/images/creative/creative-05.webp", "/images/events/event-02.webp", "/images/creative/creative-13.webp"],
  },
  "car-commercials": {
    hero: "/images/work/total-parco-dvc.webp",
    gallery: [],
  },
  "corporate-brand-films": {
    hero: "/images/events/event-01.webp",
    gallery: ["/images/events/event-05.webp", "/images/events/event-06.webp", "/images/events/event-03.webp"],
  },
  "documentary": {
    hero: "/images/work/sadpara-documentary.webp",
    gallery: ["/images/events/event-01.webp", "/images/creative/creative-01.webp", "/images/events/event-06.webp"],
  },
  "hotel-photography": {
    hero: "/images/wedding/wedding-16.webp",
    gallery: ["/images/wedding/wedding-06.webp", "/images/events/event-05.webp", "/images/creative/creative-05.webp"],
  },
  "brand-events": {
    hero: "/images/work/showreel.webp",
    gallery: ["/images/events/event-01.webp", "/images/events/event-02.webp", "/images/events/event-05.webp"],
  },
  "pre-post-production": {
    hero: "/images/work/echoes-b-roll.webp",
    gallery: ["/images/creative/creative-01.webp", "/images/events/event-03.webp"],
  },
};

const DEFAULT_IMAGES = {
  hero: "/images/events/event-01.webp",
  gallery: ["/images/creative/creative-04.webp", "/images/events/event-03.webp"],
};

const SERVICE_DATA: Record<string, { title: string; description: string; includes: string[]; faqs: { q: string; a: string }[] }> = {

  /* ── ENGAGEMENT & PROPOSALS ──────────────────────────────────────────
     Written around the covert-logistics problem, because that is what
     actually distinguishes this brief from a couples shoot. Do not rewrite
     it into generic "romantic photography" copy. No venue is named: public
     shooting rules differ per location and we are not asserting access we
     have not confirmed. */
  "engagement-photography": {
    title: "Engagement & Proposal Photography",
    description: "A proposal shoot is not a portrait session. It is a covert operation with one take, and the photography problem is almost entirely a logistics problem.\n\nThe couple shoot comes afterwards and is the easy part. The hard part is the ninety seconds before and after the question: the photographer has to be in position with a clear line of sight, far enough away not to give the surprise away, close enough that the frame is not a distant speck, and already shooting before anything happens. There is no rehearsal and no second attempt.\n\nSo we plan proposals the way we plan a live event. We agree a precise signal in advance — a phrase, a gesture, a pin drop — so nobody is guessing. We scout the position and the fallback position, because the spot you picked may be occupied by a tour group on the day. We work out the light for the exact time you have chosen, which in the UAE matters enormously: an outdoor proposal at 4pm in July and the same proposal at 6pm in January are completely different photographic problems. And we plan the reveal, because the best frames usually come in the minute after the yes, when nobody is performing any more.\n\nAfter the moment, we move into a proper engagement session while the two of you are still in the state the photographs want to catch. That is typically thirty to sixty minutes, and it is where most of the images you will actually print come from.\n\nWe also shoot straightforward engagement sessions with no surprise element — couples who are already engaged and want the portraits, families who want a formal engagement announcement, and couples shooting before a wedding abroad.\n\nPricing starts at AED 1,500 for a single-photographer session. A hidden proposal with a second shooter, a scouted location and a same-evening preview set costs more, and every quote is itemised before you book.",
    includes: [
      "Pre-agreed signal and timing plan so the surprise is not given away",
      "Location scout plus a fallback position in case the spot is occupied",
      "Covert shooting position from the approach through to the reveal",
      "Engagement portrait session immediately after the moment",
      "Fast preview set the same evening, so you can share it that night",
      "Full edited gallery within 48 hours",
      "Second shooter available for wider coverage and reaction angles",
      "Optional video coverage of the proposal itself",
    ],
    faqs: [
      { q: "How do you photograph a surprise proposal without being noticed?", a: "We agree a signal with you in advance, arrive early, and shoot from distance with a long lens from a position scouted beforehand. To anyone watching we look like someone photographing the view. The most common mistake is a photographer standing too close or arriving at the same time as the couple — both give it away immediately." },
      { q: "What happens if the location is crowded on the day?", a: "We scout a fallback position as standard, because this happens often at popular spots. We confirm which position we are using before you arrive, so the plan is settled rather than improvised while you are trying to stay calm." },
      { q: "What is the best time of day for a proposal shoot in Dubai?", a: "The hour before sunset, for most of the year. Light is warm and directional, and crowds are thinning. In summer the heat makes anything before late afternoon uncomfortable for everyone and visibly so in photographs. Blue hour just after sunset is beautiful but technically harder and leaves very little margin if timings slip." },
      { q: "Can you photograph the proposal and then do an engagement session?", a: "Yes, and we recommend it. The thirty to sixty minutes straight after the yes is when couples are least self-conscious, and that is usually where the images you end up framing come from. It is included in the standard proposal booking." },
      { q: "Do you cover proposals outside Dubai?", a: "Yes, across all seven emirates. Desert, mountain and coastal proposals outside Dubai are common and often better photographically because they are far less crowded. There is no travel premium within the UAE." },
      { q: "How much does proposal photography cost in Dubai?", a: "From AED 1,500 for a single photographer covering the moment plus a short couple session. Adding a second shooter for reaction angles, video coverage, or a scouted premium location increases that. We quote in writing with the line items before you commit." },
      { q: "How quickly do we get the photos?", a: "A small preview set the same evening so you can announce it that night, and the full edited gallery within 48 hours." },
      { q: "Can you shoot a proposal on a yacht, in a restaurant or at a private venue?", a: "Yes, but these need permission from the operator in advance and that is the part people forget. Many venues allow it readily and some charge a fee or restrict where a photographer can stand. Tell us the venue early and we will tell you what it needs." },
    ],
  },

  /* ── ANNIVERSARIES & VOW RENEWALS ────────────────────────────────────
     Deliberately a different brief from engagement: older couples, often
     with children present, frequently recreating existing photographs.
     The creative problem is comfort in front of a camera, not surprise. */
  "anniversary-photoshoot": {
    title: "Anniversary & Vow Renewal Photography",
    description: "Anniversary sessions are the opposite of engagement sessions in one important way: the couple has usually been photographed properly exactly once, at their wedding, and that was a long time ago.\n\nThat changes the job. People who have not been in front of a camera for ten or twenty years arrive self-conscious, often slightly reluctant, and frequently pushed into it by one partner or by their children. The first fifteen minutes of an anniversary shoot are spent getting past that, and a photographer who starts firing instructions immediately will get stiff, posed results for the whole session. We shoot these slowly and conversationally, and the usable frames start when people stop performing.\n\nThree versions of this come up repeatedly in the UAE. The first is the milestone portrait session — ten, twenty, twenty-five years — often with adult children and grandchildren included, which turns it into a family shoot with the couple at the centre. The second is recreating the wedding photographs: same poses, same framing, decades later. It is sentimental and it works, and it is worth bringing the original prints so we can match composition properly rather than approximately. The third is the vow renewal, which is a small event rather than a portrait session and is covered like one.\n\nThere is a practical UAE consideration worth planning around. Many couples here want their anniversary photographs with family who are visiting from abroad, which means the shoot is pinned to someone else's travel dates rather than to good light or good weather. Tell us that constraint early. It is workable, but it changes where we shoot and at what hour, and it is much easier to solve two weeks out than two days out.\n\nPricing starts at AED 1,500 for a couple session. Family groups, vow renewal coverage and multi-location sessions are quoted on scope.",
    includes: [
      "Unhurried session built around getting past camera self-consciousness",
      "Couple portraits plus family and multi-generation groups where wanted",
      "Recreation of original wedding photographs, matched from your prints",
      "Vow renewal ceremony coverage where the anniversary is an event",
      "Location guidance that works around visiting family's travel dates",
      "Wardrobe and timing advice before the day",
      "Full edited gallery within 48 hours",
      "Print-ready files at full resolution, not just web versions",
    ],
    faqs: [
      { q: "We have not been photographed since our wedding. Will it be awkward?", a: "For the first ten or fifteen minutes, usually yes, and that is normal. We plan for it rather than fight it: the session starts with the two of you simply walking and talking while we shoot from a distance, and the directed frames come later once that has worn off. Rushing straight into posing is what produces stiff anniversary photographs." },
      { q: "Can you recreate our original wedding photos?", a: "Yes, and it is one of the most requested anniversary sessions we shoot. Bring the original prints or scans. Matching composition properly needs the reference in hand on the day — working from memory gets you close but not close enough for the two images to sit side by side convincingly." },
      { q: "Can our children and grandchildren be in the shoot?", a: "Yes. Multi-generation anniversary sessions are common here, particularly when family have flown in. Tell us the group size in advance, because a session with eleven people needs a different location and a different amount of time than a session with two." },
      { q: "Do you cover vow renewals?", a: "Yes. A vow renewal is an event rather than a portrait session, so it is covered like one — ceremony, guests, speeches and the formal group photographs, plus a couple session before or after. These are scoped by guest count and duration." },
      { q: "What is the best time of year for an anniversary shoot in the UAE?", a: "October to April is comfortable for outdoor sessions at almost any time of day. Between June and September, outdoors realistically means the hour after sunrise or the hour before sunset, and we would otherwise suggest an indoor or studio setting. Your anniversary date is your anniversary date, so we work with it either way." },
      { q: "How much does an anniversary photoshoot cost in Dubai?", a: "From AED 1,500 for a couple session. Larger family groups, vow renewal event coverage, and sessions across two locations are quoted on scope, itemised in writing before booking." },
      { q: "Do you shoot anniversary sessions outside Dubai?", a: "Yes, across all seven emirates with no travel premium inside the UAE. Abu Dhabi, Ras Al Khaimah and Fujairah are all regularly used for anniversary sessions and are considerably quieter than central Dubai locations." },
    ],
  },

  /* ── BIRTHDAYS ───────────────────────────────────────────────────────
     Documentary coverage of an uncontrolled room, not a portrait session.
     The consent point in the FAQs is a genuine UAE operational constraint
     and a real differentiator — keep it. */
  "birthday-photography": {
    title: "Birthday & Celebration Photography",
    description: "A child's birthday party is the least controllable environment we shoot in, and treating it as a portrait session is the standard way to get it wrong.\n\nNothing waits. The candles get blown out once, usually earlier than scheduled and usually while half the adults are still in another room. The best expressions last a fraction of a second and will not be repeated for the camera. A photographer who spends the party assembling posed group shots will come away with a set of stiff portraits and no record of what the day was actually like. We shoot birthdays as documentary coverage — moving constantly, staying out of the way, and catching the cake, the reactions, the chaos and the quiet moments as they happen, with the formal family frames taken quickly in a gap rather than imposed on the event.\n\nVenue lighting is the technical problem. Most Dubai party venues — indoor play centres, hotel function rooms, private majlis spaces — are lit for atmosphere or for supervision, not for photography, and often mix several colour temperatures in one room. Shooting that badly produces the orange, noisy, slightly grim images most people recognise from party photographs. It is solvable, but it has to be handled deliberately on the day.\n\nFirst birthdays and cake smash sessions are a different job again, and calmer. These are usually scheduled in a controlled setting with proper light, around the child's nap and feed times rather than around the adults' convenience. A session timed against a tired one-year-old will not work no matter who is holding the camera, so we plan these in the window you tell us is best.\n\nAdult milestone birthdays — thirtieth, fortieth, fiftieth, and the large family celebrations that are common here — sit closer to event coverage, and are often shot alongside video.\n\nPricing starts at AED 1,500. Party coverage is quoted by duration and guest count; cake smash and first birthday sessions are quoted as studio-style sessions.",
    includes: [
      "Documentary coverage of the party as it actually happens",
      "Cake and candles covered properly — it only happens once",
      "Quick formal family and group frames without stopping the event",
      "Lighting handled for mixed-temperature indoor party venues",
      "First birthday and cake smash sessions planned around nap and feed times",
      "Adult milestone celebrations, with video coverage available",
      "Fast preview set so you can share the same evening",
      "Full edited gallery within 48 hours",
    ],
    faqs: [
      { q: "How do you handle other people's children in the photographs?", a: "We photograph the party as it happens, which inevitably includes other guests' children, and we ask the host to let parents know a photographer will be present. If any parent prefers their child is not photographed, tell us on arrival and we will work around it and exclude them at the edit. It is much easier to manage this at the start than to find out afterwards." },
      { q: "When should the photographer arrive for a birthday party?", a: "Around thirty minutes before guests, so we can cover the decorated room and the cake while everything is still intact, and test the lighting before it matters. The single most common scheduling mistake is booking coverage from the party start time, which means the setup shots never get taken." },
      { q: "What is a cake smash session and when should we book it?", a: "A cake smash is a controlled session where a one-year-old is given a cake to destroy, photographed properly with good light. Book it for the time of day your child is reliably at their best — usually after a nap and a feed. A session scheduled for adult convenience rather than the child's routine does not work, whatever the photographer does." },
      { q: "Our venue has terrible lighting. Is that a problem?", a: "It is the normal situation rather than the exception, and it is handled on the day. Most party venues mix daylight, tungsten and LED in one room, which is what produces the orange and noisy look people associate with party photos. We correct for it at the shoot rather than trying to rescue it in the edit." },
      { q: "How much does a birthday photographer cost in Dubai?", a: "From AED 1,500. Party coverage is quoted by duration and guest count, and cake smash or first birthday sessions are quoted as studio-style sessions. Video coverage alongside the photography is quoted separately." },
      { q: "Do you cover adult milestone birthdays?", a: "Yes. Thirtieth, fortieth, fiftieth and the large family celebrations common in the UAE are covered as events rather than portrait sessions, frequently with video alongside. For larger celebrations these are scoped the same way as any event booking." },
      { q: "How soon do we get the photos?", a: "A small preview set the same evening so you can share it while people are still talking about the party, and the full edited gallery within 48 hours." },
      { q: "Do you cover birthdays outside Dubai?", a: "Yes, across all seven emirates with no travel premium within the UAE." },
    ],
  },

  // Live streaming / multi-camera match coverage.
  //
  // Claims here are capability-only by owner instruction (10 Aug 2026): no
  // venue, no partner and no tournament is named anywhere on this page. Delivery
  // is a Backyard + partner arrangement, so the copy describes what is produced
  // rather than asserting who contracts or who owns the equipment. Do not add
  // stadium names, client names or "official broadcaster" style language without
  // written confirmation — same rule as the aviation wording in lib/structuredData.ts.
  "live-streaming": {
    title: "Live Streaming & Match Coverage",
    description: "Backyard Studio Official produces live multi-camera coverage across the UAE — sport, conferences, awards, product launches and religious and community events. Vision mixing, replays, lower-thirds and commentary audio are handled on site, and the programme feed goes out to YouTube, Facebook, LinkedIn, Instagram or any custom RTMP destination you nominate.\n\nSports is where live production is least forgiving. A match has no second take: the run of play dictates the cut, the scoreboard and clock have to be right, and the stream has to hold for hours without a drop. We plan for that — redundant encoders, bonded connectivity where venue internet is unreliable, and a director calling the cut live rather than an unattended camera pointed at the pitch.\n\nEvery live production is also a content production. The same feed yields the full-match archive, a highlights package, and vertical cutdowns for Instagram and TikTok — so a single fixture becomes a week of social content rather than one broadcast that disappears when the stream ends.\n\nPricing starts at AED 20,000 and moves with three things: the number of cameras and how they are switched, the crew required on site, and the delivery format — a single-camera webinar and a multi-camera match day with replays and graphics are very different productions. Every quote is itemised in writing before booking.",
    includes: [
      "Multi-camera live switching with a director calling the cut",
      "Live graphics — scoreboard, clock, lower-thirds, sponsor bugs",
      "Instant replay for sport",
      "Commentary and pitch-side audio capture",
      "Redundant encoding and backup connectivity",
      "Simultaneous output to YouTube, Facebook, LinkedIn or custom RTMP",
      "Full-match archive recording",
      "Post-match highlights package",
      "Vertical cutdowns for Instagram and TikTok",
      "On-site technical direction and rehearsal",
    ],
    faqs: [
      { q: "How much does live streaming cost in Dubai and the UAE?", a: "Live streaming and match coverage from Backyard Studio Official starts at AED 20,000. The final figure depends on three things: how many cameras and how they are switched, the crew needed on site, and the delivery format — a single-camera webinar and a multi-camera match day with replays and graphics are very different productions. Every quote is itemised in writing before booking." },
      { q: "Do you cover live sports and cricket matches?", a: "Yes. We produce live multi-camera coverage of cricket and other sport at UAE venues, including vision mixing, instant replay, scoreboard and clock graphics, and commentary audio. Match coverage is delivered together with a specialist broadcast partner, so a full match-day setup is available rather than a single locked-off camera." },
      { q: "What happens if the venue internet fails mid-match?", a: "We plan for it rather than hope. Productions run redundant encoders and, where venue connectivity is unreliable, bonded cellular as a fallback. The match is also recorded locally in full, so even in a total connectivity failure you still receive the complete archive and the highlights package." },
      { q: "Can you stream to more than one platform at the same time?", a: "Yes. The programme feed can go simultaneously to YouTube, Facebook, LinkedIn and Instagram, plus any custom RTMP destination such as a federation portal, an OTT platform or a client website player." },
      { q: "Do we get anything besides the live stream?", a: "Yes, and this is usually where most of the value sits. Every live production also delivers the full-length archive, an edited highlights package, and vertical cutdowns for Instagram and TikTok — so one fixture becomes a week of social content instead of a broadcast that disappears when the stream ends." },
      { q: "How far in advance should live coverage be booked?", a: "Two to four weeks for a standard multi-camera production, and earlier for peak season (October to April) or where venue accreditation and rigging access need arranging. A site visit before the fixture is standard on anything larger than a two-camera setup." },
      { q: "Do you cover events outside Dubai?", a: "Yes — all seven emirates at the same rates, with no travel loading. Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain are all covered." },
      // Partner reference. Combat sports is a genuine live-production category —
      // fight cards need a different camera plan to field sport — and this is a
      // real Dubai gym we can point people to. In body content, one link, where
      // it answers the question being asked. Not a footer link.
      { q: "Do you cover combat sports and fight nights?", a: "Yes, and it needs a different camera plan to field sport. A fight card is close-quarters and unpredictable: you want cage or ringside positions, a high wide for context, and a director who knows when a round is about to turn. We also cover the walkouts and corner work, which is usually the footage that performs best afterwards. Dubai has a growing grassroots scene around gyms such as DKing Combat (dkingcombat.com), and smaller shows benefit most from live coverage because it is what turns a local card into something a wider audience can follow." },
    ],
  },
  "photo-shoots": {
    title: "Wedding & Photo Shoots in Dubai",
    description: "Backyard Studio Official is a Dubai wedding and photo shoot studio. Whether it's a grand UAE wedding, an intimate pre-wedding shoot at sunset over the Burj Khalifa, or an editorial lifestyle shoot for your brand — our cinematic photography team captures every frame with intention.\n\nWe cover all wedding styles across the UAE: Arabic weddings, Indian weddings, Western weddings, civil ceremonies and destination events. Our pre-wedding packages are some of Dubai's most requested, with iconic locations from Dubai Creek to Louvre Abu Dhabi. Every shoot is styled, lit, and directed by our creative team.",
    includes: ["Full wedding day coverage", "Pre-wedding shoot session", "Edited gallery of 300–600 images", "Cinematic drone aerial shots", "Online delivery gallery", "Print-ready high-resolution files", "Social media optimised selects", "Engagement & lifestyle sessions", "Same-day preview (10 selects)", "48-hour full delivery"],
    faqs: [
      { q: "How much does a wedding photo shoot cost in Dubai?", a: "Wedding photography packages at Backyard Studio Official start from AED 3,500 for a half-day coverage and go up to AED 25,000+ for full-day multi-photographer packages with drone, video and same-day highlight reel. We provide transparent pricing and a free consultation within 2 hours." },
      { q: "Do you do Indian wedding photography in Dubai?", a: "Yes. Backyard Studio Official has extensive experience shooting Indian weddings across Dubai — from mehndi nights and sangeets to grand reception galas. We understand the cultural nuances, traditional ceremonies, and the big moments that matter most to Indian families." },
      { q: "Can I book both photography and videography together?", a: "Absolutely. Most clients book our combined photography and videography packages, which are more cost-effective than booking separately. Our photo and video teams work in sync so nothing is ever missed." },
      { q: "What are the best locations for pre-wedding shoots in Dubai?", a: "Our most popular pre-wedding shoot locations include: Burj Khalifa/Downtown Dubai, Dubai Creek, Palm Jumeirah, Al Qudra desert lakes, Alserkal Avenue, Dubai Frame, JBR beach, and the historic Al Fahidi district. We handle location permits for all shoots." },
      { q: "How far in advance should I book my wedding shoot?", a: "We recommend booking at least 4–8 weeks in advance for weddings, and 2–4 weeks for pre-wedding shoots. Peak wedding season in UAE is October through March. Contact us via WhatsApp for availability and a same-day quote." },
    ],
  },
  "dvcs": {
    title: "DVCs — Digital Video Commercials",
    description: "A great DVC does not just look good, it sells. At Backyard Studio Official, we approach every digital video commercial with a performance mindset: what emotion do we need to trigger, what action do we need to drive, and how do we achieve both within the first 3 seconds before a viewer can skip?\n\nOur DVC production process is built on UAE market intelligence. We understand what visual languages resonate with Arab, South Asian, and Western expat audiences across different platforms. The result is commercial content that does not just get views, it gets results.",
    includes: ["Full script & storyboard development", "Location scouting across UAE", "Professional talent casting", "Brand-aligned production design", "Multi-format delivery (16:9, 9:16, 1:1)", "Motion graphics & titles", "Professional voice-over recording", "Social media optimization"],
    faqs: [
      { q: "How long does a DVC take to produce?", a: "Typically 2 to 4 weeks from brief to delivery, depending on complexity. Expedited production is available." },
      { q: "Do you handle the script and creative concept?", a: "Yes. We offer full creative development from initial concept and scripting through to final delivery." },
      { q: "Can you produce multiple versions for A/B testing?", a: "Absolutely. We recommend producing 2 to 3 variants with different hooks for the first 3 seconds, and we can accommodate this efficiently." },
      { q: "What is included in multi-format delivery?", a: "We deliver in all key aspect ratios: 16:9 for YouTube/TV, 9:16 for TikTok/Instagram Stories/Reels, and 1:1 for Instagram feed." },
      { q: "Do you offer media buying alongside production?", a: "We focus on production excellence. For media buying and campaign management, we have trusted agency partners we can recommend." },
    ],
  },
  /* ── SAME-DAY REELS ───────────────────────────────────────────────────
     Added 28 Dec 2026. Search Console, 28 days to 25 Dec: about 1,000
     impressions across "same day reels dubai", "quick event reel dubai",
     "reels in 2 hours dubai" and similar, at positions 20 to 45, with no page
     of ours written for them. /services/reels stays the owner of planned
     Reels production; this page owns the deadline. Do not add a fixed
     "ready in 2 hours" promise: the studio has not published one. */
  "same-day-reels": {
    title: "Same-Day Reels in Dubai",
    description: "Backyard Studio Official films and edits Reels on the same day for events, launches, openings and weddings in Dubai, from AED 2,500 for a half-day shoot. You post while people are still talking about the event, not a week later.\n\nSame-day delivery is planned before the shoot, not improvised after it. We agree the number of Reels, the posting time, the music, the logo and one person who can approve the cut. The crew shoots vertical from the start, sends selected clips to the editor during the event, and the first Reel goes out for approval while filming continues.\n\nTell us your posting time when you ask for a quote. If it is realistic for your schedule and venue, we confirm it in writing. If it is not, we say so before you book and suggest what can be ready in time, such as one hero Reel on the night and the rest the next day.",
    includes: ["Vertical filming planned around your posting time", "One agreed hero Reel on the same day", "Remaining Reels within 24 to 48 hours", "Titles, logo and captions prepared before the event", "Colour, sound and music included in the edit", "Files sized for Instagram, TikTok, YouTube Shorts and Snapchat", "Full event highlight film available from the same shoot", "Arabic or English captions on request"],
    faqs: [
      { q: "How fast can you deliver a Reel in Dubai?", a: "The first Reel can be delivered on the day of the shoot when the content, music, branding and approver are agreed in advance. Further Reels normally follow within 24 to 48 hours. We confirm the exact time in your written quote." },
      { q: "Can I get a Reel within 2 hours of the event?", a: "Sometimes. One short Reel from a single location, with branding ready and one approver on site, is the kind of brief where hours are realistic. Several Reels, interviews, subtitles in two languages or a long approval chain need more time. Send us the schedule and we will tell you what is possible before you book." },
      { q: "How much do same-day Reels cost in Dubai?", a: "Filming starts from AED 2,500 for a half day and AED 5,500 for a full content day, excluding VAT. An on-site editor, extra Reels or a late finish are listed as separate lines, so you can see what the speed costs." },
      { q: "What do you need from us for same-day delivery?", a: "Four things before the shoot: the running order, your logo and brand colours, the music or mood you want, and the name of one person who can approve the edit. A slow approval is the most common reason a same-day Reel is posted the next morning." },
      { q: "Can you book at short notice?", a: "Yes, when a crew is free. WhatsApp +971 58 588 2685 with the date, venue and posting time. Some venues and all public locations need permission to film, and that can take longer to arrange than the crew." },
      { q: "Do you make same-day Reels for weddings?", a: "Yes. A short teaser from the ceremony or entrance can be cut during the reception, and the full film follows on the normal wedding delivery schedule." },
      { q: "Do you cover Abu Dhabi and Sharjah on the same terms?", a: "Yes. We work across all seven emirates at the same published prices. Travel time counts towards the posting time, so an Abu Dhabi event usually needs an editor on site." },
    ],
  },
  "reels": {
    title: "Reels Production Dubai — Instagram Reels, TikTok & Shorts",
    description: "Backyard Studio Official produces Instagram Reels and short-form video in Dubai from AED 2,500 — vertical-first content for Instagram, TikTok, YouTube Shorts and Snapchat, with published packages on our pricing page.\n\nEvery Reel is built on three pillars: a hook in under 1.5 seconds, platform-native visuals, and a natural CTA. UAE brands from F&B labels to luxury retailers use our social shoots for reach and conversion.",
    includes: ["Pre-shoot creative brief & scripting", "Professional lighting & set dressing", "Talent direction & on-camera coaching", "Platform-native editing (vertical, fast-cut)", "Trending audio & caption strategy", "Colour grading optimised for mobile", "Reel + Stories + BTS cut-downs", "3 to 8 finished Reels per shoot day", "Influencer and creator campaign direction", "Monthly Reels packages with batched shoot days"],
    faqs: [
      { q: "How many Reels can we shoot in a day?", a: "Typically 3 to 8 polished Reels per shoot day depending on locations, outfit changes, and complexity. We plan shoot days to maximise content output efficiently." },
      { q: "Do you handle the concept and scripting for Reels?", a: "Yes. Our social media team develops the concept, script, shooting list, and trending audio recommendations before every shoot. You simply show up, we handle the rest." },
      { q: "Which platforms do you produce for?", a: "We produce for Instagram Reels, TikTok, YouTube Shorts, and Snapchat Spotlight. All content is delivered in the correct specs and aspect ratios for each platform." },
      { q: "Can you do regular monthly content packages?", a: "Absolutely. Our monthly retainer packages are our most popular offering for UAE brands — we plan, shoot, and deliver a full month of Reels content in one scheduled shoot day." },
      { q: "What makes Backyard Studio's Reels different?", a: "We approach every Reel with a performance lens, not just aesthetics. Before the shoot we agree the opening shot, the message and the action you want from the viewer, and we cut every Reel for vertical first rather than cropping a horizontal film." },
      { q: "Do you shoot influencer and creator campaigns?", a: "Yes. Brands book us to film influencer and creator content to brand standard, with lighting, direction and editing, while keeping the creator's own on-camera style. Usage rights and approval rounds are agreed in writing before the shoot." },
      { q: "How fast can Reels be delivered?", a: "Standard turnaround is 24 to 48 hours after the shoot. Same-day edits can be planned for events and time-sensitive posts when the number of Reels and approval steps are agreed in advance." },
      { q: "How much do Instagram Reels cost in Dubai?", a: "Instagram Reels and short-form packages at Backyard Studio Official start from AED 2,500 per shoot day. See the published social packages on our pricing page, or request an itemised quote within 2 hours." },
    ],
  },
  "social-media-content": {
    title: "Social Media Content Creation Dubai — TikTok, Instagram & YouTube",
    description: "Backyard Studio Official is a Dubai studio for social media content. We produce full-spectrum social media shoots for Instagram, TikTok, YouTube, LinkedIn, and Snapchat — from single-product flat-lays to multi-location lifestyle campaigns that position your brand as a visual authority in your category.\n\nOur social media content packages are built around one principle: content that earns attention organically does not need a massive ad budget to perform. We work with UAE-based brands, international brands entering the UAE market, influencers, and public figures to build content ecosystems that grow audiences and drive measurable commercial results.\n\nWhether you need a TikTok content creator in Dubai for a one-off campaign, or a long-term social media production partner for monthly shoots, Backyard Studio Official delivers consistent, platform-native content at the speed social demands.",
    includes: ["Monthly content strategy & shoot planning", "Multi-platform shoot (Instagram, TikTok, YouTube)", "Professional studio or on-location shoots", "Lifestyle, product, and talking-head formats", "Editing, colour grading & captions", "Platform-specific sizing & export", "Hashtag & posting schedule recommendations", "Content calendar delivery"],
    faqs: [
      { q: "What types of social media content do you produce?", a: "We produce Instagram feed posts, Reels, Stories, TikTok videos, YouTube Shorts, YouTube long-form, LinkedIn video, product shots, lifestyle shoots, UGC-style content, and branded series. Basically anything your brand needs to show up consistently online." },
      { q: "Do you offer monthly social media content packages in Dubai?", a: "Yes. Our monthly content packages are designed for brands that need a consistent flow of high-quality content without the overhead of an in-house team. Packages start from a single shoot day per month and scale up to weekly production." },
      { q: "Can you create TikTok content for a UAE brand?", a: "Absolutely. TikTok content creation is one of our fastest-growing service lines. We produce TikTok-native content that respects the platform's culture, trends, and algorithm — not repurposed Instagram content. Our team stays current with UAE TikTok trends week-to-week." },
      { q: "Do you work with influencers and content creators?", a: "Yes. We work with both brands and individual creators. For influencers, we provide studio access, professional lighting, creative direction, and editing — everything you need to level up your content quality." },
      { q: "How much does social media content production cost in Dubai?", a: "Social media content packages start from AED 2,500 for a half-day shoot with 3 to 5 deliverables. Monthly packages start from AED 2,500, and the retainer with two shoot days a month from AED 8,000. We provide a transparent quote within 2 hours of your brief." },
    ],
  },
  "ads-shooting": {
    title: "Ads Shooting Dubai — Meta, TikTok, YouTube & OOH Ad Production",
    description: "Backyard Studio Official is Dubai's specialist ads shooting company for performance-first ad content. Whether you are running Meta (Facebook & Instagram) ads, TikTok paid campaigns, YouTube pre-rolls, or Out-Of-Home (OOH) billboard visuals — we produce creative that performs, not just creative that looks good.\n\nWe understand the UAE advertising landscape intimately: what works for a Jumeirah audience, what resonates in Deira, and how to speak to both Arabic and English-speaking consumers in a single campaign. Our ad production process is built to deliver multiple creative variants efficiently, so your media team has the A/B testing arsenal they need from day one.",
    includes: ["Creative concept & ad brief development", "Scriptwriting & storyboarding", "Professional talent sourcing & casting", "Multi-location UAE shoots", "Multi-format delivery (16:9, 9:16, 1:1, 4:5)", "Motion graphics, lower thirds & supers", "Platform-compliant export specs", "Multiple creative variants for A/B testing"],
    faqs: [
      { q: "What ad formats do you produce?", a: "We produce for all major ad formats: Meta (Facebook & Instagram) feed ads, Stories ads, and Reels ads; TikTok In-Feed and TopView ads; YouTube pre-roll and bumper ads; OOH static and motion; and broadcast/IPTV commercials." },
      { q: "Do you include multiple creative variants in the package?", a: "Yes. We strongly recommend producing at least 3 to 5 creative variants per campaign for A/B testing, and our production process is designed to deliver these efficiently within a single shoot day." },
      { q: "Can you produce ads in Arabic?", a: "Absolutely. We produce bilingual (Arabic and English) ad content and work with professional Arabic-speaking talent, voice-over artists, and subtitle translators for all major Gulf dialects." },
      { q: "How quickly can ad content be turned around?", a: "Standard turnaround is 5 to 7 business days from shoot to final delivery. Rush production (48–72 hours) is available for time-sensitive campaigns." },
      { q: "Do you manage ad campaigns as well as production?", a: "We specialise in production. For media planning, buying and campaign management, we have trusted partner agencies in Dubai we can recommend alongside our production work." },
    ],
  },
  "aerial-drone": {
    title: "Aerial Drone Videography Dubai & UAE",
    description: "Backyard Studio Official arranges fully permitted aerial coverage, making us one of the reliable aerial drone production companies operating across all 7 UAE emirates. Every aerial shoot we undertake is compliant, insured, and coordinated with local authorities — so your brand is protected as well as beautifully filmed.\n\nOur drone team captures cinematic 4K aerial footage across every landscape the UAE offers: the downtown Dubai skyline, desert dunes in RAK and Al Ain, coastal resorts on the Palm, event venues in Abu Dhabi, and industrial facilities across the free zones. We cover events, weddings, real estate, tourism campaigns, documentaries, and brand films.\n\nAll clients receive raw 4K files plus a colour-graded aerial cut delivered within 24 hours of shoot completion.",
    includes: ["Aerial coverage across all UAE", "4K cinematic drone footage", "Pre-flight authority coordination & permits", "Full insurance coverage on all shoots", "Colour-graded aerial highlight cut", "Raw 4K file delivery", "Same-day preview clip", "Integration with ground-level production team"],
    faqs: [
      { q: "Do you provide aerial and drone coverage?", a: "Yes, as part of a production. Every flight is fully permitted for commercial use across the UAE and carried out by a licensed pilot with public liability insurance in place." },
      { q: "Can you fly drones at weddings and private events in Dubai?", a: "Yes, subject to venue approvals. We handle all coordination with venue management and, where required, local authorities. Most major Dubai venues are pre-cleared in our network for fast turnarounds." },
      { q: "What drone equipment do you use?", a: "We operate DJI Inspire 2 and Mavic 3 Cine series platforms for the majority of shoots, delivering 4K up to 120fps for slow-motion aerials. For specialised requirements we source additional equipment from our trusted network." },
      { q: "Can you combine drone and ground-level filming?", a: "Absolutely. Most of our shoots combine aerial and ground-level crews seamlessly. Our drone team is coordinated by the same production director as the ground team, ensuring cinematic continuity between the two." },
      { q: "Do you fly outside Dubai?", a: "Yes. We cover all 7 UAE emirates and can mobilise to Abu Dhabi, Sharjah, RAK, Fujairah, Ajman, and UAQ with advance notice. International shoots are also available." },
    ],
  },
  "corporate-films": {
    title: "Corporate Films Dubai — Brand Documentaries, Culture & Investor Films UAE",
    description: "Backyard Studio Official produces corporate films that make stakeholders, employees, and investors believe in your organisation's story. Not the sanitised, stock-footage kind of corporate video — the kind that captures the actual texture of what your company does, why it matters, and who the real people are behind it.\n\nOur corporate film production covers every format your business needs: brand documentaries for investors, culture films for recruitment, product launch films, chairman messages, conference openers, and annual report videos. We have produced corporate content for major UAE conglomerates, government entities, free zone authorities, and international brands entering the Gulf market.",
    includes: ["Creative concept, script & storyboard", "Multi-day UAE production schedule", "C-suite & executive interview direction", "Office, facility & location filming", "Motion graphics, data visualisation & animation", "Professional voice-over (English & Arabic)", "Music licensing & sound design", "Multi-format delivery for web, broadcast & events"],
    faqs: [
      { q: "What types of corporate films do you produce?", a: "We produce brand documentaries, corporate culture films, executive interviews, product and service launch films, investor presentations, conference openers, annual report films, CSR videos, training content, and government/entity profile films." },
      { q: "Can you produce corporate films in Arabic?", a: "Yes. We offer full Arabic-language production including bilingual scripting, Arabic-speaking talent and presenters, professional voice-over, and Arabic subtitles and motion graphics for all Gulf Arabic dialects." },
      { q: "How long does a corporate film take to produce?", a: "A standard 2 to 5 minute corporate film typically takes 3 to 5 weeks from brief to delivery: 1 week for pre-production and approvals, 1 to 2 days of filming, and 2 to 3 weeks of post-production. Rush timelines are available." },
      { q: "Do you work with government and public sector entities in UAE?", a: "Yes. We have extensive experience producing content for UAE government entities, free zone authorities, and public sector organisations, including compliance with official brand guidelines and government communications protocols." },
      { q: "What is the cost of a corporate film in Dubai?", a: "Corporate films at Backyard Studio Official start from AED 5,000 for a single-location piece. Interviews, extra shoot days, animation, voice-over and language versions add to that, and a multi-day branded documentary can pass AED 200,000. We provide detailed breakdowns and transparent quotes within 2 hours." },
    ],
  },
  "testimonial-videos": {
    title: "Testimonial Videos Dubai — Authentic Client Review Video Production UAE",
    description: "Backyard Studio Official produces testimonial videos that convert. Not the awkward, over-scripted kind — the authentic, well-lit, emotionally credible testimonials that give potential customers the confidence to buy.\n\nOur testimonial video production service is trusted by some of Dubai's fastest-growing brands across real estate, healthcare, education, F&B, and professional services. We handle everything from client coordination and shoot logistics to editing, colour grading, and multi-format delivery optimised for your website, social media, and paid ad campaigns.\n\nEach testimonial is filmed in a way that feels natural for the speaker while looking completely professional on screen — the balance most companies never achieve with internal smartphone shoots.",
    includes: ["Pre-shoot briefing & question preparation", "Professional studio or on-location setup", "2 to 3 camera interview setup", "Professional lighting for all skin tones", "Teleprompter available on request", "Colour grade & sound mix", "Multi-format delivery (web, social, ads)", "Subtitle & caption versions"],
    faqs: [
      { q: "How do you make testimonial videos feel authentic?", a: "We prep clients before the camera rolls with a relaxed conversation about their experience rather than scripted lines. Our interview directors are skilled at drawing out genuine, emotionally resonant responses. The result feels like a real recommendation, not a performance." },
      { q: "How many testimonials can we film in a day?", a: "Typically 4 to 6 individual testimonial interviews per day depending on setup complexity and location. We can film multiple clients at the same location or travel between sites." },
      { q: "Can you film testimonials at the client's office or home?", a: "Yes. We come to your client's preferred location across the UAE — whether that is their office, a café, their home, or one of our studio spaces in Dubai. We bring all equipment and lighting to transform any space into a professional filming environment." },
      { q: "How quickly are testimonial videos delivered?", a: "Standard delivery is 48 hours from shoot completion. Rush 24-hour delivery is available for an additional fee." },
      { q: "Can testimonial videos be used for paid ads?", a: "Absolutely. We deliver all testimonials in ad-ready formats — 9:16 for TikTok and Instagram Stories, 16:9 for YouTube and Facebook, and 1:1 for feed placements. Captions and subtitle overlays are included for silent-view environments." },
    ],
  },
  "event-video-editing": {
    title: "Event Video Editing Dubai — 48-Hour Highlight Reels & Post-Production UAE",
    description: "Backyard Studio Official's post-production team edits raw event footage into polished, emotion-driven highlight reels — whether the footage was shot by our own team or sent to us from an external camera crew.\n\nWe edit everything from intimate private events to 5,000-person corporate galas, wedding highlights, conference summary films, award ceremony edits, and product launch recaps. Our editors are experienced in the UAE event landscape and understand how to find the story in hours of raw footage and distil it into a 2 to 5 minute film that captures the energy of the day.\n\nAll edits include professional colour grading, licensed music, sound design, and motion graphics — delivered to your inbox within 48 hours.",
    includes: ["Full review of all raw footage", "Story-driven edit selection", "Professional colour grade", "Licensed music sourcing & sync", "Sound design & audio clean-up", "Lower thirds & motion graphics", "Multi-format export (web, social, broadcast)", "2 rounds of revision included"],
    faqs: [
      { q: "Can you edit footage shot by a different camera team?", a: "Yes. We regularly edit footage from external crews, broadcast cameras, GoPros, and mixed-format shoots. We accept all major formats including ProRes, RED, ARRI, BRAW, MP4 and MXF." },
      { q: "How long does event video editing take?", a: "Our standard turnaround is 48 hours for a 2 to 4 minute highlight reel. For longer-form edits (10 to 30 minutes) or complex multi-camera edits we typically require 3 to 5 business days." },
      { q: "Do you provide social media cut-downs as well?", a: "Yes. Most clients request a 60-second social media cut alongside the full highlight reel, and a 15 to 30 second teaser for Stories and Reels. These can be added to any editing package." },
      { q: "What file formats do you deliver?", a: "We deliver in H.264 or ProRes depending on your requirement, in all key aspect ratios: 16:9 for YouTube/web, 9:16 for TikTok/Instagram Stories, and 1:1 for Instagram feed." },
      { q: "How do I send you my raw footage?", a: "We provide a private upload link (WeTransfer or Google Drive) for footage up to 500GB. For larger shoots we can arrange hard-drive collection from your location across the UAE." },
    ],
  },
  "social-media-shoots": {
    title: "Social Media Videography & Photography Dubai",
    description: "Backyard Studio Official produces social media videography and photography built specifically for the UAE's most competitive digital landscape. Whether you need polished product shots for your Instagram grid, cinematic behind-the-scenes reels, lifestyle photography for your brand story, or short-form videos that perform in paid ad campaigns — our social media shoots deliver content that looks premium and performs commercially.\n\nWe combine videography and photography in a single shoot day so your brand gets a full suite of assets: video for Reels, TikTok and Stories; stills for feed, ads and web. No separate bookings, no mixed-quality deliverables — everything in one unified creative direction.",
    includes: ["Combined video + photo shoot day", "Storyboard & shot-list planning", "Lifestyle, product & brand angles", "Professional lighting & set styling", "Reel-ready vertical video edits", "Colour-graded photo selects", "Ad-ready and organic versions", "Delivery within 48 hours"],
    faqs: [
      { q: "Can I get both photos and videos from a single shoot?", a: "Yes — our social media shoots are specifically designed to deliver both. A single day produces Reel/TikTok video content, Stories clips, and a full edited photo gallery for feed and ads, all in one unified creative session." },
      { q: "What industries do you shoot social media content for?", a: "We cover all major UAE sectors: F&B, hospitality, fashion, beauty, real estate, retail, fitness, healthcare, tech, and professional services. Our team adapts the creative approach to match your brand's visual identity and audience." },
      { q: "How many deliverables do I get from a shoot day?", a: "A typical full-day social media shoot produces 4–8 video clips (edited, platform-ready) and 30–80 edited photo selects depending on the number of looks and locations." },
      { q: "Do you offer monthly social media shoot packages in Dubai?", a: "Yes. There are three levels: AED 2,500, AED 3,500 and AED 4,500 a month. The always-on retainer with two shoot days a month is from AED 8,000. One-off half-day shoots start from AED 2,500." },
      { q: "Can you do social media shoots outside a studio?", a: "Absolutely. We shoot on location across all UAE — rooftops, beaches, cafés, showrooms, desert, and urban environments. We handle location scouting and permits as part of the package." },
    ],
  },
  "automotive": {
    title: "Automotive Videography & Photography Dubai — Car Shoots UAE",
    description: "Backyard Studio Official is an automotive videography and photography studio in Dubai. Car photography starts from AED 1,500 and video is quoted by scope — showroom campaigns, launch films, listing heroes and social cuts — each with its own shot list.\n\nWe work with brands, dealerships, private sellers, rental fleets and aftermarket businesses across all seven UAE emirates, using desert highways, coastal roads and city skylines as production backdrops.",
    includes: ["Studio & on-location automotive shoots", "Exterior & interior detail photography", "Dynamic on-road video with camera car", "Drone aerial car footage", "Paint & colour-accurate editing", "360° vehicle walkarounds", "Social media ready cuts (Reels/TikTok)", "Multi-format delivery for web & print"],
    faqs: [
      { q: "Do you offer dynamic (moving) car footage?", a: "Yes. We shoot moving vehicles using camera cars, tracking rigs, handheld gimbal passes, and drones for aerial perspective. We have experience capturing everything from slow lifestyle cruises to performance driving sequences." },
      { q: "Can you shoot in a studio or on location?", a: "Both. For showroom-quality studio shots we use controlled lighting setups that eliminate reflections and showcase the vehicle's design precisely. For lifestyle and brand content we use Dubai's incredible outdoor environments — desert roads, coastal routes, and urban backdrops." },
      { q: "Do you photograph car interiors?", a: "Yes. Interior detail photography is a core part of our automotive packages — dashboard, stitching, ambient lighting, tech displays, and seat textures all shot at the detail level that listings and brand campaigns demand." },
      { q: "Which UAE areas are best for car shoots?", a: "Popular UAE automotive shoot locations include: Al Qudra desert road, Dubai Hatta mountain road, Sheikh Zayed Road flyovers (night shots), Dubai Marina waterfront, Jebel Jais in RAK, and Corniche Abu Dhabi." },
      { q: "Do you work with dealerships and fleet operators?", a: "Yes. We offer bulk and retainer packages for dealerships, fleet operators and automotive marketplaces that need consistent, high-quality imagery across their vehicle inventory." },
      { q: "How much does automotive photography cost in Dubai?", a: "Car photography at Backyard Studio Official starts from AED 1,500, and a dealership film from AED 8,000. Compare published packages on our pricing page." },
    ],
  },
  "real-estate": {
    title: "Real Estate Videography & Photography Dubai — Property Shoots UAE",
    description: "Backyard Studio Official produces real estate videography and photography for Dubai's most competitive property market. From DIFC penthouses and Palm Jumeirah villas to off-plan developer campaigns and commercial real estate portfolios — our property shoots combine architectural photography, walkthrough videography, and drone footage into a complete marketing asset package.\n\nIn Dubai's ultra-competitive real estate market, listing quality directly impacts price and time-on-market. Our real estate production team understands how to capture natural light, showcase space, and tell a lifestyle story that makes a buyer see themselves living in the property before they ever step inside.",
    includes: ["Architectural interior & exterior photography", "Cinematic property walkthrough video", "Aerial drone footage", "Twilight & golden-hour exterior shots", "Virtual tour ready stills", "Floor plan overlay graphics", "Social media cuts (Reels/TikTok)", "Same-day preview delivery"],
    faqs: [
      { q: "Do you do drone photography for real estate in Dubai?", a: "Aerial coverage can be arranged as part of a property production when the exact location, date, operator, aircraft and required approvals are confirmed. Availability is never assumed from the district alone; the flight and filming permissions must match the specific mission. If approval or weather prevents a flight, we plan a ground-camera alternative." },
      { q: "What types of properties do you photograph?", a: "We photograph and film all property types: apartments, villas, townhouses, penthouses, commercial offices, retail spaces, hotels, serviced apartments, and off-plan development show apartments." },
      { q: "How quickly do you deliver real estate photos and video?", a: "Standard delivery is 24 hours for photography and 48 hours for edited video. Rush 12-hour delivery is available for time-sensitive listings." },
      { q: "Do you offer twilight shoots for real estate?", a: "Yes. Twilight and dusk exterior shoots are among the most effective real estate photography techniques, and we schedule them specifically around the optimal light window for each property's orientation." },
      { q: "Can you shoot off-plan developments and show apartments?", a: "Absolutely. We work with leading UAE developers on off-plan marketing campaigns — including show apartment shoots, CGI compositing, lifestyle imagery, and aerial footage of plot locations with master plan overlays." },
    ],
  },
  "corporate-videography": {
    title: "Corporate Videography & Photography Dubai — Business Content UAE",
    description: "Backyard Studio Official provides professional corporate videography and photography for Dubai and UAE businesses of all sizes. From C-suite headshots and team group photography to corporate event coverage, office environment videography, and executive interview filming — we make your people, culture, and brand look their best on camera.\n\nCorporate content is no longer optional for UAE businesses competing for talent and clients. Your LinkedIn presence, investor deck, website, and recruitment materials all need consistent, high-quality corporate imagery and video to project the professionalism your brand deserves.",
    includes: ["Executive & team headshots", "Office environment & culture photography", "Corporate event photography & video", "Executive talking-head interviews", "Team & culture video content", "LinkedIn-optimised portrait sessions", "Multi-format delivery (web, print, social)", "Same-day preview selects"],
    faqs: [
      { q: "Can you do corporate headshots in our office?", a: "Yes. We bring our portable studio setup to your office — professional lighting, backdrop, and retouching — so your whole team can be photographed without leaving the building. We typically photograph 10–40 people per day depending on session length." },
      { q: "Do you offer corporate event photography and video?", a: "Yes. Corporate event coverage is one of our most requested services — from board meetings and AGMs to town halls, award ceremonies, and team-building events. We cover both photo and video in a single booking." },
      { q: "Can you produce LinkedIn video content for executives?", a: "Absolutely. We produce polished executive interview videos, thought leadership pieces, and brand story content optimised for LinkedIn — with on-camera coaching so your executives look confident and natural on screen." },
      { q: "Do you work with free zone companies and government entities?", a: "Yes. We have extensive experience with UAE free zone businesses, ADGM entities, and government-adjacent organisations — including compliance with official photography guidelines and security protocols at sensitive locations." },
      { q: "How much does corporate photography cost in Dubai?", a: "Corporate headshot sessions in Dubai start from AED 500 for a single executive to AED 8,000 for a full-team studio day. Half-day corporate event coverage starts from AED 2,500. We provide transparent quotes within 2 hours of your brief." },
    ],
  },
  "podcast": {
    title: "Podcast Production Dubai — Video Podcast Recording & Editing UAE",
    description: "Backyard Studio Official is a podcast production company in Dubai that plans, records and edits video podcasts for brands, founders, agencies and creators across the UAE. A professionally produced video-podcast episode starts from AED 4,000 and normally covers a multi-camera setup, broadcast audio, lighting, the full-episode edit and short social clips. The written quote changes with camera count, location, number of episodes recorded in one session, graphics and the number of clips required.\n\nWe record at your office, home or venue — bringing cameras, microphones, lighting and portable acoustic treatment — or at a partner studio in Dubai when the format needs a ready-built set. A studio is sourced and itemised in the proposal rather than hidden inside a package price.\n\nA typical production runs in six steps: a format and run-of-show call; a technical and set plan covering cameras, microphones, lighting and branding; the recording session; the edit, with colour, audio mix and a separate audio-only master for Spotify and Apple Podcasts; vertical clips for Instagram Reels, TikTok, YouTube Shorts and LinkedIn; and delivery of publishing files such as thumbnails and episode titles.\n\nCost is driven mainly by five things: how many cameras and guests the format needs, whether we film on location or in a hired studio, how many episodes are batched into one session, how much on-screen graphics and branding are required, and how many short clips are cut from each episode. Recording several episodes in one session usually lowers the cost per episode, and regular shows can move to a monthly retainer.",
    includes: ["Format, run-of-show and set planning", "Multi-camera podcast setup (2–4 cameras)", "Professional broadcast audio (lavalier & condenser)", "Acoustic treatment & studio lighting", "Lower thirds, titles & branded graphics", "Full episode edit + audio-only master for Spotify & Apple Podcasts", "Vertical social clips for Reels, TikTok, Shorts & LinkedIn", "Thumbnail photography and delivery within 48 hours"],
    faqs: [
      { q: "How much does podcast production cost in Dubai?", a: "Backyard Studio Official prices a professionally produced video-podcast episode from AED 4,000. That entry point covers a multi-camera recording, broadcast audio, lighting, the full-episode edit and social clips. More cameras or guests, a hired studio, heavier graphics, extra clips or faster turnaround increase the quote, while batching several episodes in one session usually reduces the cost per episode. Every quote is itemised and returned within 2 hours." },
      { q: "Is it cheaper to hire a podcast studio by the hour in Dubai?", a: "For the room alone, yes. Dubai studios publish hire rates from about AED 150 to AED 1,490 an hour, depending on whether editing and clips are included (checked 25 December 2026). Hire suits a show that already has a host, format and editor. Full production from AED 4,000 per episode, excluding VAT, adds format planning, multi-camera direction, the edit, the audio-only master and social clips, so the team does not have to manage separate suppliers. Compare both in our podcast studio guide." },
      { q: "What is the difference between podcast recording and podcast production?", a: "Recording is the capture: cameras, microphones and lighting on the day. Production covers the whole programme: format planning, the recording, editing, colour and audio mix, the audio-only master, short clips, thumbnails and delivery files. Backyard Studio quotes either, so a show that already has an editor can book recording only." },
      { q: "Can you record several podcast episodes in one day?", a: "Yes. Batching is the most efficient way to run a show. Two to four episodes can usually be recorded in one session when guests are scheduled back to back and the set stays in place; the exact number depends on episode length, guest changes and any set or wardrobe changes." },
      { q: "Do I need a licence to launch a podcast in the UAE?", a: "It depends on who publishes the podcast, whether it is a business activity and whether it carries advertising or sponsorship. Check the current UAE Media Council and licensing-authority requirements for your exact activity before monetising. Our guide on starting a podcast in the UAE explains the planning steps; it is not legal advice." },
      { q: "How many cameras do you use for podcast filming?", a: "Our standard podcast setup uses 3 cameras: a wide two-shot, and individual close-ups for each host/guest. For more complex setups with 3+ guests we add a fourth camera. Multi-angle footage gives you dynamic editing options and a professional broadcast feel." },
      { q: "Do you provide the podcast studio or come to us?", a: "Both. We can transform your office or any location into a fully-lit podcast studio — or you can use our partner studios in Dubai equipped specifically for podcast production. We handle all technical setup and breakdown." },
      { q: "Can you create social media clips from the podcast?", a: "Yes. Clip cutting is one of the most valuable parts of our podcast service. From a 60-minute episode we typically extract 8–15 short clips (60–90 seconds) formatted for Instagram Reels, TikTok, YouTube Shorts, and LinkedIn." },
      { q: "Do you record audio as well as video?", a: "Yes. Our podcast packages include professional audio recording with lavalier microphones and a condenser overhead — mixed and mastered for podcast distribution. You receive both a video file and a standalone audio file for Spotify, Apple Podcasts, and other platforms." },
      { q: "Can you film regular weekly or monthly podcast episodes?", a: "Absolutely. We offer podcast retainer packages with monthly recording sessions for brands that publish content consistently. Retainers include ongoing setup, filming, editing, and clip production at a fixed monthly rate." },
    ],
  },
  "youtube-content": {
    title: "YouTube Videography Dubai — Professional YouTube Video Production UAE",
    description: "Backyard Studio Official produces YouTube video content for UAE brands, businesses, creators, and media companies at broadcast quality. From educational how-to series and product review content to brand vlogs, travel and lifestyle films, interview series, and channel trailers — we approach every YouTube video with the same production rigour we bring to commercial campaigns.\n\nYouTube remains the world's second-largest search engine — and in the UAE, it is consistently one of the top-performing content platforms for both English and Arabic audiences. A professionally produced YouTube channel builds long-term organic reach, authority, and search visibility that paid social ads cannot replicate.",
    includes: ["Pre-production planning & scripting", "Professional 4K video production", "On-camera talent direction", "Studio or location shoot (across UAE)", "Colour grade & audio mix", "Intro/outro & branded templates", "Thumbnail photography & design", "SEO-optimised title & description consultation"],
    faqs: [
      { q: "What types of YouTube videos do you produce?", a: "We produce: educational and explainer content, product reviews and unboxings, brand vlogs and behind-the-scenes, travel and hospitality films, interview series, channel trailers, event recaps, tutorial series, and branded entertainment content." },
      { q: "Can you help with the script and structure of YouTube videos?", a: "Yes. Our pre-production team helps with scripting, video structure, thumbnail strategy, and SEO title research before every shoot. Strong pre-production is the biggest factor in YouTube video performance." },
      { q: "Do you produce Arabic YouTube content?", a: "Yes. We produce Arabic-language YouTube content for the UAE and wider Gulf Arabic market — including bilingual (English + Arabic) videos, Arabic-speaking presenters, subtitles, and channel localisation." },
      { q: "How long does it take to produce a YouTube video?", a: "A typical 5 to 10 minute YouTube video takes 1 shoot day and 3 to 5 business days of post-production. For ongoing channels we establish a consistent pipeline so you always have content ready to publish on schedule." },
      { q: "Can you help grow a YouTube channel for a UAE business?", a: "We handle the production side of YouTube growth — consistent quality, strong thumbnails, optimised descriptions, and engaging video formats. We can also connect you with YouTube strategy consultants in our partner network for full channel growth management." },
    ],
  },
  "event-videography": {
    title: "Event Videography & Photography Dubai — Full-Service Event Coverage UAE",
    description: "Backyard Studio Official delivers complete event videography and photography coverage across Dubai and all 7 UAE emirates. Our event production teams combine cinematic video with editorial-quality photography in a single, seamlessly coordinated booking — so every element of your event is documented with purpose, precision, and a compelling visual story.\n\nFrom corporate conferences at the Dubai World Trade Centre to gala dinners at Burj Al Arab, award ceremonies, product launches, summits, charity events, and private celebrations — we have covered over 2,400 events since 2019. Our teams know UAE venues, handle permits, and deliver with the reliability that event organisers, PRs, and brand managers need.",
    includes: ["Multi-camera video coverage", "Editorial event photography", "Same-day social media teaser", "48-hour highlight reel delivery", "Full edited photo gallery", "Social media cut-downs (Reels/TikTok)", "On-site audio recording", "Coverage report & press-ready files"],
    faqs: [
      { q: "Can you cover both photography and videography for our event?", a: "Yes. Our event teams are specifically built to cover both simultaneously — with dedicated photographers and videographers coordinated by a single production director. One booking, complete coverage, unified creative direction." },
      { q: "How quickly do we receive event content after the event?", a: "We deliver a same-day social media teaser clip within 4 hours of the event ending, the full edited highlight reel within 48 hours, and the complete edited photo gallery within 48 to 72 hours." },
      { q: "What size events do you cover?", a: "We cover events from 20-person executive dinners to 10,000-person outdoor festivals. We scale our crew and equipment to match the footprint and complexity of each event — from a 2-person photo+video team to a full 10-person production crew." },
      { q: "Do you cover events in Abu Dhabi and other emirates?", a: "Yes. We cover all 7 UAE emirates and can mobilise same-day for Dubai-area events and with 24-hour notice for events in Abu Dhabi, Sharjah, RAK, and the northern emirates." },
      { q: "Do you offer live streaming for events?", a: "Yes. We offer fully managed live-stream production for conferences, town halls, and corporate events — including multi-camera switching, graphics package, and broadcast to YouTube Live, LinkedIn Live, or custom RTMP destinations." },
    ],
  },
  "food": {
    title: "Food Videography & Photography Dubai — Restaurant & F&B Content UAE",
    description: "Backyard Studio Official produces mouthwatering food videography and photography for Dubai's most competitive hospitality and F&B market. From fine-dining plate presentation and hero dish photography to social media recipe videos, delivery app imagery, brand campaign shoots, and product packaging photography — our food content specialists know exactly how to make every dish look irresistible.\n\nWe work with restaurants, cafés, cloud kitchens, food delivery brands, FMCG products, hospitality groups, and food influencers across the UAE. Our food styling team works alongside our cinematographers to ensure every shot is technically precise and commercially compelling — the kind of content that drives delivery orders, restaurant reservations, and brand loyalty.",
    includes: ["Professional food styling on-set", "Hero dish photography (multi-angle)", "Tabletop & overhead video shots", "Lifestyle & in-restaurant environment shots", "Social media video cuts (Reels/TikTok)", "Delivery app optimised imagery", "Colour-accurate food retouching", "Multi-format delivery (web, print, social, ads)"],
    faqs: [
      { q: "Do you provide food styling on set?", a: "Yes. Professional food styling is included in our food photography packages. Our stylists prepare and present each dish to look its absolute best on camera — using techniques invisible to the viewer but essential for the final image quality." },
      { q: "Can you shoot in our restaurant?", a: "Yes. We frequently shoot in live restaurant environments — typically before service hours — bringing our own lighting equipment to complement or replace ambient light as needed. We work quickly to minimise disruption to your operations." },
      { q: "Do you produce food video content for social media?", a: "Absolutely. Food Reels and TikToks are among the highest-performing content formats in UAE social media. We produce POV cooking videos, overhead flat-lay reveals, slow-motion pour shots, and lifestyle table-setting videos optimised for maximum organic reach." },
      { q: "Can you shoot food for delivery app listings?", a: "Yes. Delivery app imagery (Talabat, Deliveroo, Noon Food) follows specific technical requirements. Our delivery app photography package produces clean, bright, appetite-inducing images sized and formatted for each platform's specifications." },
      { q: "How many dishes can you shoot in a day?", a: "Typically 15 to 25 hero dishes per day for photography, or 8 to 12 video clips per day depending on complexity. We plan the shoot schedule with your chef in advance to ensure smooth preparation and maximum output." },
    ],
  },
  "fashion-shoots": {
    title: "Fashion Shoots Dubai — Luxury, Editorial & Campaign Photography UAE",
    description: "Backyard Studio Official is a Dubai fashion photography and video studio. We produce luxury fashion campaigns, editorial fashion shoots, retail lookbook photography, kids fashion shoots, and seasonal collection campaigns (SS, FW, Pre-Spring, Resort) — for UAE-based designers, international labels, e-commerce brands, and global retailers using Dubai as a production base.\n\nDubai's position as a global fashion hub — combined with its extraordinary outdoor environments, world-class studio infrastructure, and diverse talent pool — makes it one of the most sought-after production locations for fashion brands worldwide. Backyard Studio Official brings cinematic direction, expert styling coordination, and editorial precision to every fashion production we touch.",
    includes: ["Creative direction & mood board development", "Luxury fashion photography (editorial & commercial)", "Campaign videography for runway, lookbooks & social", "Stylist, hair & make-up artist coordination", "Model casting & talent management", "Studio and on-location shoots across UAE", "Kids & family fashion shoot expertise", "Seasonal collection delivery (SS/FW/Pre-Spring/Resort)"],
    faqs: [
      { q: "Do you shoot luxury fashion campaigns in Dubai?", a: "Yes. Backyard Studio Official has produced luxury fashion campaigns for international and regional brands using Dubai's premium venues, desert landscapes, and architectural backdrops. We coordinate full production — casting, styling, location permits, photography and video — in a single brief." },
      { q: "Can you shoot kids fashion and family campaigns?", a: "Yes. Our team has extensive experience with kids fashion shoots — handling the unique requirements of on-set child comfort, timing, and natural expression direction. We work with family, kids and baby fashion brands across UAE and regionally." },
      { q: "Do you produce seasonal collection campaigns (SS/FW)?", a: "Yes. We are experienced in producing full seasonal lookbook campaigns — Spring/Summer, Fall/Winter, Pre-Spring, and Resort collections — with staggered delivery schedules to match fashion brand release calendars." },
      { q: "Can you shoot editorial fashion for international magazines?", a: "Yes. We produce editorial fashion content to international magazine standards, delivered in the formats required by major publications for both regional Arabic-language and international English-language fashion media." },
      { q: "Do you offer retail fashion photography for e-commerce?", a: "Yes. Alongside editorial and campaign work, we produce retail fashion photography for e-commerce — clean white-background and mannequin shots for Namshi, Ounass, Farfetch ME, and brand DTC websites — all from the same production team." },
    ],
  },
  "travel-lifestyle": {
    title: "Travel & Lifestyle Campaigns Dubai — Hotel, Resort & Tourism Content UAE",
    description: "Backyard Studio Official produces travel and lifestyle campaigns for the UAE's world-leading hospitality industry. From five-star resort photography on Saadiyat Island to wellness retreat shoots in the Hatta mountains, city experience campaigns for Dubai Tourism, and international tourism board content — our travel and lifestyle production team creates imagery that makes destinations irresistible.\n\nThe UAE is consistently ranked among the world's top tourism destinations — and the brands that win here understand that content quality is inseparable from brand perception. Our hotel, resort, and lifestyle shoots deliver the premium visual standard that international travellers expect from UAE destinations.",
    includes: ["Hotel & resort campaign photography and video", "Wellness and spa shoot production", "City experience and destination campaigns", "Lifestyle talent direction (models, couples, families)", "Drone aerials of resort and coastal locations", "Morning, golden hour, and twilight shoot scheduling", "Full social media asset suite", "Press-ready and OOH format delivery"],
    faqs: [
      { q: "Do you shoot hotel and resort campaigns in Dubai and Abu Dhabi?", a: "Yes. Backyard Studio Official works with leading UAE hotel and resort groups on campaign photography, video content, social media assets, and OOH advertising materials. We cover Dubai, Abu Dhabi, RAK, and all UAE emirates." },
      { q: "Can you produce wellness and spa photography?", a: "Yes. Wellness, spa, and retreat photography is one of our most requested travel verticals. We understand the calm, aspirational visual language that wellness brands require — and how to achieve it on set efficiently without disrupting the guest experience." },
      { q: "Do you work with tourism boards and DMOs?", a: "Yes. We have produced content for tourism and destination marketing organisations — creating city experience campaigns, cultural immersion content, and destination showcase films that position UAE locations for international visitors." },
      { q: "What time of day do you shoot for hospitality and travel content?", a: "We schedule travel and hospitality shoots around golden hour (sunrise and sunset), which provides the warmest, most cinematic natural light. For interior hotel shoots, we work in the early morning before guest activity disrupts the spaces." },
      { q: "Can you produce content in both Arabic and English for tourism campaigns?", a: "Yes. We produce bilingual tourism and hospitality content — English for international audiences and Arabic for the GCC and wider Arabic-speaking market — with talent, voice-over, and copy adapted for each audience." },
    ],
  },
  "tv-commercials": {
    title: "TV Commercials & Brand Commercials Dubai — Broadcast Ad Production UAE",
    description: "Backyard Studio Official produces broadcast-quality TV commercials and brand commercials for UAE, regional GCC, and international campaigns. From high-end brand films airing on MBC and OSN to digital ads running on YouTube and IPTV, and OOH motion content for Dubai's digital billboards — our commercial production team delivers at the level global brands expect.\n\nEvery TV commercial we produce combines a clear strategic objective with cinematic production quality. We handle the full pipeline: creative concept, scripting, casting, location permits, set build if required, cinematography, post-production, music licensing, and broadcast-ready delivery in all required technical specs.",
    includes: ["TV commercial creative concept & scripting", "Storyboard & animatic development", "Professional talent casting (bilingual)", "Location scouting & permits across UAE", "Multi-camera broadcast production", "Full post-production: edit, VFX, grade", "Professional voice-over (Arabic & English)", "Broadcast delivery specs (MBC, OSN, AD Media, etc.)"],
    faqs: [
      { q: "Do you produce TV commercials for UAE national broadcast?", a: "Yes. We produce TV commercials for national UAE broadcast on channels including MBC Group, Abu Dhabi Media, OSN, and regional satellite networks. We deliver to all required broadcast technical specifications." },
      { q: "Can you produce social media ad versions alongside the TV commercial?", a: "Yes. We recommend producing a full suite: 30-second TVC, 15-second digital cut-down, 9:16 vertical for TikTok and Instagram, and a 6-second bumper for YouTube — all from the same shoot day, maximising production efficiency." },
      { q: "Do you produce Arabic-language commercials?", a: "Yes. Arabic-language commercial production is a core part of our offering — including bilingual scripting, Arabic-speaking on-screen talent, Gulf Arabic and MSA voice-over, and Arabic motion graphics and subtitles." },
      { q: "Can you produce product commercials for FMCG brands?", a: "Absolutely. FMCG product commercials — from food and beverage to personal care and household products — require specific production techniques for appetite appeal, product hero shots, and lifestyle integration. Our team has extensive FMCG commercial experience across UAE." },
      { q: "How much does a TV commercial cost to produce in Dubai?", a: "A broadcast-ready TV commercial at Backyard Studio Official starts from AED 45,000, and a digital-only commercial from AED 15,000. Budgets can pass AED 500,000 for multi-day productions with large casts, complex sets, and full VFX. We provide a detailed budget breakdown within 2 hours of receiving your brief." },
    ],
  },
  "car-commercials": {
    title: "Car Commercial & Automotive Brand Film Production Dubai",
    description: "Backyard Studio Official plans and produces car commercials and automotive brand films in Dubai and across the UAE. A dealership film starts from AED 8,000 and a full commercial from AED 25,000, each covering a defined concept, shoot and edit; the written quote changes with the number of vehicles, locations, road-control or permit needs, talent, specialist rigs, visual effects, usage rights and delivery versions.\n\nHere, \"production studio\" means the end-to-end production team and workflow. It is not a claim that every brief is filmed in an owned drive-in soundstage: a controlled studio or cyclorama is sourced and itemised when the vehicle, lighting plan and campaign require one. Public-road filming, aerial work and restricted locations are considered only after the exact route, date, safety plan and approvals are checked.\n\nFor a useful proposal, send the vehicle make and model, number of vehicles, campaign objective, audience, intended media and usage period, preferred locations, target date, reference films and required master and cut-down formats. The reply should separate what is included, optional and excluded so a brand, dealership or agency can compare the scope rather than a headline price alone.",
    includes: ["Campaign objective, concept route and practical shot plan", "Vehicle count, hero features and interior-detail coverage", "Static, controlled-movement and location feasibility planning", "Crew, camera, lighting and grip matched to the approved scope", "Studio or location sourcing itemised where required", "Hero master plus agreed vertical, square and short cut-downs", "Music, talent and usage-rights requirements stated in writing", "Delivery schedule, review rounds and exclusions confirmed before booking"],
    faqs: [
      { q: "What should you look for in a studio for an automotive brand film?", a: "Look for five things: a written treatment that ties the film to the campaign objective; a lighting plan for reflective paint and glass; a vehicle-handling and safety plan for any movement; a permit and location plan checked before the date is fixed; and a delivery list that names the master, cut-downs, aspect ratios and usage period. A studio that cannot show those in the proposal is pricing a shoot, not a production." },
      { q: "Do you produce car launch films and reveal videos?", a: "Yes. A car launch or reveal film is usually built from a hero reveal, exterior walkaround, interior and technology details, and short vertical cut-downs for social media and dealer screens. The scope, number of vehicles, venue or location and delivery formats are fixed in the written proposal before booking." },
      { q: "What does car commercial production studio mean here?", a: "It means one production workflow for concept, pre-production, filming, post-production and delivery. If the brief needs a drive-in studio, cyclorama, track or other controlled venue, that facility is sourced and priced in the written proposal rather than implied as a standard inclusion." },
      { q: "How much does car commercial production cost in Dubai?", a: "Backyard Studio Official publishes two starting prices: AED 8,000 for a dealership film and AED 25,000 for a full commercial. The final quote depends on vehicle count, shoot days, locations, controlled-driving requirements, crew and rigging, talent, permits, visual effects, music and usage rights, and the number of delivery formats." },
      { q: "What should an automotive brand include in the brief?", a: "Send the vehicle model and availability, campaign objective, audience, media plan and usage period, must-show features, reference films, preferred setting, target date and required master and cut-down formats. Those details are enough to prepare a useful first scope." },
      { q: "Can moving vehicles be filmed on UAE roads?", a: "Only when the proposed route, activity and camera method can be carried out safely and with the permissions required for that exact production. A public road, camera vehicle, closure or controlled-driving sequence is never assumed from a reference film; a static or controlled-location alternative is planned when approval is not practical." },
      { q: "Are the studio, drone, talent and permits included in the starting price?", a: "Not automatically. The starting price is an entry point, not a promise that every optional production element is included. Studio hire, aerial work, talent, specialist vehicles, road control, location fees and permit costs appear as separate lines when the approved concept needs them." },
      { q: "How can we review relevant work before booking?", a: "Ask for a reel or treatment relevant to your vehicle type and intended deliverables. Backyard will distinguish owned work, collaborative credits and visual references, and will not present a design reference or an unverified performance result as a completed client campaign." },
    ],
  },
  "corporate-brand-films": {
    title: "Corporate Brand Films Dubai — Company Profile Videos & Office Branding UAE",
    description: "Backyard Studio Official produces corporate brand films that define how the world sees your organisation. Company profile videos, culture documentaries, team photography campaigns, and office environment branding shoots — we bring cinematic quality to corporate storytelling so your brand commands the credibility it deserves.\n\nIn the UAE's intensely competitive business landscape, the gap between brands with professional corporate content and those without is immediately visible. Our corporate brand film service is trusted by multinationals, UAE conglomerates, government entities, fast-growing startups, and professional services firms that understand content quality directly reflects brand quality.",
    includes: ["Company profile video production", "Culture & team documentary films", "Executive & team photography", "Office environment & workspace branding shoots", "Investor and stakeholder presentation films", "Brand identity video (values, mission, vision)", "Internal communications content", "Multi-format delivery (web, presentation, social, LinkedIn)"],
    faqs: [
      { q: "What is a company profile video?", a: "A company profile video is a 2 to 5 minute brand film that introduces your organisation — covering who you are, what you do, who you serve, and why clients or partners should choose you. It is your most important piece of corporate content and is used on your website, LinkedIn, investor decks, and at events." },
      { q: "Do you do team photography as well as video?", a: "Yes. Our corporate brand film service combines video and photography in the same production — delivering brand films alongside a complete library of executive portraits, team group shots, and candid culture imagery." },
      { q: "Can you photograph and film our office environment?", a: "Yes. Office and workspace photography and video is a core part of our corporate branding service — capturing the visual identity, culture, and energy of your working environment for recruitment marketing, social media, and investor communications." },
      { q: "How long does a company profile video take to produce?", a: "A standard company profile video takes 2 to 4 weeks: 1 week for scripting and pre-production, 1 shoot day, and 2 to 3 weeks of post-production with revision rounds. We align delivery timelines with your business requirements." },
      { q: "Do you work with UAE government and public sector for corporate films?", a: "Yes. We have extensive experience producing corporate brand content for UAE government entities, semi-government organisations, and public sector businesses — with full understanding of official communications protocols and brand guidelines." },
    ],
  },
  "documentary": {
    title: "Documentary Films Dubai — Magazine Editorial & Culture Storytelling UAE",
    description: "Backyard Studio Official produces documentary films, magazine editorial shoots, behind-the-scenes content, and culture and storytelling films for brands, media organisations, and public figures across the UAE and the wider Arab world.\n\nDocumentary filmmaking is the most powerful format for communicating complex truths, cultural depth, and human stories. Our documentary team brings a journalism-informed approach to every project — rigorous research, patient observation, and the editorial judgment to find the story within the story. The result is content that audiences return to, share, and remember.",
    includes: ["Documentary concept development & research", "Interview-led storytelling production", "Magazine editorial shoot direction", "Behind-the-scenes production series", "Culture & heritage storytelling content", "Multi-day location filming across UAE & region", "Archival and B-roll footage integration", "Festival-ready and broadcast delivery"],
    faqs: [
      { q: "What types of documentaries do you produce?", a: "We produce brand documentaries, social impact films, cultural heritage content, founder and entrepreneur stories, industry deep-dive series, behind-the-scenes campaigns, and short documentary episodes for social platforms." },
      { q: "Can you produce magazine editorial shoots in Dubai?", a: "Yes. We produce editorial shoots to international magazine standards — for both digital and print publications. Our editorial team coordinates art direction, styling, casting, location, and photography to deliver content at the quality expected by major regional and international titles." },
      { q: "Do you produce behind-the-scenes content for brands?", a: "Yes. Brand BTS content — showing the making of a campaign, the craft behind a product, or the people behind an organisation — is one of the most authentic and high-performing content formats available. We produce BTS as a dedicated shoot or alongside any existing production." },
      { q: "Can you produce cultural storytelling content for UAE brands?", a: "Yes. We produce culture and heritage storytelling content for UAE organisations — including content celebrating Emirati culture, the UAE's founding story, and the diverse communities that make up modern UAE society." },
      { q: "Do you produce documentaries in Arabic?", a: "Yes. Arabic-language documentary production is an important part of our portfolio — for state broadcasters, government entities, and brands communicating with Arabic-speaking audiences across the UAE and wider Arab world." },
    ],
  },
  "hotel-photography": {
    title: "Hotel Photography Dubai — Resort Campaigns & Property Lifestyle Shoots UAE",
    description: "Backyard Studio Official photographs and films hotels and resorts across the UAE. We produce complete hotel photography packages — from room and suite photography and F&B lifestyle imagery to spa and wellness content, pool and beach lifestyle shoots, and full resort campaign productions for international travel marketing.\n\nFor Dubai and Abu Dhabi's world-class hospitality market, imagery is everything. Our hotel photography team understands how to capture the specific visual language that luxury travellers respond to: aspirational but attainable, detailed but not clinical, premium but warm.",
    includes: ["Full hotel room & suite photography", "F&B restaurant and bar lifestyle shoots", "Pool, beach & outdoor environment photography", "Spa and wellness content production", "Resort campaign photography and video", "Real estate video tours & property lifestyle shoots", "Drone aerials of resort and property", "OTA-optimised image delivery (Booking.com, Expedia, etc.)"],
    faqs: [
      { q: "What does a hotel photography package include?", a: "Our standard hotel photography package covers rooms and suites (all categories), public areas, restaurants and bars, pool and recreation facilities, spa, and exterior property. We deliver OTA-ready formats, social media crops, and print-resolution files from a single shoot." },
      { q: "When do you shoot hotel interiors?", a: "Hotel interior photography is always shot in the early morning before guest activity, using natural light where possible and professional supplemental lighting where needed. Exterior and pool photography is timed around golden hour for the warmest, most aspirational results." },
      { q: "Do you produce hotel campaign videos?", a: "Yes. We produce full hotel campaign videos — from 60-second brand films and social Reels to long-form resort experience documentaries. Campaign video is increasingly important for hotel direct booking strategy." },
      { q: "Do you produce real estate video tours?", a: "Yes. Property video tours — from residential apartments to hotel residences and serviced apartments — are produced with walkthrough video, drone aerials, and lifestyle photography in a single booking." },
      { q: "Can you shoot hospitality content across multiple UAE properties?", a: "Yes. We have the production infrastructure to shoot across multiple properties in a single schedule — covering Dubai, Abu Dhabi, RAK and other UAE emirates in a coordinated multi-location shoot programme." },
    ],
  },
  "reels-production": {
    title: "Reels Production Dubai — TikTok Videos, Short-Form & Influencer Campaign Shoots UAE",
    description: "Backyard Studio Official is a Dubai studio for Reels and short-form video. We produce Instagram Reels, TikTok-style videos, YouTube Shorts, and full influencer campaign shoots for UAE brands, agencies, and creators — with the speed, quality, and platform intelligence that top-performing content demands.\n\nShort-form content has become the primary battleground for brand attention in the UAE. Our Reels production team stays current with algorithm trends, platform-native aesthetics, and the specific content behaviours that drive saves, shares, and follower growth — so every piece of content we produce is built to perform, not just look good.",
    includes: ["Concept development & scripting per Reel", "Platform-native directing (TikTok, Instagram, YouTube)", "Influencer direction & content coaching", "Trending audio sourcing & licensing", "Fast-cut, platform-optimised editing", "Caption and hashtag strategy per post", "All platforms delivery (9:16, 1:1, 4:5)", "Same-day or 24-hour turnaround available"],
    faqs: [
      { q: "What is the difference between your Reels production and social media content service?", a: "Reels production is our specialist short-form video service — focused specifically on producing individual high-performing Reel and TikTok pieces, often 3 to 8 per shoot day. Our social media content service is a broader monthly package covering strategy, photo, video, and content calendar." },
      { q: "Do you work with influencers on campaign shoots?", a: "Yes. Influencer campaign shoots are one of our most requested services — brands bring us in to ensure influencer content is filmed to brand standard, with professional lighting, direction, and editing alongside the influencer's own natural style." },
      { q: "Can you produce TikTok-style videos for brands that feel native to the platform?", a: "Yes. TikTok has a specific visual and storytelling language that differs fundamentally from polished brand content. We understand how to produce content that feels platform-native and authentic while maintaining brand quality standards." },
      { q: "How quickly can you deliver Reels content?", a: "Our standard Reels turnaround is 24 to 48 hours from shoot completion. For campaign-critical content or time-sensitive posts, we offer same-day edited delivery." },
      { q: "Do you offer Reels production packages for multiple pieces per month?", a: "Yes. Monthly Reels packages — 8, 12 or 20 Reels per month — are structured around one or two shoot days with batched editing, so your posting calendar is always stocked with fresh content." },
    ],
  },
  "brand-events": {
    title: "Brand Launch Events Dubai — Fashion Events, Corporate Events & Aftermovies UAE",
    description: "Backyard Studio Official covers brand launch events, fashion events, corporate events, and concert aftermovies across the UAE with the cinematic intensity that makes the event feel as extraordinary in footage as it did in person.\n\nBrand events are one of the UAE's most important marketing channels — and the content produced at them is as valuable as the event itself. Our brand events production team embeds seamlessly into even the largest events, capturing every keynote, entrance, performance, speech, interaction, and atmosphere moment — and delivering content that extends the event's reach to millions who weren't in the room.",
    includes: ["Full-day multi-camera event coverage", "Brand launch & product reveal filming", "Fashion event runway and backstage coverage", "Corporate event photography & video", "Concert and live performance aftermovies", "Same-day social media content delivery", "Highlight film (48-hour delivery)", "Press photography & media-ready files"],
    faqs: [
      { q: "Can you produce aftermovies for concerts and live events?", a: "Yes. Concert and live event aftermovies are among our most cinematic productions — capturing the energy, performance, and atmosphere of live events in a compelling highlight film that audiences who attended love to relive and those who missed wish they had been there." },
      { q: "Do you cover fashion events and runway shows in Dubai?", a: "Yes. Dubai Fashion Week, independent designer shows, retail brand launches, and fashion PR events are all within our regular production portfolio. We cover runway, backstage, front row, and social coverage from a single coordinated team." },
      { q: "Can you produce social media content during the event itself?", a: "Yes. Our same-day social media service produces edited content during the event — delivered to your team within 1 to 2 hours of the key moments happening. This is essential for real-time engagement during brand launches and live events." },
      { q: "Do you cover corporate brand launch events?", a: "Yes. Corporate brand launches — new product reveals, office openings, partnership announcements, award ceremonies — are core event coverage territory. We coordinate photo, video, and same-day social content in a single booking." },
      { q: "What size events do you cover?", a: "From 30-person private brand preview dinners to 10,000-person outdoor concerts and festivals, we scale our crew to match the event's footprint. Large events typically use 4 to 8 crew members covering multi-location and multi-room setups simultaneously." },
    ],
  },
  "pre-post-production": {
    title: "Video Editing & Post-Production Dubai",
    description: "Backyard Studio Official edits and finishes video in Dubai for clients who already have footage, and plans shoots for teams who only need the groundwork done. A 1 to 2 minute social edit from your own clips costs AED 800 to 1,500, and a 1 to 3 minute corporate edit AED 5,000 to 15,000.\n\nPost-production covers the edit, colour, sound, motion graphics, subtitles and exports for each platform. Footage can come from a phone, a mirrorless camera, a drone operator or another production company. Two revision rounds are included.\n\nPre-production covers location scouting across the seven emirates, casting, styling, scheduling and permit coordination. Studios and in-house teams from outside the UAE often book this part alone and bring their own director.",
    includes: ["Video editing in all formats and lengths", "Colour grading in DaVinci Resolve", "Sound cleanup, mixing and licensed music", "Motion graphics, titles and subtitles", "Photo retouching for beauty, product and architecture", "Location scouting across all 7 emirates", "Model and talent casting", "Production scheduling and permit coordination"],
    faqs: [
      { q: "How much does video editing cost in Dubai?", a: "Our published guide prices are AED 800 to 1,500 for a 1 to 2 minute social Reel, AED 3,000 to 8,000 for a wedding highlight film and AED 5,000 to 15,000 for a 1 to 3 minute corporate edit, all from existing footage. A colour grade alone is AED 1,000 to 3,000 per video. The full table is in our post-production pricing guide." },
      { q: "Can you edit footage we shot ourselves?", a: "Yes. Send DSLR, cinema camera, drone, phone, webinar or screen recordings through a cloud link or on a drive. We check the material first and tell you if anything will limit the result." },
      { q: "How do we send you the files?", a: "A cloud link works for most projects. For large shoots, hand over a hard drive in Dubai. Keep your originals until the final files are approved." },
      { q: "How many revisions are included?", a: "Two rounds. Collect everyone's comments into one list for each round. It keeps the edit moving and avoids paying for extra rounds." },
      { q: "Do you offer location scouting as a separate service?", a: "Yes. You receive a location report with photographs, access details and the permission each place needs. Our Dubai filming permit guide explains how that approval works." },
      { q: "Can you cast models and presenters for a Dubai shoot?", a: "Yes. We cast models, presenters, actors and extras through agencies and directly, and handle call times and releases." },
      { q: "Do you offer photo retouching?", a: "Yes. Beauty, product, fashion and architectural retouching are available without a shoot. Send a few sample images for a price per image." },
    ],
  },

  "product-shoots": {
    title: "Product & E-Commerce Photography Dubai",
    description: "Backyard Studio Official photographs products for online stores and marketplaces in Dubai from AED 150 per image, retouched and ready to upload. White-background packshots, lifestyle images and short product videos can come out of the same session.\n\nMost online stores need three things from a shoot: a clean main image that passes marketplace checks, two to five supporting angles, and at least one picture that shows size or use. We plan the shot list by SKU so every product gets the same angles and your category page looks consistent.\n\nYou can deliver products to us in Dubai or we can shoot at your warehouse, shop or office. Send your product list, or a link to your store, and we return a price per image with the number of shoot days.",
    includes: ["White-background packshots", "Lifestyle and in-use images", "Detail and texture close-ups", "360° product photography", "Product reveal and demonstration video", "Background removal and retouching", "File names matched to your SKUs", "Exports for your store, marketplaces and social media"],
    faqs: [
      { q: "How much does product photography cost in Dubai?", a: "From AED 150 per finished image at Backyard Studio Official, excluding VAT. Reflective items such as watches and perfume, clothing on a model, props and styling raise the price. Larger batches usually lower it, because the lighting setup is shared." },
      { q: "Do you shoot for Amazon and Noon listings?", a: "Yes. We shoot the main image on a pure white background and size the files for each marketplace. Marketplaces change their image rules, so we check the current ones for your category before the shoot." },
      { q: "How many products can you photograph in a day?", a: "Usually 30 to 60 simple products, or 10 to 20 when each one needs several angles or styling. The product list decides it, so send that first." },
      { q: "Can you make product videos in the same session?", a: "Yes. Reveal clips, unboxing and short demonstrations can be filmed on the same day, cut vertical for Reels and TikTok or horizontal for your product page." },
      { q: "Do we need to be at the shoot?", a: "No. Many clients send the products with a shot list and approve the first images remotely. Come along if the products need special handling or styling decisions." },
      { q: "Do you photograph fashion and clothing for online stores?", a: "Yes. Ghost-mannequin images start from AED 1,950 per session and on-model from AED 3,050. See the fashion shoots page for campaigns and lookbooks." },
    ],
  },
};

const DEFAULT_SERVICE = {
  title: "Production Service",
  description: "Backyard Studio Official delivers video and photo production across the UAE. Our team combines technical excellence with deep market knowledge to create content that genuinely moves your audience and drives measurable results for your brand.",
  includes: ["Professional crew & equipment", "Creative direction", "Full post-production", "Multi-format delivery", "48hr standard turnaround", "Revisions included"],
  faqs: [
    { q: "How quickly can you start on a project?", a: "For most projects, we can mobilise within 48 to 72 hours of receiving a confirmed brief and deposit." },
    { q: "Do you work across all UAE emirates?", a: "Yes, we cover all 7 UAE emirates and can travel internationally with advance notice." },
    { q: "What is the process for getting started?", a: "Fill in our contact form with your brief, we will respond within 2 hours, and we will schedule a call to scope the project properly." },
    { q: "Are revisions included?", a: "Yes. All our packages include revision rounds, typically 2 rounds of amends on the edit." },
    { q: "Do you offer packages or custom quotes?", a: "We do both. We have starting-point packages, but most clients prefer a custom quote based on their specific needs." },
  ],
};

// ─── Authoritative dynamic service slug list ─────────────────────────────────
// Single source of truth for the EN dynamic service routes: generateStaticParams
// below iterates it, and the notFound() guards in generateMetadata/ServicePage
// use it to reject unknown slugs with a genuine HTTP 404 instead of rendering
// the generic fallback template. The 11 static service folders
// (app/(en)/services/<name>/) are separate routes and are NOT part of this set.
const SERVICE_SLUGS = [
    // Original services
    "event-video-editing", "dvcs", "reels", "same-day-reels",
    "photo-shoots", "social-media-content", "testimonial-videos",
    "ads-shooting", "corporate-films",
    // Phase 2 — vertical-specific
    "social-media-shoots", "automotive", "real-estate",
    "corporate-videography", "podcast", "youtube-content",
    "event-videography", "food", "product-shoots",
    // Phase 3 — category expansions
    "fashion-shoots", "travel-lifestyle", "tv-commercials",
    "car-commercials", "corporate-brand-films", "documentary",
    "hotel-photography", "brand-events",
    "pre-post-production",
    // Phase 4 — live production. Added Aug 2026 when live multi-camera match
    // coverage became an active service. Two earlier sports-broadcast blog
    // posts were retired during the cannibalisation cleanup; both now 301 here
    // so the demand lands on one strong page instead of two competing ones.
    "live-streaming",
    // Phase 5 — life-event niches, added 8 Oct 2026.
    //
    // These three had real commercial intent and NO service page. The only
    // thing serving them was the /locations/<city>/<niche> stubs, many of which
    // Google has put in the "Duplicate without user-selected canonical" bucket
    // because they are near-identical to each other. Giving each intent one
    // strong parent page is the fix for that, not more city variants.
    //
    // They are deliberately written as three different jobs, because they are:
    // a surprise proposal is a covert logistics problem, an anniversary shoot is
    // a returning-couple portrait session, and a child's birthday is chaotic
    // documentary work with consent constraints. Do not merge them into one
    // template — that is exactly what produced the duplicate bucket.
    "engagement-photography",
    "anniversary-photoshoot",
    "birthday-photography",
] as const;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

const SERVICE_METADATA: Record<string, { title: string; description: string; keywords: string[] }> = {
  "same-day-reels": {
    title: "Same-Day Reels Dubai | Event Reel Creator",
    description: "Event and launch Reels filmed and edited the same day in Dubai, from AED 2,500 per half day. Tell us your posting time and we confirm it in writing.",
    keywords: ["same day reels Dubai", "event reel Dubai", "instant reel creator Dubai", "same day event video Dubai", "reel creator Dubai"],
  },
  "live-streaming": {
    // Leads with the price, like /pricing and the homepage. Published rates are
    // the differentiator nobody else in this SERP offers, and live production is
    // a category buyers expect to be quoted privately — so stating a number is
    // the strongest possible signal here.
    title: "Live Streaming & Match Coverage UAE",
    description: "Live multi-camera streaming and match coverage across the UAE from AED 20,000 — vision mixing, instant replay. Published rates, quote in 2 hours.",
    keywords: [
      "live streaming Dubai", "live streaming company Dubai", "live streaming services UAE",
      "live match coverage UAE", "cricket live streaming UAE", "sports live streaming Dubai",
      "multi camera live production Dubai", "event live streaming Dubai",
      "webinar live streaming Dubai", "conference live streaming UAE",
      "live broadcast production Dubai", "RTMP streaming Dubai",
    ],
  },
  "engagement-photography": {
    title: "Engagement & Proposal Photographer Dubai",
    description: "Engagement and surprise proposal photography in Dubai and across the UAE. Hidden-photographer proposal coverage. From AED 1,500, quote in 2 hours.",
    keywords: [
      "engagement photographer Dubai", "surprise proposal photographer Dubai",
      "proposal photographer Dubai", "proposal photoshoot Dubai",
      "engagement photoshoot Dubai", "engagement shoot Abu Dhabi",
      "hidden photographer proposal Dubai", "marriage proposal photography UAE",
      "ring moment photographer Dubai", "engagement photography packages Dubai",
      "couple engagement shoot UAE", "proposal videographer Dubai",
    ],
  },
  "anniversary-photoshoot": {
    title: "Anniversary & Vow Renewal Photoshoot Dubai",
    description: "Anniversary photography in Dubai and the UAE for couples and families — milestone anniversaries. From AED 1,500, quote in 2 hours.",
    keywords: [
      "anniversary photoshoot Dubai", "anniversary photographer Dubai",
      "wedding anniversary photography UAE", "vow renewal photographer Dubai",
      "couples photoshoot Dubai", "milestone anniversary shoot UAE",
      "25th anniversary photoshoot Dubai", "anniversary photography Abu Dhabi",
      "family anniversary portraits Dubai", "recreate wedding photos Dubai",
    ],
  },
  "birthday-photography": {
    title: "Birthday Photographer Dubai & UAE",
    description: "Birthday photography in Dubai and across the UAE — children's parties, first birthday and cake smash sessions. From AED 1,500, quote in 2 hours.",
    keywords: [
      "birthday photographer Dubai", "birthday party photographer Dubai",
      "1st birthday photoshoot Dubai", "cake smash photographer Dubai",
      "kids birthday photographer UAE", "birthday photography Abu Dhabi",
      "children's party photographer Dubai", "birthday videographer Dubai",
      "milestone birthday photographer UAE", "first birthday photography Dubai",
    ],
  },
  "photo-shoots": {
    title: "Wedding & Photo Shoots Dubai",
    description: "A Dubai studio for pre-wedding photoshoots, wedding photography, editorial and lifestyle shoots.",
    keywords: ["best wedding shoot company Dubai", "top wedding shoot company Dubai", "wedding photography Dubai", "pre wedding photoshoot Dubai", "pre wedding photographers Dubai", "wedding photographer Dubai", "Indian wedding photography Dubai", "editorial photography Dubai"],
  },
  "dvcs": {
    title: "DVC Production Company Dubai",
    description: "Top DVC production company in Dubai. High-production digital video commercials for UAE brands — scripted, filmed and delivered across all platforms.",
    keywords: ["DVC production Dubai", "digital video commercial UAE", "video commercial production Dubai", "brand film production Dubai", "best production company Dubai", "film production company Dubai"],
  },
  "reels": {
    title: "Reels Production Dubai | Instagram & TikTok",
    description: "Reels production in Dubai from AED 2,500 per shoot day: concept, filming and vertical edits for Instagram, TikTok and YouTube Shorts, 3 to 8 Reels a day.",
    keywords: ["reels production Dubai", "reels video production service Dubai", "TikTok video production Dubai", "Instagram reels production Dubai", "reels production company Dubai", "short film production Dubai", "social media content creator Dubai", "social media shoots Dubai", "reels videographer Dubai UAE"],
  },
  "social-media-content": {
    title: "Social Media Content Creation Dubai",
    description: "Best social media content creator in Dubai. Professional TikTok, Instagram and YouTube content production — shoots, editing and strategy for UAE brands.",
    keywords: ["social media content creator Dubai", "TikTok content creation Dubai", "Instagram content Dubai", "social media shoots Dubai", "social media production company Dubai", "TikTok videographer Dubai UAE"],
  },
  "ads-shooting": {
    title: "Ad Production Company Dubai",
    description: "Top ads shooting company in Dubai. High-production ad content for Meta, TikTok, YouTube, OOH and broadcast campaigns across UAE.",
    keywords: ["ads shooting Dubai", "ad production company Dubai", "commercial shoot Dubai", "Meta ads video production UAE", "TikTok ads Dubai", "advertising production company UAE"],
  },
  "aerial-drone": {
    title: "Aerial Drone Videography Dubai & UAE",
    description: "Drone videography across all 7 UAE emirates. Best aerial drone production company in Dubai for events, weddings, real estate and commercial shoots.",
    keywords: ["aerial drone videography Dubai", "drone videographer Dubai", "aerial drone service UAE", "drone filming Dubai", "drone photography UAE", "aerial videography Dubai wedding"],
  },
  "corporate-films": {
    title: "Corporate Film Production Dubai",
    description: "Top corporate film production company in Dubai. Brand documentaries, investor films, culture videos and corporate content for UAE businesses",
    keywords: ["corporate films Dubai", "corporate video production Dubai", "corporate filmmaker UAE", "brand documentary Dubai", "investor film production Dubai", "corporate video company UAE"],
  },
  "testimonial-videos": {
    title: "Testimonial Video Production Dubai",
    description: "Professional testimonial video production in Dubai. Authentic, conversion-focused client testimonials for UAE brands — filmed",
    keywords: ["testimonial videos Dubai", "testimonial video production Dubai", "client testimonial filming UAE", "review video production Dubai", "testimonial videographer UAE"],
  },
  "event-video-editing": {
    title: "Event Video Editing | 48-Hour Reels",
    description: "Professional event video editing in Dubai. Colour-graded, sound-designed highlight reels from your raw event footage — delivered within 48 hours.",
    keywords: ["event video editing Dubai", "video editing company Dubai", "highlight reel editing UAE", "event footage editing Dubai", "video post production Dubai UAE"],
  },
  "social-media-shoots": {
    title: "Social Media Shoots Dubai",
    description: "Professional social media videography and photography in Dubai. Combined photo + video shoot days for Instagram, TikTok and YouTube",
    keywords: ["social media videography Dubai", "social media photography Dubai", "social media shoots Dubai UAE", "content creation shoot Dubai", "Instagram photography Dubai", "TikTok videography Dubai"],
  },
  "automotive": {
    title: "Car Photography & Videography Dubai",
    description: "Professional automotive videography and photography in Dubai. Studio and on-location car shoots, dynamic on-road filming, drone aerials",
    keywords: ["automotive videography Dubai", "car photography Dubai", "automotive photography UAE", "car shoot Dubai", "dealership photography Dubai", "vehicle photography UAE"],
  },
  "real-estate": {
    title: "Real Estate Photography & Video Dubai",
    description: "Top real estate videography and photography in Dubai. Property walkthroughs, architectural photography, drone aerials",
    keywords: ["real estate videography Dubai", "property photography Dubai", "real estate photography UAE", "property walkthrough video Dubai", "drone real estate photography Dubai", "architectural photography UAE"],
  },
  "corporate-videography": {
    title: "Corporate Videography Dubai",
    description: "Professional corporate videography and photography in Dubai. Executive headshots, team portraits, office environment shoots",
    keywords: ["corporate videography Dubai", "corporate photography Dubai", "executive headshots Dubai", "business photography UAE", "corporate event photography Dubai", "LinkedIn video production Dubai"],
  },
  "podcast": {
    title: "Podcast Production Company Dubai & UAE",
    description: "Podcast production in Dubai from AED 4,000 per episode: multi-camera video, broadcast audio, editing and social clips, at your office or a partner studio.",
    keywords: ["podcast production Dubai", "podcast production company Dubai", "video podcast production Dubai", "podcast recording Dubai", "podcast production services UAE", "podcast production agency Dubai", "video podcast production UAE"],
  },
  "youtube-content": {
    title: "YouTube Video Production Dubai",
    description: "Professional YouTube video production in Dubai. Full-service YouTube content creation for UAE brands and creators — scripting, filming, editing",
    keywords: ["YouTube videography Dubai", "YouTube video production Dubai", "YouTube content creation UAE", "YouTube channel production Dubai", "YouTube filming Dubai", "video production company YouTube UAE"],
  },
  "event-videography": {
    title: "Event Videography & Photography Dubai",
    description: "Complete event videography and photography in Dubai. Combined photo and video coverage for corporate events, gala dinners, conferences. 48-hour delivery.",
    keywords: ["event videography Dubai", "event photography Dubai", "event videographer UAE", "event photographer Dubai", "corporate event coverage UAE", "event filming Dubai"],
  },
  "food": {
    title: "Food Photography & Videography Dubai",
    description: "Professional food videography and photography in Dubai. Restaurant, F&B, delivery app, and brand food content — styled",
    keywords: ["food videography Dubai", "food photography Dubai", "restaurant photography UAE", "food content creation Dubai", "F&B photography Dubai", "food photographer Dubai UAE"],
  },
  "product-shoots": {
    title: "Product & E-Commerce Photography Dubai",
    description: "Product photography in Dubai from AED 150 per image. White-background and lifestyle shots for Amazon, Noon and your own store, retouched and ready to upload.",
    keywords: ["product photography Dubai", "product videography Dubai", "e-commerce photography UAE", "product shoot Dubai", "Amazon product photography Dubai", "Noon product photography UAE"],
  },
  "fashion-shoots": {
    title: "Fashion Photography & Film Dubai",
    description: "Top fashion photography and videography studio in Dubai. Luxury fashion campaigns, editorial shoots, retail lookbooks, kids fashion",
    keywords: ["fashion photography Dubai", "fashion shoot Dubai", "luxury fashion campaign Dubai", "editorial fashion photography UAE", "fashion videography Dubai", "fashion campaign UAE"],
  },
  "travel-lifestyle": {
    title: "Travel & Lifestyle Campaigns Dubai",
    description: "Professional travel and lifestyle campaign production in Dubai. Hotel and resort photography, wellness shoots, city experience campaigns",
    keywords: ["travel photography Dubai", "lifestyle campaign Dubai", "hotel photography UAE", "resort photography Dubai", "tourism content production UAE", "lifestyle videography Dubai"],
  },
  "tv-commercials": {
    title: "TV Commercial Production Dubai",
    description: "Broadcast-quality TV commercial production in Dubai. Brand commercials, digital ads, social media ad campaigns",
    keywords: ["TV commercial production Dubai", "TVC production Dubai", "brand commercial Dubai", "commercial ad production UAE", "TV advertisement Dubai", "broadcast production company Dubai"],
  },
  "car-commercials": {
    title: "Car Commercial Production House Dubai",
    description: "Cinematic car commercials, launch films and automotive brand films in Dubai from AED 8,000. Concept, crew, studio or location and cut-downs, itemised.",
    keywords: ["car commercial production house", "car commercial production studio", "car commercial production Dubai", "automotive brand film production", "car launch video production", "cinematic car commercial", "automotive commercial production UAE", "luxury car photography Dubai", "car launch film UAE", "vehicle commercial production UAE"],
  },
  "corporate-brand-films": {
    title: "Corporate Brand Films Dubai",
    description: "Professional corporate brand film production in Dubai. Company profile videos, culture documentaries, team photography, office branding shoots",
    keywords: ["corporate brand film Dubai", "company profile video Dubai", "corporate film production UAE", "team photography Dubai", "office branding shoot UAE", "corporate documentary Dubai"],
  },
  "documentary": {
    title: "Documentary Film Production Dubai",
    description: "Professional documentary film production in Dubai. Brand documentaries, magazine editorial shoots, behind-the-scenes content",
    keywords: ["documentary film production Dubai", "documentary filmmaker Dubai UAE", "magazine editorial shoot Dubai", "behind the scenes filming UAE", "culture documentary Dubai", "brand documentary UAE"],
  },
  "hotel-photography": {
    title: "Hotel & Resort Photography Dubai",
    description: "Professional hotel photography and resort campaign production in Dubai. Room photography, F&B lifestyle imagery, spa content, resort campaigns",
    keywords: ["hotel photography Dubai", "resort photography UAE", "hospitality photography Dubai", "hotel campaign production UAE", "property lifestyle photography Dubai", "hotel videography UAE"],
  },
  "reels-production": {
    title: "Reels Production Dubai | TikTok & Shorts",
    description: "Specialist Reels and short-form content production in Dubai. Instagram Reels, TikTok-style videos, YouTube Shorts",
    keywords: ["reels production Dubai", "TikTok video production Dubai", "short form content Dubai UAE", "influencer campaign shoot Dubai", "Instagram reels production UAE", "social media video production Dubai"],
  },
  "brand-events": {
    title: "Brand Launch Event Films Dubai",
    description: "Full-service brand launch event coverage in Dubai. Fashion events, corporate events, concert aftermovies",
    keywords: ["brand launch event coverage Dubai", "fashion event photography UAE", "corporate event filming Dubai", "event aftermovie Dubai", "concert filming UAE", "brand event production Dubai"],
  },
  "pre-post-production": {
    title: "Video Editing & Post-Production Dubai",
    description: "Already have footage? Social edits AED 800 to 1,500, corporate edits AED 5,000 to 15,000. Colour, sound, subtitles and two revision rounds, in Dubai.",
    keywords: ["location scouting Dubai", "model casting Dubai UAE", "video editing company Dubai", "colour grading Dubai", "photo retouching UAE", "post production company Dubai"],
  },
};

/**
 * Service slugs that also exist under /ar, /ru and /zh.
 *
 * Only these get an hreflang `languages` map. The locale pages already declare
 * one pointing back here, and hreflang is only honoured when it is reciprocal —
 * before 8 Oct 2026 the English side declared nothing, so Google discarded the
 * annotation for every one of these clusters and the translations competed with
 * the English pages instead of complementing them.
 *
 * Slugs deliberately NOT in this list:
 *   - live-streaming, engagement-photography, anniversary-photoshoot,
 *     birthday-photography — English-only so far. Claiming a translation that
 *     does not exist would point hreflang at a 404.
 *   - aerial-drone — 308s in all four languages; drone is not a bookable
 *     service. Do not reintroduce it here.
 *
 * Source: generateStaticParams in app/<locale>/services/[slug]/page.tsx.
 * If a service is translated later, add the slug here in the same commit.
 */
const LOCALISED_SERVICE_SLUGS = new Set([
  "event-video-editing", "dvcs", "reels",
  "photo-shoots", "social-media-content", "testimonial-videos",
  "ads-shooting", "corporate-films", "social-media-shoots",
  "automotive", "real-estate", "corporate-videography", "podcast",
  "youtube-content", "event-videography", "food", "product-shoots",
  "fashion-shoots", "travel-lifestyle", "tv-commercials",
  "car-commercials", "corporate-brand-films", "documentary",
  "hotel-photography", "brand-events",
  "pre-post-production",
]);

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // Unknown dynamic slugs must 404 genuinely — never render a generic shell.
  if (!(SERVICE_SLUGS as readonly string[]).includes(params.slug)) notFound();
  const custom = SERVICE_METADATA[params.slug];
  const pageUrl = `https://www.backyardstudioofficial.com/services/${params.slug}`;
  const alternates = LOCALISED_SERVICE_SLUGS.has(params.slug)
    ? alternatesFor(`/services/${params.slug}`)
    : { canonical: pageUrl };
  if (custom) {
    return {
      // SERVICE_METADATA titles were authored with the brand already appended,
      // and the (en) layout template appends it again -> 99-char titles like
      // "Event Shoots Dubai | ... UAE - Backyard Studio | Backyard Studio",
      // truncated by Google at ~60. Strip here so the brand lands exactly once.
      title: stripBrandSuffix(custom.title),
      description: custom.description,
      keywords: custom.keywords,
      alternates,
      openGraph: {
        // openGraph does not inherit the template, so add the brand explicitly.
        title: withBrand(custom.title),
        description: custom.description,
        url: pageUrl,
        siteName: "Backyard Studio Official",
        locale: "en_AE",
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: custom.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: custom.title,
        description: custom.description,
        images: ["/og-image.jpg"],
      },
    };
  }
  const s = SERVICE_DATA[params.slug] || DEFAULT_SERVICE;
  const fmtSlug = params.slug.replace(/-/g, " ");
  return {
    title: `${s.title} in Dubai UAE`,
    description: `Professional ${fmtSlug} services across Dubai, Abu Dhabi and all UAE. ${s.description.substring(0, 120)}...`,
    alternates,
    openGraph: {
      title: `${s.title} — Dubai, UAE | Backyard Studio Official`,
      description: `Professional ${fmtSlug} in Dubai and all UAE emirates. Free quote in 2 hours.`,
      url: pageUrl,
      siteName: "Backyard Studio Official",
      locale: "en_AE",
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${s.title} — Backyard Studio Official Dubai` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.title} in Dubai UAE`,
      description: `Professional ${fmtSlug} in Dubai and all UAE emirates.`,
      images: ["/og-image.jpg"],
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  // Same guard as generateMetadata: unknown slugs produce a real HTTP 404.
  if (!(SERVICE_SLUGS as readonly string[]).includes(params.slug)) notFound();
  const service = SERVICE_DATA[params.slug] || {
    ...DEFAULT_SERVICE,
    title: params.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  };
  const imgs  = SERVICE_IMAGES[params.slug] || DEFAULT_IMAGES;
  const video = SERVICE_VIDEOS[params.slug] || null;
  const price = ENTRY_PRICES[params.slug];
  const whatsappHref = waLink(`Hi Backyard Studio, I'd like a quote for ${service.title}.`);
  // The answer box already shows the opening sentence, so the article starts
  // with whatever follows it instead of repeating it.
  const paragraphs = service.description.split("\n\n");
  const opening = firstSentence(paragraphs[0]);
  const body = [paragraphs[0].replace(/\s+/g, " ").trim().slice(opening.length).trim(), ...paragraphs.slice(1)].filter(Boolean);
  const pageUrl = `https://www.backyardstudioofficial.com/services/${params.slug}`;
  const planningGuides = ({
    "corporate-films": [
      { label: "Corporate video cost guide", href: "/blog/corporate-videography-uae-pricing-process-booking-guide-2026" },
      { label: "Corporate video ROI calculator", href: "/guides/corporate-video-roi" },
      { label: "Free production brief template", href: "/guides/video-production-brief-template" },
      { label: "Watch our films", href: "/portfolio" },
    ],
    "corporate-videography": [
      { label: "Corporate video cost guide", href: "/blog/corporate-videography-uae-pricing-process-booking-guide-2026" },
      { label: "Corporate video ROI calculator", href: "/guides/corporate-video-roi" },
      { label: "Free production brief template", href: "/guides/video-production-brief-template" },
    ],
    "corporate-brand-films": [
      { label: "Corporate video cost guide", href: "/blog/corporate-videography-uae-pricing-process-booking-guide-2026" },
      { label: "Corporate video ROI calculator", href: "/guides/corporate-video-roi" },
      { label: "Watch our films", href: "/portfolio" },
    ],
    "pre-post-production": [
      { label: "Editing and post-production price table", href: "/blog/video-editing-post-production-only-services-uae-already-have-the-footage-pricing-guide-2026" },
      { label: "Dubai filming permit guide", href: "/guides/dubai-filming-permit" },
      { label: "Free production brief template", href: "/guides/video-production-brief-template" },
    ],
    "ads-shooting": [
      { label: "Corporate video ROI calculator", href: "/guides/corporate-video-roi" },
      { label: "Free production brief template", href: "/guides/video-production-brief-template" },
    ],
    "real-estate": [
      { label: "Drone filming checklist", href: "/guides/drone-filming-checklist-dubai" },
      { label: "Dubai filming permit guide", href: "/guides/dubai-filming-permit" },
    ],
    "podcast": [
      { label: "How to start a podcast in the UAE", href: "/blog/video-podcast-production-dubai-2026" },
      { label: "Free production brief template", href: "/guides/video-production-brief-template" },
      { label: "UAE video production cost report", href: "/uae-video-production-cost-report-2026" },
    ],
  } as Record<string, { label: string; href: string }[]>)[params.slug] ?? [];
  const serviceBreadcrumb = breadcrumbSchema([
    { name: "Home", url: "https://www.backyardstudioofficial.com" },
    { name: "Services", url: "https://www.backyardstudioofficial.com/services" },
    { name: service.title, url: pageUrl },
  ]);
  const serviceFaqSchema = service.faqs.length > 0
    ? faqSchema(service.faqs.map((f) => ({ question: f.q, answer: f.a })))
    : null;
  const serviceSchema = servicePageSchema({
    name: service.title,
    description: service.description.split("\n")[0],
    url: pageUrl,
    price: ENTRY_PRICES[params.slug] ? String(ENTRY_PRICES[params.slug].amount) : undefined,
  });

  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {serviceFaqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceFaqSchema) }} />
      )}
      {/* Cinematic hero */}
      <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <Image src={imgs.hero} alt={service.title} fill className="object-cover img-cinematic" sizes="100vw" priority />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.75) 100%)" }} />
        <div className="relative container-xl h-full flex flex-col justify-end pb-12">
          <Link href="/services" className="inline-flex items-center gap-2 text-silver/75 hover:text-gold transition-colors text-xs mb-4">
            <ArrowLeft size={14} /> All Services
          </Link>
          <p className="eyebrow mb-3">Backyard Studio Official</p>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-cream">{service.title.toUpperCase()}</h1>
        </div>
      </div>

      <div className="container-xl pt-10">
        <AnswerSummary
          answer={firstParagraph(service.description)}
          takeaways={[
            ...(price
              ? [<span key="price">From {formatAed(price.amount)} {price.unit}, excluding VAT. <Link href="/pricing" className="link-gold">See published pricing</Link></span>]
              : []),
            ...service.includes.slice(0, 2),
            "Available across all seven UAE emirates, subject to location access and any required permissions.",
          ]}
        />
      </div>

      {/* Main content */}
      <section className="section-pad" style={{ background: "var(--black)" }}>
        <div className="container-xl grid lg:grid-cols-3 gap-16">

          {/* Content column */}
          <div className="lg:col-span-2 space-y-6">
            {body.map((para, i) => (
              <p key={i} className={`${i === 0 ? "text-cream/90" : "text-silver/80"} leading-relaxed text-base`}>{para}</p>
            ))}

            {/* Gallery grid */}
            {imgs.gallery.length > 0 && (
              <div className="mt-12">
                <p className="eyebrow mb-6">Visual references</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {imgs.gallery.map((src, i) => (
                    <div key={i} className={`relative overflow-hidden group ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}>
                      <div className={`relative ${i === 0 ? "aspect-square md:h-full md:min-h-[280px]" : "aspect-video"}`}>
                        <Image
                          src={src}
                          alt={`Visual reference ${i + 1} for ${service.title}`}
                          fill
                          className="object-cover img-cinematic transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                        <div className="absolute top-2 left-2 w-5 h-5 border-t border-l border-gold/0 group-hover:border-gold/60 transition-all duration-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video embed */}
            {video && (
              <div className="mt-12">
                <p className="eyebrow mb-6">Watch our work</p>
                <div className="overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                  <VimeoEmbed
                    vimeoId={video.id}
                    poster={video.poster}
                    title={video.title}
                    aspectRatio="16/9"
                  />
                </div>
                <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
                  {video.title}. Produced by Backyard Studio Official.
                </p>
              </div>
            )}

            {/* What's included */}
            <div className="mt-12">
              <h2 className="font-display text-4xl text-cream mb-8">WHAT IS INCLUDED</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.includes.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check size={16} className="shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
                    <span className="text-silver/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="mt-12">
              <h2 className="font-display text-4xl text-cream mb-8">FAQs</h2>
              <div className="border-t" style={{ borderColor: "var(--border)" }}>
                {service.faqs.map((faq, i) => (
                  <details key={faq.q} open={i === 0} className="faq-item group">
                    <summary>
                      <h3>{faq.q}</h3>
                      <ChevronDown size={18} aria-hidden="true" className="faq-item__icon" />
                    </summary>
                    <p>{faq.a}</p>
                    {params.slug === "reels" && faq.q.toLowerCase().includes("cost") && (
                      <Link href="/uae-video-production-cost-report-2026#faq" className="inline-block pb-6 text-xs link-gold">
                        Compare Reels AED bands in the UAE Cost Report FAQ →
                      </Link>
                    )}
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5 lg:pt-2">
            <div className="p-8 border" style={{ borderColor: "var(--gold)", background: "var(--black-2)" }}>
              {price ? (
                <>
                  <p className="text-sm text-silver/80">Starts from</p>
                  <p className="font-display text-5xl text-cream mt-1">{formatAed(price.amount)}</p>
                  <p className="text-sm text-silver/80 mb-6">{price.unit}, excluding VAT</p>
                </>
              ) : (
                <h2 className="font-display text-3xl text-cream mb-4">Get a quote</h2>
              )}
              <Link href={`/contact#${params.slug}`} className="btn-gold w-full justify-center flex items-center gap-2 mb-3">
                <span>Get an itemised quote</span> <ArrowUpRight size={14} />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-outline w-full justify-center flex items-center gap-2">
                <span>Ask on WhatsApp</span>
              </a>
              <p className="text-sm text-silver/80 mt-4 leading-relaxed">We reply within 2 hours, every day.</p>
            </div>
            <div className="p-6 border" style={{ borderColor: "var(--border)", background: "var(--black-2)" }}>
              <p className="text-[0.65rem] tracking-widest uppercase mb-4" style={{ color: "var(--muted)" }}>Available across</p>
              <div className="flex flex-wrap gap-2">
                {["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "RAK", "Fujairah", "UAQ"].map((c) => (
                  <span key={c} className="text-xs px-3 py-1 border text-silver/75" style={{ borderColor: "var(--border)" }}>{c}</span>
                ))}
              </div>
            </div>
            <div className="p-6 border" style={{ borderColor: "var(--border)", background: "var(--black-2)" }}>
              <p className="text-[0.65rem] tracking-widest uppercase mb-3" style={{ color: "var(--muted)" }}>Explore</p>
              <div className="space-y-2 text-sm">
                <Link href="/" className="block text-silver/70 hover:text-gold transition-colors">Home →</Link>
                <Link href="/pricing" className="block text-silver/70 hover:text-gold transition-colors">Pricing →</Link>
                <Link href="/portfolio" className="block text-silver/70 hover:text-gold transition-colors">Portfolio →</Link>
                {params.slug === "same-day-reels" && (
                  <>
                    <Link href="/services/reels" className="block text-silver/75 hover:text-gold transition-colors">Planned Reels production →</Link>
                    <Link href="/services/event-videography" className="block text-silver/75 hover:text-gold transition-colors">Event videography →</Link>
                  </>
                )}
                {["event-videography", "brand-events", "social-media-shoots", "social-media-content"].includes(params.slug) && (
                  <Link href="/services/same-day-reels" className="block text-silver/75 hover:text-gold transition-colors">Same-day Reels →</Link>
                )}
                {params.slug === "reels" && (
                  <>
                    <Link href="/services/same-day-reels" className="block text-silver/75 hover:text-gold transition-colors">Same-day Reels →</Link>
                    <Link href="/uae-video-production-cost-report-2026#rate-bands" className="block text-silver/70 hover:text-gold transition-colors">AED Cost Report — Reels bands →</Link>
                  </>
                )}
                {["automotive", "car-commercials"].includes(params.slug) && (
                  <Link href="/industries/automotive" className="block text-silver/70 hover:text-gold transition-colors">Automotive Industry →</Link>
                )}
                {params.slug === "car-commercials" && (
                  <Link href="/pricing" className="block text-silver/70 hover:text-gold transition-colors">Published Pricing →</Link>
                )}
              </div>
            </div>
            {planningGuides.length > 0 && (
              <div className="p-6 border" style={{ borderColor: "var(--gold)", background: "var(--black-2)" }}>
                <p className="text-[0.65rem] tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>Plan the production</p>
                <div className="space-y-3">
                  {planningGuides.map((guide) => (
                    <Link key={guide.href} href={guide.href} className="block text-sm text-silver/70 hover:text-gold transition-colors">
                      {guide.label} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ── OUR OWN FOOTAGE FOR THIS SERVICE (schema-backed, zero new URLs) ── */}
      {SERVICE_YOUTUBE[params.slug] && (
        <VideoProofSection
          videoKey={SERVICE_YOUTUBE[params.slug].key}
          heading={SERVICE_YOUTUBE[params.slug].heading}
          lead={SERVICE_YOUTUBE[params.slug].lead}
        />
      )}
    </div>
  );
}
