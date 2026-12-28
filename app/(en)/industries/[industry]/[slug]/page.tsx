import WorkGrid from "@/components/shared/WorkGrid";
import { HOLIDAY_HOME_WORK } from "@/lib/work";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NextLinks from "@/components/shared/NextLinks";
import { SPORT_GUIDES } from "@/lib/searchQuestions";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import { breadcrumbSchema, faqSchema } from "@/lib/structuredData";
import VideoProofSection from "@/components/shared/VideoProofSection";
import type { VIDEOS } from "@/lib/videos";
import AnswerSummary, { firstParagraph } from "@/components/shared/AnswerSummary";

/* ─── Sub-Industry Data ──────────────────────────────────────────────── */

const SUB_INDUSTRY_DATA: Record<string, Record<string, {
  parentSlug: string;
  parentName: string;
  name: string;
  tagline: string;
  heroImage: string;
  heroImageAlt?: string;
  heroPosition?: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  challenge: string;
  solution: string;
  services: { label: string; href: string; desc: string }[];
  results?: { stat: string; label: string }[];
  caseStudy?: { title: string; client: string; result: string; body: string };
  experience?: {
    eyebrow: string;
    heading: string;
    body: string;
    points: string[];
    publicReferences?: { name: string; href: string; label: string }[];
    evidenceImage?: { src: string; alt: string; caption: string; position?: string };
  };
  faqs: { q: string; a: string }[];
  relatedLocations: { label: string; href: string }[];
  relatedPosts: { title: string; href: string }[];
  /** See the same field on INDUSTRY_DATA — only set where the footage is real. */
  video?: { key: keyof typeof VIDEOS; heading: string; lead: string };
}>> = {

  /* ── SPORTS ── */
  "sports": {

    "padel": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Padel Tournament Production",
      tagline: "UAE Padel Content — From Court to Feed",
      heroImage: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1920&q=80",
      metaTitle: "Padel Video Production UAE | Backyard Studio",
      metaDescription: "Padel tournament video and photography in UAE. Match coverage, drone aerials, sponsor reels and same-day social cuts. Dubai, Abu Dhabi, RAK. Free quote.",
      keywords: ["padel video production UAE","padel photography Dubai","padel tournament coverage UAE","padel event filming Dubai","padel highlights reel UAE","padel social media content Dubai","padel sponsor content UAE","padel drone filming Dubai"],
      intro: "Padel is the fastest-growing sport in the UAE. From World Padel Tour events at Coca-Cola Arena to local club tournaments in Business Bay, Yas Island, and Ras Al Khaimah, the sport's community has grown from a few thousand enthusiasts five years ago to tens of thousands of regular players today — with a digital audience that's larger still.\n\nBackyard Studio Official produces padel content for tournament organisers, clubs, sponsors, and the sport's fastest-rising players. We cover padel events at every scale — from a 16-draw club tournament to a 200-player open with international ranked players — with the same quality standard and delivery speed.\n\nPadel content has a specific production requirement that distinguishes it from most other sports: it needs to be fast and vertical. Players and fans consume padel content primarily on Instagram and TikTok, and the expectations for highlight turnaround have been set by international padel content accounts that post within minutes of a rally ending. If your tournament content isn't live before the players have left the venue, you've missed the peak engagement window.\n\nWe build the production schedule around that reality. An on-site editor with a laptop, pre-built edit template, and direct upload workflow means a 90-second highlight reel of a day's best points can be live on the tournament's Instagram account before the last match is finished.",
      challenge: "Padel courts are challenging filming environments — glass walls create glare and reflection, court depth is difficult to represent in two dimensions, and the fast pace of the sport requires high frame rates and precise timing to capture rally sequences that look compelling on a 9:16 screen. Most generalist sports videographers who haven't shot padel before underestimate these specific production requirements.",
      solution: "We have developed a padel-specific production setup — court positioning optimised for glass wall management, frame rate selection for rally playback, and an editing workflow that identifies the best exchanges quickly rather than reviewing hours of footage. Our drone setup for outdoor padel venues is fully permitted and adds aerial context that shows the full court, club environment, and event scale in a single shot.",
      services: [
        { label: "Tournament Coverage — Full Day", href: "/services/event-videography", desc: "Multi-camera match coverage, on-site editing, same-day highlights, and full tournament recap film." },
        { label: "Same-Day Social Highlights", href: "/services/event-video-editing", desc: "90-second vertical highlight reel delivered before the tournament ends — for Instagram and TikTok." },
        { label: "Sponsor Activation Reels", href: "/services/dvcs", desc: "Branded sponsor content from live tournament footage — delivered within 6 hours of final match." },
        { label: "Player Profile Photography", href: "/services/photo-shoots", desc: "Action photography, profile portraits, and sponsor integration content for padel players." },
        { label: "Season Content Packages", href: "/services/social-media-content", desc: "Long-term padel content packages for clubs, academies, and league organisers." },
      ],
      results: [
        { stat: "Same Day", label: "Highlight reel delivery guaranteed" },
        { stat: "Aerial", label: "Drone coverage for outdoor padel venues" },
        { stat: "9:16", label: "Vertical-first production for social" },
        { stat: "4K", label: "All padel content in 4K" },
      ],
      caseStudy: {
        title: "UAE Padel Open Tournament Coverage",
        client: "Padel Tournament Organiser, Dubai",
        result: "Tournament Instagram gained 2,800 followers in one day; main draw sold out the following year",
        body: "A 3-day padel open tournament in Dubai needed content that would build the event's social presence and attract sponsor interest for future editions. We deployed a 2-camera match coverage setup, on-site editor, and drone coverage for outdoor aerial sequences.\n\nSame-day highlights were live on the tournament's Instagram within 90 minutes of each day's final match. Sponsor reels for the title sponsor and two category sponsors were delivered the morning after each day's play for posting on the sponsors' own channels.\n\nThe tournament's Instagram account grew by 2,800 followers over the 3 tournament days. The following year's main draw sold out in 48 hours — with the organiser attributing the turnaround directly to the content quality from the previous year."
      },
      faqs: [
        { q: "How much does padel tournament coverage cost in UAE?", a: "Padel tournament coverage starts from AED 4,500 for a single-day tournament with a 2-person crew delivering same-day highlights. Multi-day tournament packages are priced per day with discounts for longer engagements. Full tournament packages including drone, same-day social, sponsor reels, and full recap film start from AED 12,000 for a 2-day event." },
        { q: "Can you film indoors at padel clubs with glass walls?", a: "Yes. We have developed specific production approaches for indoor padel courts — managing glass wall reflections, artificial lighting environments, and the specific court geometry that makes padel challenging to film well. Most of our padel production is at indoor venues." },
        { q: "How quickly are same-day highlights delivered?", a: "Our commitment is same-day delivery — meaning highlights are live before midnight on the day of play. For peak engagement, we target delivery within 90 minutes of the final match ending on each tournament day. This requires an on-site editor, which is included in all our tournament packages." },
        { q: "Do you produce content for padel clubs as well as tournaments?", a: "Yes. We produce padel club branding content, coach and academy promotional videos, membership recruitment campaigns, and ongoing social media content packages for padel clubs across UAE. Many of our padel clients are clubs that first hired us for a tournament and then continued on a monthly content retainer." },
      ],
      relatedLocations: [
        { label: "Dubai Padel Courts", href: "/locations/dubai" },
        { label: "Abu Dhabi Padel", href: "/locations/abu-dhabi" },
        { label: "RAK Padel", href: "/locations/ras-al-khaimah" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Video Production UAE", href: "/industries/sports" },
      ],
    },

    "cycling": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Cycling Event Photography & Video",
      tagline: "UAE Cycling Content — From Gran Fondo to Downtown Criterium",
      heroImage: "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=1920&q=80",
      metaTitle: "Cycling Event Video Dubai UAE | Backyard Studio",
      metaDescription: "Cycling event photography and video production in UAE. Race coverage, drone aerials, social highlights and sponsor content. Dubai, Abu Dhabi, RAK. Free quote.",
      keywords: ["cycling event video Dubai","cycling photography UAE","race coverage Dubai","gran fondo video UAE","cycling tournament photography Dubai","bike race filming UAE","cycling drone Dubai","cycling social media content UAE"],
      intro: "Cycling in the UAE has gone from a niche pursuit to one of the country's most organised amateur sports. The UAE Cycling Tour attracts WorldTour professionals, the Gran Fondo calendar runs from October through March, and club criteriums are now weekly fixtures at venues across Dubai, Abu Dhabi, and Ras Al Khaimah. Behind the scenes, cycling content demand has grown in lockstep with event numbers — clubs, sponsors, and event organisers all need photography and video that captures the sport's speed, colour, and scale.\n\nBackyard Studio Official produces cycling event content across all formats: multi-day stage races, closed-circuit criteriums, sportive mass participation events, and club training camps. Our production setups are designed for the specific requirements of cycling photography — fast-moving subjects on open roads, finish line sequences, peloton aerials, and the narrative arc of a multi-stage race that needs a complete documentary edit as its primary deliverable.\n\nFor cycling event organisers, content serves three commercial purposes: post-event participant satisfaction (riders want to see themselves), sponsorship value delivery (sponsors need evidence of logo visibility and audience reach), and next-year registration marketing (compelling content from this year's event drives sign-ups for the next). We produce all three content types simultaneously from the same event coverage, which maximises production efficiency without requiring separate shoots for each purpose.\n\nFor cycling brands — apparel, equipment, nutrition, training platforms — UAE's cycling community provides a highly targeted and engaged audience. Cycling brand content in the UAE needs to reflect the local riding environment: early morning desert rides, coastal bike paths, Jebel Jais mountain stages, and the social culture of coffee stops after a club ride. We produce cycling brand content that feels specific to the UAE cycling scene rather than repurposed from European or American cycling markets.",
      challenge: "Cycling is one of the most technically demanding sports to cover well. Riders move at 40 to 60 kilometres per hour, the peloton is constantly changing shape, and the best moments — an attack, a sprint finish, a bunch crash — are unpredictable and over in seconds. Most videographers who cover cycling for the first time miss the key moments because they haven't built the anticipation and positioning that comes from understanding the sport's dynamics.",
      solution: "Our cycling production team includes crew who ride competitively and understand race dynamics from the inside. We position cameras at the finish line, in the follow vehicle, at key technical sections, and at feed zones — all informed by knowledge of where the race's decisive moments are most likely to happen. Drone coverage adds the aerial perspective that shows the peloton's scale and the landscape context that makes UAE cycling content distinctive.",
      services: [
        { label: "Race Day Coverage", href: "/services/event-videography", desc: "Multi-camera race coverage with follow vehicles, finish line positions, and drone aerials." },
        { label: "Social Highlight Reels", href: "/services/reels", desc: "Same-day social highlights for race Instagram and TikTok — delivered before riders leave the venue." },
        { label: "Sponsor Activation Content", href: "/services/dvcs", desc: "Branded sponsor reels from race footage — logo visibility evidence and activation content." },
        { label: "Race Photography", href: "/services/photo-shoots", desc: "Action photography, finish line sequences, portrait sessions, and post-race social content." },
        { label: "Cycling Brand Films", href: "/services/corporate-brand-films", desc: "Brand content for cycling apparel, equipment, and nutrition brands — UAE-specific locations." },
      ],
      results: [
        { stat: "Same Day", label: "Social highlight delivery at race finish" },
        { stat: "Aerial", label: "Drone coverage for peloton aerials" },
        { stat: "All UAE", label: "Race coverage across all 7 emirates" },
        { stat: "4K", label: "All cycling content in 4K" },
      ],
      caseStudy: {
        title: "UAE Gran Fondo — Full Event Coverage",
        client: "International Cycling Event Organiser, UAE",
        result: "2,400 participant content downloads in 24 hours; next year registration 40% higher",
        body: "A 1,200-rider gran fondo in RAK needed content that would satisfy participants, deliver sponsor value, and drive next-year registration. We deployed 6 photographers and videographers across the route, a drone for aerial peloton sequences over the Hajar Mountain stage, and an on-site editor for same-day social delivery.\n\nDeliverables: 1,400 edited photographs available for participant download within 24 hours, 4-minute event documentary for YouTube, 12 social highlight reels, and individual sponsor activation videos for the 4 category sponsors.\n\nParticipant photo download rate was 87% within 48 hours. The event's social content reached 340,000 UAE cycling community accounts. The following year's registration opened with a 40% increase in sign-ups compared to the previous year — which the organiser attributed directly to content quality.",
      },
      faqs: [
        { q: "Can you follow the race on the road for moving action shots?", a: "Yes. We use follow vehicles — motorcycles with camera operators and cars for video capture — to follow the race in motion. This allows us to capture in-race action footage alongside the riders rather than only from fixed positions. Follow vehicle access is coordinated with the race director and UAE road authorities as part of our event production planning." },
        { q: "How do you handle drone permits for open road cycling events?", a: "Open road cycling events in UAE require aviation clearance for drone operations plus coordination with the relevant emirate road authority and police. We manage all permit applications as part of our event production management. Lead time for cycling event drone permits is typically 5 to 7 business days, so we recommend confirming production requirements at least 2 weeks before the event." },
        { q: "Do you produce content for club rides and smaller cycling events?", a: "Yes. We cover cycling events at every scale, from 20-rider club criteriums to 2,000-participant gran fondos. Smaller events typically use a 2-person crew with one camera operator and one drone pilot, with highlights delivered within 48 hours. Pricing scales with crew size and deliverable volume." },
        { q: "Can you produce content for cycling kit and equipment brands?", a: "Yes. Cycling brand content production is a separate service from event coverage. Brand shoots use UAE's cycling environments — desert roads, coastal paths, mountain stages — to produce campaign imagery and video for apparel brands, component manufacturers, and nutrition companies. We can combine a brand shoot day with an event coverage commission to maximise cost efficiency." },
      ],
      relatedLocations: [
        { label: "Dubai Cycling Routes", href: "/locations/dubai" },
        { label: "RAK Jebel Jais Cycling", href: "/locations/ras-al-khaimah" },
        { label: "Abu Dhabi Cycling", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "running": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Running Event Photography & Video",
      tagline: "Marathon and Race Content for UAE Running Events",
      heroImage: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1920&q=80",
      metaTitle: "Running Event Photography Dubai UAE | Backyard Studio",
      metaDescription: "Marathon and running event photography and video in UAE. Finish line coverage, drone aerials, participant photos and sponsor content. Free quote in 2 hours.",
      keywords: ["marathon photography Dubai","running event video UAE","race photography Dubai","Dubai Marathon coverage","10K event photography UAE","running event content Dubai","finish line photography UAE","running race video Dubai"],
      intro: "The UAE running calendar is one of the most active in the region. The Dubai Marathon, the Abu Dhabi Marathon, and dozens of 10K, 5K, and trail running events keep the running community busy from October through April, with night races extending the season through summer months. Backyard Studio Official produces content for running events across the full scale spectrum — from community 5K charity runs to major marathons with elite fields and international media coverage.\n\nRunning event photography and video serves a market that most event organisers underestimate: participants. Every runner who finishes a race wants photographic evidence of the moment, and the social sharing of race photos drives significant organic reach for event brands. The event that provides professional finish line photography with same-day download access gets more user-generated social posts, more community engagement, and more word-of-mouth marketing than the event that hands out medals without content.\n\nFor sponsors of running events, content requirements have become increasingly sophisticated. A title sponsor of a 5,000-participant race needs more than a logo on the finish line banner — they need a content package that documents their activation, shows their brand in context with the event's community, and provides social assets for their own channels. We produce sponsor-specific content simultaneously with main event coverage, so each sponsor gets a dedicated content deliverable without requiring additional production days.\n\nFor running brands — footwear, apparel, nutrition, GPS watches, training apps — UAE's running community provides an engaged and commercially valuable audience. We produce running brand content across UAE's most visually distinctive running environments: the Dubai Creek waterfront at dawn, the Abu Dhabi Corniche at sunrise, and the trail environments around Hatta and the Hajar Mountains.",
      challenge: "Running event photography requires managing large numbers of participants across extended distances and timeframes. A 5,000-person marathon requires photographers at multiple course positions, a finish line setup that can capture every finisher without missing key moments, and a post-processing workflow that delivers individual participant photos at scale within 24 hours.",
      solution: "We staff running events with the appropriate crew number for the participant count and course length, and we use a systematic finish line photography setup — multiple cameras covering different finish zones, a consistent backdrop, and participant bib number tagging in post-processing that allows runners to search for their own photos. For social highlights, we prioritise the first finishers, the mass start, and the emotional finish line moments that generate the highest social engagement.",
      services: [
        { label: "Finish Line Photography", href: "/services/photo-shoots", desc: "Professional finish line photography with participant tagging and same-day download access." },
        { label: "Race Video & Highlight Film", href: "/services/event-videography", desc: "Full race video coverage with highlight film for event brand channels and post-event marketing." },
        { label: "Social Media Content", href: "/services/reels", desc: "Same-day highlight Reels, Instagram Stories, and TikTok content for event social channels." },
        { label: "Sponsor Activation Content", href: "/services/dvcs", desc: "Branded content for event title sponsors and category sponsors — delivered within 48 hours." },
        { label: "Running Brand Campaigns", href: "/services/corporate-brand-films", desc: "Brand film and photography for running footwear, apparel, and nutrition brands — UAE locations." },
      ],
      results: [
        { stat: "24h", label: "Participant photo delivery standard" },
        { stat: "Same Day", label: "Social highlights at event finish" },
        { stat: "Aerial", label: "Drone coverage for mass start aerials" },
        { stat: "All UAE", label: "Event coverage across all 7 emirates" },
      ],
      caseStudy: {
        title: "Dubai 10K Run — Full Event Coverage",
        client: "Corporate Running Event, Dubai",
        result: "4,200 participant photo downloads in 48 hours; event NPS score increased 18 points",
        body: "A 3,500-participant corporate 10K in Dubai Business Bay needed finish line photography, a highlight video, and sponsor content for 3 activation partners. Previous years had used a single photographer and produced inconsistent results — many participants couldn't find their finish photo.\n\nWe deployed 4 photographers at the finish line with a systematic coverage protocol, a video team covering the mass start, mid-course action, and finish atmosphere, and a drone for the starting gun aerial. Post-processing included bib number tagging for searchable participant access.\n\nParticipant photo download rate was 76% within 48 hours. Post-event survey NPS score for the event increased 18 points compared to the previous year, with photography quality the most-mentioned positive in written feedback. All 3 sponsors shared their activation content packages on their own LinkedIn and Instagram channels within 3 days.",
      },
      faqs: [
        { q: "How do participants access their finish line photos?", a: "We provide participants with a download link either via the event app, email, or a QR code at the finish area. Photos are searchable by bib number, which we tag during post-processing. Standard delivery is 24 hours after the event for most race sizes, with 48 hours for very large events above 10,000 participants." },
        { q: "Can you cover trail running events in the UAE mountains?", a: "Yes. We cover trail running events in the Hajar Mountains, Hatta, and the Northern Emirates mountain environments. Trail events require specific logistics — follow vehicle access is limited on mountain trails, so we position crew at key technical sections, summits, and finish areas, with drone coverage for mountain aerials where permitted." },
        { q: "How many photographers do you deploy for a large marathon?", a: "For an event of 5,000 participants, we typically deploy 6 to 8 photographers across the finish line, course positions, and start area, plus a dedicated video team. For events over 10,000 participants, we scale accordingly. We provide a crew recommendation based on your participant count, course layout, and deliverable requirements." },
        { q: "Do you produce content for virtual races and hybrid events?", a: "Yes. We produce content packages for virtual race events and hybrid events that combine in-person and remote participation. For virtual races, we typically produce a highlight film from the in-person hub, social content from participant submissions, and brand content for the race's physical product partnerships. We can advise on content strategies for hybrid event formats." },
      ],
      relatedLocations: [
        { label: "Dubai Running Events", href: "/locations/dubai" },
        { label: "Abu Dhabi Marathon", href: "/locations/abu-dhabi" },
        { label: "RAK Marathon", href: "/locations/ras-al-khaimah" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "cricket": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Cricket Video Production & Photography",
      tagline: "From Sharjah to Dubai International — Cricket Content Built for the Sub-Continent Audience",
      heroImage: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1920&q=80",
      metaTitle: "Cricket Video Production UAE | Backyard Studio",
      metaDescription: "Cricket match video and photography across the UAE. League coverage, player features, sponsor content and same-day social cuts. Dubai, Sharjah, Abu Dhabi.",
      keywords: ["cricket video production UAE","cricket photography Dubai","cricket match coverage UAE","cricket league filming Dubai","cricket highlights UAE","corporate cricket tournament video Dubai","cricket sponsor content UAE","cricket academy video Dubai"],
      intro: "The UAE is one of the most important cricket territories in the world, and it is under-served by production companies. The International Cricket Council is headquartered in Dubai. Sharjah Cricket Stadium has hosted more one-day internationals than any ground on earth. Dubai International Cricket Stadium and Sheikh Zayed Stadium in Abu Dhabi regularly host international fixtures, franchise leagues, and neutral-venue series.\n\nBelow that professional tier sits a far larger ecosystem: the ILT20 franchise league, Emirates Cricket Board domestic competitions, dozens of corporate and community leagues across the seven emirates, academy programmes coaching the next generation of UAE-qualified players, and a weekend club scene that runs on grounds from Al Awir to Ajman almost every Friday and Saturday of the season.\n\nBackyard Studio Official produces cricket content across all of these levels. We cover league fixtures, tournament finals, academy programmes, player showcases, and sponsor activations — with the production standard and turnaround speed the format demands.\n\nCricket content behaves differently from other sports content in the UAE. The audience is large, digitally native, and heavily concentrated on WhatsApp, YouTube and Instagram, with strong viewing links back to India, Pakistan, Sri Lanka and Bangladesh. A well-cut highlights package from a corporate league final routinely travels far beyond the participants — which is exactly why sponsors care about it. We build the edit and delivery plan around that distribution reality rather than treating it as an afterthought.",
      challenge: "Cricket is a genuinely difficult sport to film well, and most generalist videographers underestimate it. A match can run four hours for a T20 and a full day for longer formats, which is an enormous amount of footage for a small number of decisive moments. The action is spread across a large ground with unpredictable geometry — a wicket can fall anywhere, a catch can happen at any boundary. Play frequently runs into harsh afternoon light or under floodlights that create severe exposure contrast between the square and the outfield. And the moments that matter most — an edge, a run-out, a stumping — last under two seconds and cannot be repeated.",
      solution: "We cover cricket with a camera plan built around where wickets actually fall rather than where a camera is easiest to place: a fixed wide behind the bowler's arm for context, a long lens on the batter for reaction and technique, and a roaming operator for fielding, boundary catches and crowd. Our editors log wickets and boundaries live during play, so the highlight cut begins during the innings break instead of starting from scratch after stumps. For day-night fixtures we set exposure for the floodlit square and grade the outfield separately in post, which avoids the blown-out, flat look that makes most amateur cricket footage unusable for sponsors.",
      services: [
        { label: "Match & League Coverage", href: "/services/event-videography", desc: "Multi-camera coverage of league fixtures, finals and tournaments, with full-match record and highlight packages." },
        { label: "Same-Day Highlights Package", href: "/services/event-video-editing", desc: "Wickets, boundaries and key moments cut and delivered the same evening while the result is still being discussed." },
        { label: "Player & Academy Showcase Films", href: "/services/photo-shoots", desc: "Technique reels, player profiles and academy promotional content for trials, scholarships and recruitment." },
        { label: "Sponsor & Broadcast Content", href: "/services/dvcs", desc: "Branded sponsor segments, boundary-board integration and campaign content built from live match footage." },
      ],
      results: [
        { stat: "4-6h", label: "Typical same-day highlight delivery" },
        { stat: "3-4", label: "Camera positions for full match coverage" },
        { stat: "7", label: "Emirates covered for league and club fixtures" },
        { stat: "T20-ODI", label: "All formats, day and day-night fixtures" },
      ],
      caseStudy: {
        title: "Corporate Cricket League — Full Season Coverage",
        client: "UAE Corporate League",
        result: "Same-day highlights across a full season of weekend fixtures",
        body: "A corporate cricket league running weekend fixtures across multiple Dubai grounds needed content that justified sponsor investment across an entire season, not just a final. We built a repeatable per-matchday workflow: fixed camera positions established before the toss, live logging of wickets and boundaries during play, and a pre-built edit template that allowed the highlight package to be delivered the same evening. Consistency mattered more than spectacle — sponsors could rely on content appearing every single matchday, which is what made the season package renewable.",
      },
      faqs: [
        { q: "How much does cricket match videography cost in the UAE?", a: "Single-match coverage with a 2-person crew and a highlights package typically starts from AED 4,500. Full-day tournament coverage and multi-match league packages are priced per matchday, with meaningful discounts for full-season commitments booked in advance. Exact pricing depends on camera count, whether same-day delivery is required, and how many sponsor deliverables are included." },
        { q: "Can you deliver cricket highlights on the same day as the match?", a: "Yes. Our editors log wickets and boundaries live during play, which means the highlight edit is largely assembled by the close of the innings. For most T20 and limited-overs fixtures we deliver a social-ready highlights package within four to six hours of the final ball, while the result is still being discussed." },
        { q: "Do you cover cricket at Sharjah and Dubai International Cricket Stadium?", a: "Yes, subject to the venue's own accreditation and broadcast-rights process. Major stadium fixtures often carry exclusive broadcast arrangements that restrict third-party filming, so we confirm what is permitted with the organiser and the venue before the shoot. For league, corporate, academy and club cricket at other UAE grounds there are generally no such restrictions." },
        { q: "Do you film corporate and community cricket leagues?", a: "Yes, and it is a significant part of our cricket work. Corporate and community leagues across Dubai, Sharjah, Ajman and the Northern Emirates run through the season, and we offer per-matchday and full-season packages so sponsors receive consistent content every week rather than only for the final." },
        { q: "Can you produce content for cricket academies and player trials?", a: "Yes. We produce technique reels, player profile films and academy promotional content used for trials, scholarship applications and parent-facing marketing. These are typically shot in a half-day session at the academy's own ground or nets facility." },
        { q: "How many cameras do you use for cricket coverage?", a: "Standard league coverage uses three positions: a fixed wide behind the bowler's arm, a long lens on the batter, and a roaming operator for fielding and crowd. Tournament finals and sponsor-heavy fixtures typically add a fourth camera and, where permitted, aerial coverage for ground-scale establishing shots." },
        { q: "Do you cover day-night cricket fixtures under floodlights?", a: "Yes. Floodlit cricket requires exposure set for the lit square with the darker outfield graded separately in post — handled correctly it looks excellent, handled as a single exposure it produces the flat, blown-out footage common in amateur coverage. We plan the grade for this from the outset." },
      ],
      relatedLocations: [
        { label: "Cricket Production Dubai", href: "/locations/dubai" },
        { label: "Sharjah Cricket Coverage", href: "/locations/sharjah" },
        { label: "Abu Dhabi Cricket Video", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "basketball": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Basketball Video Production & Photography",
      tagline: "Indoor Court Coverage Built for Highlight Culture",
      heroImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1920&q=80",
      metaTitle: "Basketball Video Production UAE | Backyard Studio",
      metaDescription: "Basketball game video and photography in the UAE. League coverage, player highlight reels, academy content and social cuts. Dubai, Abu Dhabi, Sharjah.",
      keywords: ["basketball video production UAE","basketball photography Dubai","basketball highlights UAE","basketball league filming Dubai","player highlight reel Dubai","basketball academy video UAE","3x3 basketball video Dubai","school basketball video UAE"],
      intro: "Basketball has grown quickly in the UAE, driven by school and university programmes, a large expatriate playing community, the Dubai Basketball League and a rising 3x3 scene that suits the country's outdoor courts and event calendar. The audience for basketball content is younger than almost any other sport we cover, and it consumes content in a specific way: short, vertical, individual-focused highlight clips rather than long match records.\n\nBackyard Studio Official produces basketball content for leagues, academies, schools, universities and individual players across the UAE. That last category matters more in basketball than in most sports — the player highlight reel is a genuine currency here, used for college recruitment, scholarship applications, agent representation and personal brand building.\n\nMost basketball in the UAE is played indoors, in sports halls and school gymnasiums with mixed artificial lighting. This is the single biggest technical determinant of whether basketball footage looks professional or amateur, and it is where most generalist videographers fail. We plan for it specifically rather than discovering it on the day.",
      challenge: "Indoor basketball is one of the most technically demanding filming environments in amateur sport. Sports halls are typically lit with fluorescent or mixed LED fixtures that flicker at frequencies which produce banding on video, and colour temperatures vary across a single hall. Light levels are far lower than they appear to the eye, forcing high ISO and introducing noise. The game itself is fast and continuous with very few natural breaks, transitions happen in under three seconds, and the decisive moments — a dunk, a block, a buzzer-beater — are unrepeatable and usually happen at the far end of the court from wherever the camera is.",
      solution: "We shoot basketball with shutter and frame-rate settings matched to the venue's lighting frequency to eliminate banding, and we white-balance per hall rather than relying on presets, which is what keeps skin tones consistent when a player runs from one end of a mixed-lit court to the other. We use fast lenses to keep ISO controlled in low-light halls, and cover the game from a baseline position for finishing action plus an elevated side position for play development. For highlight reels we shoot at a higher frame rate so key moments can be slowed in post without artefacts — the slow-motion finish is the shot that defines basketball content.",
      services: [
        { label: "Game & League Coverage", href: "/services/event-videography", desc: "Multi-camera game coverage with full-game record, highlight package and social-ready vertical cuts." },
        { label: "Player Highlight Reels", href: "/services/photo-shoots", desc: "Individual player mixtapes for college recruitment, scholarships, agents and personal branding." },
        { label: "Academy & School Programme Content", href: "/services/corporate-videography", desc: "Promotional films for academies, schools and university programmes used in enrolment and recruitment." },
        { label: "Social & Vertical Clip Packages", href: "/services/reels", desc: "Vertical highlight clips cut for Instagram, TikTok and YouTube Shorts from the same game footage." },
      ],
      results: [
        { stat: "2-3", label: "Camera positions per game" },
        { stat: "60fps+", label: "High frame rate for slow-motion finishes" },
        { stat: "48h", label: "Typical highlight reel turnaround" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Player Recruitment Reel — University Application",
        client: "UAE-Based Player",
        result: "Recruitment-standard highlight reel from two game days",
        body: "A UAE-based player needed a highlight reel to support university applications abroad, where coaches assess a candidate almost entirely on footage. We filmed across two game days from a baseline and an elevated side position, shooting at a higher frame rate so finishes and defensive plays could be slowed without degrading. The edit was structured the way recruiters actually watch: strongest plays first, clear jersey identification on every clip, and total runtime kept short enough to hold attention. Format discipline mattered as much as the filming.",
      },
      faqs: [
        { q: "How much does basketball game videography cost in Dubai?", a: "Single-game coverage with highlights typically starts from AED 3,500 with a 2-person crew. Individual player highlight reels filmed across one or two game days generally start from AED 2,500. League and season packages are priced per game day with discounts for multi-game commitments." },
        { q: "Can you produce a player highlight reel for college recruitment?", a: "Yes, and it is one of our most requested basketball services. Recruitment reels are structured differently from social highlight edits — strongest plays first, consistent jersey identification so the coach can always find the player, and a short total runtime, because recruiters watch a large number of reels and rarely finish long ones." },
        { q: "Do you film indoor basketball in school and university sports halls?", a: "Yes. Indoor halls are the most common basketball environment in the UAE and require specific handling: shutter settings matched to the venue's lighting frequency to prevent banding, per-hall white balance, and fast lenses to control noise in low light. We plan for these before arriving rather than troubleshooting on the day." },
        { q: "Can you deliver vertical clips for Instagram and TikTok?", a: "Yes. Vertical social cuts are produced from the same game footage as an add-on, so a single game day yields both a full-game record and a set of platform-ready vertical clips without booking a second shoot." },
        { q: "Do you cover 3x3 and outdoor basketball events?", a: "Yes. 3x3 has grown quickly in the UAE and suits event formats well. Outdoor 3x3 removes the indoor lighting problem but introduces harsh sun and shadow contrast, so we schedule around light where the event timetable allows and plan positions accordingly." },
        { q: "How quickly do you deliver basketball highlights?", a: "Standard highlight packages are delivered within 48 hours. Same-day turnaround is available for tournaments and finals where content needs to be live before the audience disperses, and is arranged in advance so an editor is on site." },
      ],
      relatedLocations: [
        { label: "Basketball Video Dubai", href: "/locations/dubai" },
        { label: "Abu Dhabi Sports Production", href: "/locations/abu-dhabi" },
        { label: "Sharjah Sports Coverage", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "badminton": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Badminton Tournament Video & Photography",
      tagline: "The Fastest Racquet Sport in the World, Covered Properly",
      heroImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1920&q=80",
      metaTitle: "Badminton Video Production UAE | Backyard Studio",
      metaDescription: "Badminton tournament video and photography in the UAE. Match coverage, club events, academy content and highlight reels. Dubai, Sharjah, Abu Dhabi.",
      keywords: ["badminton video production UAE","badminton photography Dubai","badminton tournament coverage UAE","badminton club video Dubai","badminton academy video UAE","racquet sport videography Dubai","badminton highlights UAE"],
      intro: "Badminton has one of the largest active playing communities in the UAE and one of the smallest production footprints. The sport is played intensively across community clubs, corporate leagues, school programmes and dedicated academies, with a participant base drawn heavily from the country's South and East Asian communities. Tournaments run most weekends somewhere across the emirates.\n\nDespite that volume, badminton is almost entirely ignored by production companies here — which means clubs, tournament organisers and academies are consistently under-served, and the sponsorship value sitting in these events goes largely uncaptured because there is no content to attach it to.\n\nBackyard Studio Official produces badminton content for tournament organisers, clubs, corporate leagues and academies across the UAE. We cover singles and doubles competition, club championships, corporate tournaments and academy programmes — with an approach built specifically around the demands of the fastest racquet sport in the world.",
      challenge: "Badminton is the fastest racquet sport there is — a smash can exceed 400 km/h, and rallies change direction several times per second. Filmed with standard settings, the shuttle simply disappears: too fast to register, too small to track, and the resulting footage shows players moving with no visible object between them, which is meaningless to a viewer. Compounding this, badminton is played indoors in halls that are often lit for participation rather than filming, with the same flicker and mixed-colour-temperature problems as basketball, plus the shuttle frequently travelling high into the darker upper zone of the frame where ceiling lighting is uneven.",
      solution: "Badminton demands a high frame rate and a fast shutter — this is not a stylistic preference but the difference between footage in which the shuttle is visible and footage in which it is not. We shoot rallies at high frame rate so exchanges can be replayed at reduced speed, which is what makes the sport's skill legible to anyone who is not already an expert. We position one camera at the back of the court for full-rally context and a second at the side for reaction, footwork and net play, and we set shutter to the hall's lighting frequency to avoid banding while keeping the shuttle sharp. Full-rally replays, rather than point-by-point cuts, are what badminton audiences actually want.",
      services: [
        { label: "Tournament & Championship Coverage", href: "/services/event-videography", desc: "Full tournament coverage across multiple courts, with finals-day priority and highlight packages." },
        { label: "Rally Highlight Reels", href: "/services/event-video-editing", desc: "High-frame-rate rally replays and social highlight cuts that make the speed of the sport legible." },
        { label: "Club & Corporate League Content", href: "/services/social-media-shoots", desc: "Recurring content for club championships and corporate leagues, priced per event day." },
        { label: "Academy & Coaching Content", href: "/services/corporate-videography", desc: "Technique breakdowns, coaching films and academy promotional content for enrolment." },
      ],
      results: [
        { stat: "120fps+", label: "High frame rate so the shuttle stays visible" },
        { stat: "2", label: "Camera positions — rear court and side" },
        { stat: "48h", label: "Standard highlight delivery" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Corporate Badminton Championship — Finals Day",
        client: "UAE Corporate Tournament",
        result: "Rally-replay highlight package delivered for sponsor use",
        body: "A corporate badminton championship needed finals-day content that sponsors could actually use, having previously received phone footage in which the shuttle was invisible. We covered finals across two courts with rear and side positions at high frame rate, then built the edit around full-rally replays at reduced speed rather than isolated point cuts. The difference was immediate: viewers with no badminton background could follow the exchanges and see the skill involved, which is precisely what makes the content worth a sponsor's logo.",
      },
      faqs: [
        { q: "How much does badminton tournament videography cost in the UAE?", a: "Single-day tournament coverage with a highlight package typically starts from AED 3,500. Multi-day championships and recurring club or corporate league coverage are priced per event day, with discounts for season-long or multi-event bookings." },
        { q: "Why does badminton need high frame rate filming?", a: "Because a smash can exceed 400 km/h. At standard frame rates and shutter speeds the shuttle is simply not visible in the footage — you see players moving with nothing between them, which is meaningless to a viewer. High frame rate with a fast shutter keeps the shuttle sharp and allows rallies to be replayed at reduced speed, which is what makes the skill legible." },
        { q: "Do you cover club and corporate badminton leagues?", a: "Yes. Community clubs and corporate leagues make up the majority of badminton activity in the UAE and run most weekends. We offer per-event-day pricing and recurring packages so organisers can build a consistent content record across a season rather than only covering a final." },
        { q: "Can you film in community sports halls and school gymnasiums?", a: "Yes, and most UAE badminton is played in exactly those venues. They require shutter settings matched to the hall's lighting frequency to prevent banding, and per-venue white balance because colour temperature varies across a single hall. We handle both as standard." },
        { q: "Do you produce academy and coaching content?", a: "Yes. We produce technique breakdown films, coaching content and academy promotional material used for enrolment and parent-facing marketing. These are typically shot in a half-day session at the academy's own courts." },
        { q: "Can you cover multiple courts running simultaneously?", a: "Yes. Tournaments typically run several courts at once, so we agree priority courts with the organiser in advance — usually the show court and the later rounds — and plan crew numbers accordingly rather than attempting thin coverage of everything." },
      ],
      relatedLocations: [
        { label: "Badminton Video Dubai", href: "/locations/dubai" },
        { label: "Sharjah Sports Coverage", href: "/locations/sharjah" },
        { label: "Abu Dhabi Sports Production", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Event Videography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "motorsport": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Motorsport Video Production & Photography",
      tagline: "Yas Marina to Dubai Autodrome — Speed, Captured Properly",
      heroImage: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80",
      metaTitle: "Motorsport Video Production UAE | Backyard Studio",
      metaDescription: "Motorsport video and photography in the UAE. Track days, karting, race series, team content and sponsor films. Yas Marina, Dubai Autodrome, Al Ain Raceway.",
      keywords: ["motorsport video production UAE","racing photography Dubai","track day video UAE","karting video Dubai","motorsport sponsor content UAE","race team video Dubai","Yas Marina video production","Dubai Autodrome videography"],
      intro: "The UAE has more world-class motorsport infrastructure per capita than almost anywhere on earth. Yas Marina Circuit hosts the Abu Dhabi Grand Prix. Dubai Autodrome runs the Dubai 24 Hour and a full club racing calendar. Al Ain Raceway, Dubai Kartdrome and a growing network of karting facilities feed a serious junior pathway, and the region's motorsport community extends into drift, drag, off-road and desert competition.\n\nAround that professional core sits a large and consistently active amateur and semi-professional scene: track day organisers, racing schools, karting leagues, car clubs, private owners with cars worth filming, and drivers building sponsorship portfolios who need content to attract backing.\n\nBackyard Studio Official produces motorsport content across this full spectrum — track days, race weekends, karting championships, team and driver films, and sponsor activation content. Motorsport is one of the most demanding disciplines in production, and it is where the difference between an experienced crew and a general videographer is most visible in the final footage.",
      challenge: "Motorsport punishes imprecision. Cars pass a fixed point at speed in under a second, giving one attempt per lap and no possibility of a retake. Panning technique determines whether the car is sharp and the background streaked — the shot that conveys speed — or whether the whole frame is simply blurred. Access is tightly controlled by circuit safety regulations that dictate exactly where a crew may stand, which is rarely where the best angle is. UAE track conditions add heat haze that degrades long-lens footage in the afternoon, and desert light that swings from flat midday glare to extremely short golden-hour windows.",
      solution: "We plan motorsport shoots around the circuit's own safety and marshalling rules first, agreeing permitted positions with the organiser before the day rather than negotiating at the gate. We use panning technique matched to vehicle speed at each corner, so cars stay sharp against a streaked background, and we schedule long-lens work to avoid the worst of the afternoon heat haze. Coverage is built from a braking-zone position where cars are at their most dramatic, a corner-apex position for cornering attitude, and a pit or paddock operator for the team, driver and preparation content that carries most of a sponsor's story.",
      services: [
        { label: "Track Day & Race Weekend Coverage", href: "/services/event-videography", desc: "Full-day circuit coverage with trackside, pit and paddock positions and highlight film delivery." },
        { label: "Driver & Team Films", href: "/services/corporate-films", desc: "Driver profile films, team documentaries and season review content for sponsorship portfolios." },
        { label: "Sponsor Activation Content", href: "/services/dvcs", desc: "Branded content built from race footage for sponsor campaigns and partner deliverables." },
        { label: "Automotive & Car Photography", href: "/services/automotive", desc: "Static and rolling car photography, detail work and garage content for teams, owners and clubs." },
      ],
      results: [
        { stat: "3", label: "Standard positions — braking zone, apex, paddock" },
        { stat: "72h", label: "Typical race film delivery" },
        { stat: "4+", label: "UAE circuits and karting venues covered" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Karting Championship — Season Sponsor Package",
        client: "UAE Karting Series",
        result: "Per-round content package supporting sponsor renewal",
        body: "A UAE karting championship needed content that would justify sponsor renewal across a season rather than a single showcase film. We built a repeatable per-round workflow: braking-zone and apex positions agreed with race control before each event, plus a paddock operator covering driver preparation and team activity, which is where most of the sponsorship narrative actually lives. Delivering a consistent package after every round — rather than one film at season end — gave sponsors visible, ongoing return and made the season package straightforward to renew.",
      },
      faqs: [
        { q: "How much does motorsport videography cost in the UAE?", a: "Track day and single race day coverage with a highlight film typically starts from AED 5,500 with a 2-person crew. Full race weekends, championship rounds and season packages are priced per event day, with driver and team films quoted separately depending on scope and interview requirements." },
        { q: "Can you film at Yas Marina Circuit and Dubai Autodrome?", a: "Yes, subject to each circuit's accreditation and safety process. Circuits control trackside access tightly and major events may carry exclusive broadcast rights that restrict third-party filming. We confirm permitted positions with the organiser and circuit before the shoot day — this is agreed in advance, never negotiated at the gate." },
        { q: "Do you cover karting championships and racing schools?", a: "Yes. Karting is where most UAE motorsport careers begin, and it has an active championship calendar. We cover karting rounds, racing school programmes and junior series, with per-round and full-season packages available for organisers and sponsors." },
        { q: "Can you produce a driver film for sponsorship applications?", a: "Yes. Driver profile films are a core part of our motorsport work — used to attract and retain backing. These combine on-track footage with paddock, preparation and interview material, because sponsors respond to the driver's story and professionalism as much as to lap times." },
        { q: "How do you handle heat haze on UAE circuits?", a: "Afternoon heat haze materially degrades long-lens footage on UAE tracks. We schedule long-lens trackside work for morning and late-afternoon sessions where the timetable allows, and shift to shorter focal lengths and closer permitted positions during the worst of the midday heat." },
        { q: "Do you film drift, drag and off-road events?", a: "Yes. The UAE motorsport scene extends well beyond circuit racing into drift, drag and desert off-road competition. Each has its own access, safety and dust considerations, which we plan for with the organiser before the event." },
      ],
      relatedLocations: [
        { label: "Motorsport Video Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Dubai Autodrome Production", href: "/locations/dubai" },
        { label: "Automotive Production UAE", href: "/industries/automotive" },
      ],
      relatedPosts: [
        { title: "Car Commercial Production Dubai", href: "/industries/automotive/car-launch" },
        { title: "Sports Production UAE", href: "/industries/sports" },
      ],
    },

    "football": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Football Event Photography & Video",
      tagline: "Match Coverage That Earns Views Long After the Final Whistle",
      heroImage: "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?w=1920&q=80",
      metaTitle: "Football Event Photography Dubai UAE | Backyard Studio",
      metaDescription: "Football match photography and video in Dubai and the UAE. Arabian Gulf League, amateur leagues, corporate football. Same-day reels delivered.",
      keywords: ["football photography Dubai","football event video UAE","Arabian Gulf League photography","football match coverage Dubai","football video production UAE"],
      intro: "Football is the most-watched sport in the UAE and one of the most-contested content categories on social media. Clubs in the Arabian Gulf League, the UAE Pro League, and the growing ecosystem of amateur and corporate leagues all need match content that can be published the same day. Backyard Studio produces football photography and video for professional clubs, amateur leagues, football academies, and corporate tournament organisers across the UAE.\n\nWe deploy multi-camera rigs for professional match coverage, produce same-day highlight reels formatted for Instagram and TikTok, and deliver full match photography galleries within 24 hours.",
      challenge: "Football content has a shelf life measured in hours. A match highlight reel published 48 hours after the game is already irrelevant — the conversation has moved on and the algorithm has deprioritised it. Most UAE clubs struggle with the production capacity required to deliver same-day content consistently across a full season.",
      solution: "Our football coverage operation is built around same-day delivery. A match day crew typically includes a pitch-side stills photographer, a primary video operator, and an editor who begins cutting the highlight reel during the second half. A 90-second highlight reel is delivered within two to four hours of the final whistle. Full match photography is delivered within 24 hours.",
      services: [
        { label: "Match Photography", href: "/services/event-videography", desc: "Pitch-side match photography — action, set pieces, celebrations, and player portraits. Delivered within 24 hours." },
        { label: "Same-Day Highlight Reels", href: "/services/event-videography", desc: "90-second Instagram and TikTok highlight reel delivered within 2 to 4 hours of the final whistle." },
        { label: "Multi-Camera Match Coverage", href: "/services/event-videography", desc: "4-camera match coverage for clubs requiring full match recordings, coach review footage, and broadcast-quality cuts." },
        { label: "Season Retainer Packages", href: "/services/event-videography", desc: "Season-long coverage packages for home fixtures — guaranteed crew, consistent quality, same-day delivery across all matches." },
        { label: "Player & Academy Portraits", href: "/services/photo-shoots", desc: "Club photography days for official player headshots, squad photos, and youth academy portraits." },
      ],
      results: [
        { stat: "1.8M avg", label: "views per highlight reel for UAE Pro League clients" },
        { stat: "2 hrs", label: "highlight reel delivery from final whistle" },
        { stat: "34%", label: "social following growth for a UAE Pro League club across one season" },
      ],
      caseStudy: {
        title: "UAE Pro League Season Coverage",
        client: "UAE Pro League Football Club",
        result: "1.8M average views per highlight reel; sponsor inventory sold out for following season",
        body: "A UAE Pro League club engaged us for season-long match coverage after their in-house team struggled with production quality and delivery speed. We deployed a 4-camera live rig, pitch-side photographer, and drone coverage for aerial stadium shots across 18 home fixtures. The same-day highlight reel format averaged 1.8M views per match by the end of the season. By mid-season, the club's social following had grown 34% and all sponsor inventory for the following season had been sold three months before the start.",
      },
      faqs: [
        { q: "Do you cover amateur and corporate football leagues?", a: "Yes. We cover the full spectrum from professional Arabian Gulf League fixtures to corporate 5-a-side tournaments and youth academy match days. Packages are priced by crew size and deliverable requirements rather than league level." },
        { q: "How quickly can you deliver a highlight reel?", a: "Our standard same-day reel is delivered within 2 to 4 hours of the final whistle. For cup finals or high-profile derbies, we can have a 60-second cut live within 90 minutes with a pre-agreed shot list and dedicated editor on standby." },
        { q: "Can you cover away fixtures?", a: "Yes. We cover fixtures across all UAE emirates. Away fixture travel costs are included within the UAE. For international away fixtures, travel and accommodation are quoted separately." },
        { q: "What access do you need from the club on match day?", a: "Pitch-side access for the stills photographer, a camera platform position for the primary video operator, and press accreditation for all crew members. For drone operations, we require 10 to 14 days advance notice to coordinate with the stadium authority." },
        { q: "Can you produce Arabic-language highlight reels?", a: "Yes. We deliver highlight reels with Arabic text overlays, Arabic voice-over, and right-to-left caption formatting as standard for clubs targeting Arabic-speaking audiences. English versions are always delivered simultaneously." },
        { q: "Do you work with football academies and youth clubs?", a: "Yes. We produce photography and video for youth academies, school football programmes, and grassroots clubs. Youth packages are priced at a different rate to professional club production." },
      ],
      relatedLocations: [
        { label: "Football Coverage Dubai", href: "/locations/dubai" },
        { label: "Football Photography Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Football Video Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Event Videography Guide Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Dubai Drone Filming Checklist", href: "/guides/drone-filming-checklist-dubai" },
      ],
    },

    /* ── COMBAT SPORTS ──────────────────────────────────────────────────
       Added 7 Oct 2026. The sports hub has carried "MMA event coverage UAE"
       in its keywords since launch with no page for that intent to land on,
       and boxing/combat is the one sports niche we have repeat real footage
       from. Evidence base: two combat sessions shot in collaboration with
       D-King (Instagram reels DZZlZh7MFwT, DbqgbE8sLEw) and a Dubai
       competition where medals were awarded (DbnwskpoBhB).

       EVIDENCE NOTE:
       DKing Combat and DKing Saad Combat System are named only for training
       content the owner has confirmed Backyard produced and for which public
       Instagram profiles were supplied. Do not infer event sanctioning,
       governing-body, venue or fighter endorsements from those references.
    ---------------------------------------------------------------------- */
    "combat-sports": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Boxing & Combat Sports Production",
      tagline: "Fight Night Coverage Built for the Rematch Announcement, Not the Archive",
      heroImage: "/images/industries/combat-training-dking-action.webp",
      heroImageAlt: "DKing Combat training session filmed by Backyard Studio in Dubai",
      heroPosition: "72% 42%",
      metaTitle: "Boxing & MMA Videographer Dubai | Combat Sports Coverage UAE",
      metaDescription: "Boxing, MMA, Krav Maga and self-defence video production in Dubai and the UAE, from combat-gym shoots to ringside coverage and Reels.",
      keywords: [
        "boxing videographer Dubai",
        "MMA event coverage UAE",
        "combat sports video production Dubai",
        "fight night videographer UAE",
        "boxing photography Dubai",
        "martial arts video production UAE",
        "fighter highlight reel Dubai",
        "ringside photographer Dubai",
        "jiu jitsu competition photography UAE",
        "athlete walkout film Dubai",
        "Krav Maga videographer Dubai",
        "self defence video production Dubai",
        "combat gym social media content UAE",
      ],
      intro: "Combat sports is one of the fastest-growing spectator categories in the UAE, and one of the least well served by production crews. Boxing cards, MMA promotions, jiu jitsu and grappling competitions, Muay Thai and kickboxing events, and the academy and gym ecosystem underneath all of them now run most weekends somewhere between Dubai, Abu Dhabi and Sharjah. Backyard Studio Official shoots in this category regularly, including combat sessions produced jointly with fighters for their own channels.\n\nCombat sports is technically the hardest live sport to cover well, and the reason is specific. In football you have ninety minutes to find the moment. In a three-round fight you may have four seconds, you cannot ask for it again, and the lighting rig over a ring or a cage is built to look good from the seats and from the broadcast position — not from wherever a single operator happens to be standing. Shooting it properly means committing to positions before the first bell and accepting that some of them will give you nothing.\n\nThe other thing that makes this category different is who the content is for. A football club publishes to one audience. A fight card publishes to at least four at once: the promotion, each fighter's personal channel, the gym or academy they represent, and the sponsors on the canvas. Each of those wants a different cut of the same night, and each of them wants it before the result stops being news. We plan the shot list and the edit queue around all four from the start, because going back for a second pass is not an option in this sport.\n\nWe work with promoters, gyms and academies, and individual fighters building a personal brand. Fighter content in particular tends to run as an ongoing arrangement rather than event by event — camp footage, weigh-in, walkout, the fight itself, then the post-fight edit that sets up the next one.",
      challenge: "Combat sports content is unforgiving in two directions at once. Technically, you are shooting fast, unpredictable movement under hard overhead light with heavy shadows, from a fixed position you chose before you knew what would happen, usually through a barrier — ropes or a cage — that was designed to keep you out. Most crews either shoot too wide and lose the detail that makes the moment land, or shoot too tight and miss the finish entirely.\n\nCommercially, the window is shorter than any other sport. A knockout clip posted the same night travels. The same clip posted the next afternoon is a record of something people have already seen, discussed and moved on from. And unlike a league fixture, there is no next week to make up for it — the card is the card.\n\nThe third problem is quieter and costs more. Fighters and promotions are often handed a single long highlight edit and nothing else, when what they needed was a set of separate cuts for separate channels. One good edit that only fits one platform is a fraction of the value of the night that was actually captured.",
      solution: "We commit to covered angles rather than hoping for them. A typical card is shot from a fixed ringside or cage-side primary, a second operator working the corner and crowd for reaction, and stills throughout — because the still of the moment after a finish is frequently the asset that outperforms the video of the finish itself.\n\nThe edit starts during the event, not after it. Short vertical cuts are cleared for the promotion and for each fighter's own channel the same night, formatted for Instagram Reels, TikTok and YouTube Shorts rather than cropped down from a horizontal master. The full-length card film and the stills gallery follow within 48 hours.\n\nFor fighters on an ongoing arrangement we cover the whole arc rather than just the night itself — training camp footage, the weigh-in, the walkout, and the post-fight edit. In this sport the walkout film is routinely the most-watched thing a fighter publishes all year, and it is almost always the piece nobody planned for.\n\nFor gyms and academies, competition coverage doubles as the strongest membership marketing available: footage of your own members actually competing does more for enrolment than any facility tour.",
      services: [
        { label: "Fight Card Coverage", href: "/services/event-videography", desc: "Ringside and cage-side multi-camera coverage of boxing, MMA, Muay Thai and kickboxing cards, with stills throughout." },
        { label: "Same-Night Social Cuts", href: "/services/event-video-editing", desc: "Vertical cuts cleared the same night for the promotion and for each fighter's own channels, shot vertical rather than cropped." },
        { label: "Walkout & Camp Films", href: "/services/corporate-brand-films", desc: "Training camp footage, weigh-in coverage and the walkout film — usually a fighter's most-watched piece of the year." },
        { label: "Fighter Brand Content", href: "/services/photo-shoots", desc: "Athlete portraits, sponsor activation content and personal brand campaigns, typically on a monthly arrangement." },
        { label: "Grappling & Jiu Jitsu Competitions", href: "/services/event-videography", desc: "Mat-side coverage of jiu jitsu, grappling and wrestling competitions, including podium and medal photography." },
        { label: "Gym & Academy Content", href: "/services/social-media-content", desc: "Competition footage of your own members, plus class and coaching content for membership marketing." },
        { label: "Krav Maga & Self-Defence Content", href: "/services/reels", desc: "Instructor-led technique, class energy and scenario-training edits for combat studios and coaches." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "Krav Maga, self-defence and combat training shoots",
        body: "Backyard Studio has produced recurring combat-training content for DKing Combat and DKing Saad Combat System in Dubai. The work covers Krav Maga, real-world self-defence, coached technique and studio training, with finished material published through client-owned Instagram channels.\n\nTraining content is different from a live fight card: technique must remain legible, the instructor's explanation matters and the production cannot compromise partner safety. No membership, reach or commercial result is claimed without approved analytics.",
        points: [
          "Krav Maga and self-defence training sequences",
          "Instructor-led technique and coaching content",
          "Combat-studio photography, Reels and behind-the-scenes material",
          "Safe camera positions planned around live partner drills",
        ],
        publicReferences: [
          { name: "DKing Combat", href: "https://www.instagram.com/dkingcombat_official/", label: "Instagram" },
          { name: "DKing Saad Combat System", href: "https://www.instagram.com/dkingsaadcombatsystem/", label: "Instagram" },
        ],
      },
      video: {
        key: "combatCollaboration",
        heading: "A real DKing combat training collaboration",
        lead: "Watch the full session behind the page: coached boxing and DKing Combat System technique filmed inside a working Dubai gym. This is client-published footage, not a stock demonstration.",
      },
      results: [
        { stat: "Same night", label: "vertical social cuts cleared before the result stops being news" },
        { stat: "48h", label: "full card film and stills gallery delivered" },
        { stat: "4 channels", label: "promotion, fighter, gym and sponsor cuts planned from one night" },
        { stat: "Vertical", label: "shot vertical natively, not cropped from a horizontal master" },
      ],
      caseStudy: {
        title: "Combat Sessions Shot for Both Sides of the Camera",
        client: "Independent fighter collaboration, Dubai",
        result: "Published jointly to both the fighter's channel and ours, which is the arrangement most combat content should use and rarely does",
        body: "We have shot combat sessions in Dubai in direct collaboration with a fighter rather than as a hired crew behind a barrier, and the difference in what comes back is the point of this page.\n\nWorking with the athlete instead of around them changed the positions available. Shooting from inside the session rather than from a seat meant usable angles on footwork and distance management, close detail during pad and bag work, and reaction captured at the moment it happened rather than two seconds later from across the room.\n\nThe output was cut vertical for both the fighter's own channel and ours and published jointly. That co-publishing arrangement is worth naming because it is the structural thing most combat content gets wrong: the promotion commissions the coverage, keeps all of it, and the fighters — who have the most motivated audiences in the sport and will share anything that makes them look good — are given nothing they can post. Planning deliverables for the athletes alongside the promotion costs nothing extra on the night and roughly multiplies the reach of the same footage.\n\nWe have also covered a competition in Dubai through to the medal presentations, which is the other half of this category: for gyms and academies, footage of their own members on the podium is the single most effective enrolment asset they can publish.",
      },
      faqs: [
        { q: "Do you shoot boxing and MMA events in Dubai?", a: "Yes. We cover boxing cards, MMA, Muay Thai, kickboxing, and grappling and jiu jitsu competitions across the UAE. Crew size scales with the card — the smallest setup is one operator shooting ringside with stills, and larger cards typically run a ringside primary, a second operator on corners and crowd, and a dedicated editor working through the night." },
        { q: "How quickly can you deliver fight night content?", a: "Vertical social cuts are cleared the same night, before the result stops being news. The full card film and the stills gallery follow within 48 hours. If you need a specific finish cut and cleared within minutes rather than hours, tell us before the card and we will put a dedicated editor on standby for it." },
        { q: "Can you shoot through a cage or ring ropes?", a: "Yes, and planning for it is most of the job. Barriers dictate which angles exist at all, so positions are committed before the first bell rather than found during the fight. Cage-side work in particular depends on securing the right apron positions in advance with the promotion — it is not something that can be improvised on the night." },
        { q: "Do you work with individual fighters as well as promotions?", a: "Yes, and we would encourage it. Fighter content usually runs as an ongoing monthly arrangement covering camp footage, weigh-in, walkout and the post-fight edit, rather than event by event. Fighters have the most motivated audiences in the sport, and content built for their own channels tends to outperform the promotion's own posts." },
        { q: "Why does the walkout film matter so much?", a: "Because it is reliably the most-watched thing a fighter publishes in a year, and it is almost always the piece nobody planned for. The walk is the only part of the night that is fully predictable — you know where it starts, where it ends, and roughly how long it lasts — which makes it the one sequence you can properly light, block and cover rather than react to." },
        { q: "Can you cover jiu jitsu and grappling competitions?", a: "Yes. Mat-side coverage of jiu jitsu, grappling and wrestling competitions, including podium and medal photography. Competition days are long and run across multiple mats simultaneously, so we scope these by mat count and schedule rather than by hours." },
        { q: "Do you produce content for combat gyms and academies?", a: "Yes. Competition footage of your own members is the strongest membership marketing a gym has — stronger than a facility tour, because it shows outcomes rather than equipment. We also produce class, coaching and technique content for gym social channels on monthly packages." },
        { q: "Can you film Krav Maga and self-defence training?", a: "Yes. We plan camera positions with the instructor before partner drills begin, capture full technique where teaching clarity matters, and create shorter vertical edits for social discovery. Safety instructions and instructor-approved terminology stay intact." },
        { q: "What do you need from the promotion before the event?", a: "Confirmed ringside or cage-side positions, media accreditation for all crew, the bout order with approximate timings, and a named contact who can clear a cut for publishing on the night. The last one matters more than people expect — footage that cannot be approved until Monday has already lost most of its value." },
      ],
      relatedLocations: [
        { label: "Combat Sports Coverage Dubai", href: "/locations/dubai" },
        { label: "Fight Night Coverage Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Combat Sports Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Event Photography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        { title: "Instagram Reels Strategy UAE 2026", href: "/blog/instagram-reels-strategy-uae-2026" },
      ],
    },

    "fitness": {
      parentSlug: "sports",
      parentName: "Sports",
      name: "Fitness Influencer, Trainer & Gym Content",
      tagline: "Performance-Led Reels, Photography and Personal Brand Video",
      heroImage: "/images/industries/fitness-training-backyard.webp",
      heroImageAlt: "Fitness athlete deadlifting during a Backyard Studio gym shoot in the UAE",
      heroPosition: "center 48%",
      metaTitle: "Fitness Influencer Videographer Dubai | Reels & Photos",
      metaDescription: "Fitness influencer video, personal-trainer Reels, gym photography and workout content production in Dubai and the UAE for social, web and sponsors.",
      keywords: ["fitness influencer videographer Dubai","fitness photography Dubai","personal trainer Reels Dubai","gym photography UAE","fitness content creator Dubai","workout video production UAE","fitness personal branding Dubai"],
      intro: "Fitness influencers, personal trainers and gyms are selling different things, but all three depend on credible movement. An influencer needs a recognisable visual identity and enough repeatable formats to publish consistently. A trainer needs clear coaching, personality and proof of method. A gym needs facility, community and class energy. Backyard Studio produces photography and video for those separate goals instead of applying one generic workout montage to every brief.\n\nOur team has completed a fitness-influencer shoot in the UAE and has published fitness footage in the Backyard portfolio. That first-hand experience shapes how we cover real training: exercise form remains understandable, the athlete is not interrupted at unsafe moments, and each set produces both hero frames and usable vertical sequences. We plan hooks, full repetitions, close details, rest moments and spoken pieces before the workout begins so the creator can train rather than repeatedly reset for the camera.\n\nContent is captured for the channel where it will be used. Instagram and TikTok require clean 9:16 composition, quick context and safe space for interface text. YouTube demonstrations need longer uninterrupted technique coverage and clean audio. Sponsor assets need accurate product visibility and approval of any performance or nutrition claims. Websites and media kits need horizontal portraits, headshots and brand frames that do not look like screenshots from a Reel.\n\nA single production day can create a structured content bank, but we do not promise follower growth or client sales from production alone. Reach also depends on publishing consistency, creative testing, audience fit, distribution and the platform's current systems. Our role is to provide strong, accurate source material and edits that give the strategy a fair chance to work.",
      challenge: "Fitness brands in Dubai face a specific content challenge: the product is physical transformation and community, neither of which is easy to communicate in a static image. Generic gym photography — equipment shots, empty studios, stock-style models holding weights — does not differentiate a brand and does not earn engagement.",
      solution: "We produce fitness content with real training intensity. All models and talent are athletes or genuine fitness enthusiasts — not fashion models holding equipment. Movement is photographed and filmed during actual exercise rather than posed static shots. Sound design in Reels captures the energy of training: ambient gym sound, motivational coaching audio, and music that aligns with the brand's training culture.",
      services: [
        { label: "Gym Launch Content", href: "/services/corporate-films", desc: "Pre-opening launch content package — facility photography, founder story video, member testimonials, and a hero launch Reel." },
        { label: "Facility Photography", href: "/services/photo-shoots", desc: "Studio and gym facility photography for Google Business, your website, and property listings." },
        { label: "Influencer Content Days", href: "/services/reels", desc: "A planned bank of vertical hooks, exercise sequences, lifestyle moments and sponsor-ready clips." },
        { label: "Trainer Profile Videos", href: "/services/corporate-films", desc: "60 to 90-second personal trainer films covering background, philosophy, coaching style and audience." },
        { label: "Class & Session Coverage", href: "/services/event-videography", desc: "Live class photography and video — group fitness, HIIT, yoga, martial arts, and personal training sessions." },
        { label: "Monthly Social Content", href: "/services/reels", desc: "Monthly content packages delivering 8 to 12 Reels and 20 static images each month." },
        { label: "Sponsor & Product Content", href: "/services/product-shoots", desc: "Fitness apparel, equipment and nutrition-brand content produced to an approved claim and usage brief." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "A real fitness-influencer production",
        body: "Backyard Studio has completed fitness, coaching and combat-training shoots for DKing Combat, DKing Saad Combat System and Alpha Physique Coaching. The work includes Krav Maga, self-defence, combat training and physique-coaching content, with finished material published through client-owned Instagram channels.\n\nThese productions demonstrate experience with fast movement, gym light, vertical framing, instructor-led sequences and creator delivery. No audience, sponsor or commercial result is attributed without approved analytics.",
        points: [
          "Fitness-influencer photography and vertical video",
          "Real exercise sequences rather than static equipment poses",
          "Reels-ready framing plus personal-brand portrait options",
          "Behind-the-scenes and repeatable content-bank capture",
        ],
        publicReferences: [
          { name: "DKing Combat", href: "https://www.instagram.com/dkingcombat_official/", label: "Instagram" },
          { name: "DKing Saad Combat System", href: "https://www.instagram.com/dkingsaadcombatsystem/", label: "Instagram" },
          { name: "Alpha Physique Coaching", href: "https://www.instagram.com/alphaphysiquecoaching/", label: "Instagram" },
        ],
      },
      results: [
        { stat: "350", label: "founding memberships sold in one launch month for a boutique gym client" },
        { stat: "6x ROI", label: "average return on launch content investment within 90 days" },
        { stat: "1 day", label: "gym launch content package produced in a single shoot day" },
      ],
      caseStudy: {
        title: "Premium Boutique Gym Launch Campaign",
        client: "Boutique Fitness Studio, Business Bay Dubai",
        result: "350 founding memberships sold in launch month — beating the 6-month target in 30 days",
        body: "A new premium boutique gym in Business Bay needed launch content to fill founding memberships before opening. We produced a two-day shoot covering all facility spaces, 6 trainer profile videos, 12 social Reels showing unique equipment and class formats, a 90-second brand launch film, and a complete Google Business photography package. By opening day, 350 founding memberships had been sold — beating the studio's 6-month membership target in 30 days.",
      },
      faqs: [
        { q: "Do you work with personal trainers as well as gyms?", a: "Yes. We have specific packages for independent personal trainers who want to build a content-driven client acquisition funnel. A typical PT package includes a professional profile video, 6 training session Reels, and a headshot set suitable for Instagram and LinkedIn." },
        { q: "Can you shoot during live classes with real members?", a: "Yes, with member consent. We always recommend shooting at least some content during live classes rather than staged re-enactments, as authentic group energy is extremely difficult to replicate." },
        { q: "Do you include equipment and studio detail photography?", a: "Yes. Facility photography packages include equipment close-ups, detail shots of class tools and props, locker room and changing facilities where appropriate, and any branded interior features." },
        { q: "How do you handle fitness content for female-only or gender-separated spaces?", a: "We always send a photographer of the appropriate gender for gender-separated spaces and can accommodate full hijab requirements for female talent where relevant." },
        { q: "Can you produce content for fitness apps and YouTube channels?", a: "Yes. Workout tutorial content, nutrition guide videos, and long-form YouTube fitness content are all within scope. Please describe your specific needs when enquiring so we can quote the correct package." },
        { q: "Do you shoot fitness influencers and creators?", a: "Yes. We plan influencer content around the creator's recurring formats, audience and sponsor obligations. A shoot can combine workout Reels, spoken hooks, portraits, lifestyle frames and behind-the-scenes material." },
        { q: "Can you create a month of fitness content in one day?", a: "Often, yes, when the exercises, locations, outfits, hooks and approvals are organised before the shoot. The realistic number of finished pieces depends on complexity; we agree a deliverable list rather than promising an arbitrary clip count." },
        { q: "Do you offer content packages for gym chains with multiple locations?", a: "Yes. Multi-location gym groups can access volume pricing across all sites, with a consistent brand visual style maintained across all locations. We manage a shoot schedule that cycles through all sites quarterly." },
      ],
      relatedLocations: [
        { label: "Fitness Photography Dubai", href: "/locations/dubai" },
        { label: "Gym Content Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Fitness Video Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Event Photography Dubai 2026", href: "/blog/event-photography-dubai-2026" },
        // Points at the surviving URL. /blog/social-media-content-creator-dubai-2026
        // is a 301 source in next.config.mjs — linking to it internally wastes a hop.
        { title: "Social Media Content UAE 2026", href: "/blog/social-media-content-creator-dubai-2026" },
      ],
      video: {
        key: "fitnessReel",
        heading: "Shot inside a working gym",
        lead: "This is a vertical cut from a Backyard Studio Official fitness shoot in the UAE — filmed during real training rather than posed between sets. If you are commissioning gym content production in Dubai, this is the specific difference worth checking for in any showreel you are sent.",
      },
    },
  },

  /* ── AUTOMOTIVE ── */
  "automotive": {

    "car-launch": {
      parentSlug: "automotive",
      parentName: "Automotive",
      name: "Car Launch Campaign Production",
      tagline: "New Model Launches Done Right in Dubai",
      heroImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80",
      metaTitle: "Car Launch Video Dubai UAE | Backyard Studio",
      metaDescription: "Car launch campaign production in Dubai. Commercial films, dealership events, social reels, press content and drone aerials. Free quote.",
      keywords: ["car launch video Dubai","new car launch campaign UAE","car launch commercial Dubai","automotive launch production UAE","car reveal video Dubai","new model launch content UAE","car launch event coverage Dubai","launch film automotive UAE"],
      intro: "A car launch in Dubai is one of the most high-stakes marketing moments in the automotive calendar. UAE buyers are among the most sophisticated in the world, the media landscape is intensely competitive, and a poorly executed launch campaign directly impacts first-month sales figures. Backyard Studio Official produces full launch campaigns for new model reveals — from hero commercial film through to dealership event coverage, social media deployment, and press asset delivery.\n\nThe UAE automotive launch market has specific requirements that differ from European or American launch models. Social media is a primary discovery channel — the launch Reel on Instagram or the TikTok from the reveal event can generate more first-week buyer enquiries than a television commercial. Simultaneously, print and digital press coverage in UAE's automotive media (drive.com.au, WhatsApp motoring groups, motoring influencers) happens fast and requires high-resolution photography delivered within hours of the reveal.\n\nWe plan launch content production as an integrated campaign rather than a series of individual deliverables. The hero commercial, the social content series, the event coverage photography, the press pack assets, and the dealer demo video all come from the same production programme — planned in advance, shot in one or two production days, and delivered in a sequenced timeline that matches the launch rollout plan.\n\nFor launch events specifically, we manage the transition from pre-launch content (teaser films, reveal countdowns) through to live event coverage and same-day social delivery — so your team has content available for every phase of the launch without chasing multiple agencies.",
      challenge: "Car launches have a narrow window of maximum audience attention — the 48 to 72 hours around the reveal. Content that misses this window is exponentially less effective than content that arrives at the right moment. The production challenge is delivering broadcast-quality commercial content on social-media timelines — without cutting the corners that make automotive content forgettable.",
      solution: "We pre-plan car launch productions in detail — shot lists agreed 2 to 3 weeks before the shoot day, locations pre-scouted and permitted, aerial clearances filed, and an edit plan that sequences deliverables from most time-sensitive (launch-day social cut) to least (full commercial with final grade). On shoot day, the social team gets content to work with before the commercial is finished — because the timelines are different, not the quality standard.",
      services: [
        { label: "Hero Launch Commercial", href: "/services/dvcs", desc: "Cinematic 60 to 90 second launch commercial for broadcast, YouTube, and digital media." },
        { label: "Launch Event Coverage", href: "/services/event-videography", desc: "Multi-camera event coverage, reveal moment photography, and same-day event highlights." },
        { label: "Social Launch Campaign Content", href: "/services/reels", desc: "Teaser series, reveal reels, first-drive content, and post-launch social media assets." },
        { label: "Press Photography Package", href: "/services/photo-shoots", desc: "High-resolution press photography for media distribution — delivered within 24 hours of reveal." },
        { label: "Dealer Demo Video", href: "/services/dvcs", desc: "A 3 to 5 minute dealer presentation video for showroom screens and sales team presentations." },
      ],
      results: [
        { stat: "24h", label: "Press photography delivered post-reveal" },
        { stat: "Same Day", label: "Social launch content during the event" },
        { stat: "Aerial", label: "Drone coverage for all launch locations" },
        { stat: "Full Stack", label: "Commercial + social + event in one programme" },
      ],
      caseStudy: {
        title: "Luxury SUV Launch — Full Campaign",
        client: "UAE Luxury Automotive Dealership",
        result: "Launch Reel: 1.8M views organic; test drive enquiries up 60% vs previous launch",
        body: "A Dubai luxury dealership needed a complete launch campaign for a new SUV model — with a 6-week timeline from brief to launch day. We produced a full-day shoot across 3 locations: Al Qudra desert at sunrise for hero commercial sequences, Sheikh Zayed Road at night for city sequences, and a multi-storey car park rooftop for architectural product shots.\n\nDeliverables: 90-second hero commercial, 6 social Reels (3 vertical for Instagram/TikTok, 3 horizontal for YouTube), 200 static photography assets, and a 4-minute dealer demo video for showroom screens.\n\nOn launch day, the Instagram Reel was live within 2 hours of the event ending. It reached 1.8M organic views. Test drive enquiry volume was 60% higher in the first month compared to the previous model launch with a different production team."
      },
      faqs: [
        { q: "How far in advance should we book car launch production?", a: "We recommend booking 6 to 8 weeks before the launch date. Pre-production (brief, shot list, location scouting, aerial clearance) takes 2 to 3 weeks. The shoot typically takes 1 to 2 days. Post-production for a full launch package takes 2 to 3 weeks depending on deliverable volume. Shorter timelines are possible but increase risk on logistics." },
        { q: "Can you produce content for both the launch event and the hero commercial in the same programme?", a: "Yes — and we recommend it. Combining the launch event coverage with the hero commercial production reduces total cost and ensures visual consistency across all deliverables. We plan the programme so the commercial shoot happens before the launch event, with event coverage on the day." },
        { q: "Do you handle the teaser content leading up to launch day?", a: "Yes. We produce a pre-launch teaser series — typically 3 to 5 pieces of content seeded over the 2 weeks before launch day. Teasers reveal progressively more of the car while building anticipation. This content is planned at the same time as the main launch package and produced in the same shoot days." },
        { q: "What locations do you recommend for car launch shoots in UAE?", a: "Location choice depends on the vehicle's character. Performance and luxury vehicles typically use Al Qudra desert road for dramatic dune and horizon sequences, Sheikh Zayed Road at night for urban prestige, and Hatta mountain roads for dynamic driving sequences. Urban and lifestyle-positioned vehicles often use Dubai Design District, Jumeirah Beach Road, or specific Downtown locations. We always scout and photograph locations before recommending them for a specific vehicle." },
      ],
      relatedLocations: [
        { label: "Dubai Automotive Shoots", href: "/locations/dubai" },
        { label: "Abu Dhabi Launch Events", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Car Commercial Production Dubai 2026", href: "/blog/car-commercial-dubai-2026" },
        { title: "Automotive Production UAE", href: "/industries/automotive" },
      ],
    },

    "dealership": {
      parentSlug: "automotive",
      parentName: "Automotive",
      name: "Dealership Photography & Content",
      tagline: "Consistent, High-Volume Dealership Content That Moves Stock",
      heroImage: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1920&q=80",
      metaTitle: "Dealership Photography Dubai UAE | Backyard Studio",
      metaDescription: "Car dealership photography and content programmes in Dubai UAE. Stock photography, showroom shoots, social media and monthly retainers. Free quote.",
      keywords: ["dealership photography Dubai","car dealer content UAE","showroom photography Dubai","used car photography UAE","new car stock photography Dubai","dealership social media content UAE","automotive dealer video Dubai","car listing photography UAE"],
      intro: "Dubai's automotive dealership landscape is intensely competitive — with hundreds of franchise and independent dealerships competing for the same high-intent buyers on social media, dubizzle, and CarSwitch. The dealerships that win are those whose content creates trust before the buyer calls: professional stock photography that shows every vehicle accurately, showroom photography that communicates brand quality, and social content that keeps the dealership top-of-mind throughout the consideration cycle.\n\nBackyard Studio Official runs dealership content programmes for new car franchises, used car dealerships, and luxury pre-owned specialists across UAE. Our dealership clients range from single-location independents to multi-brand groups with 8 to 12 branches needing consistent content across all locations.\n\nThe operational requirement for dealerships is fundamentally different from campaign-based production: it's continuous, high-volume, and time-sensitive. A busy Dubai dealership may add 20 to 50 used vehicles to stock every week, each requiring photography before the listing goes live. New model arrivals need showroom photography within days of the units arriving. Social content needs to be produced on a schedule rather than ad hoc. This requires a partner with the operational infrastructure to deliver consistently at volume — not a freelancer who delivers when convenient.",
      challenge: "High-volume, consistent quality is the dealership content problem that most production setups can't solve. It's straightforward to produce excellent photography for a one-off launch. It's much harder to produce photography at the same standard for every unit that enters stock, every week, without variation — while also managing the social content calendar and the occasional new model launch.",
      solution: "We build dealership programmes around standard operating procedures — agreed shot lists, consistent lighting setups, naming conventions, and delivery workflows that make the content output predictable and reliable regardless of vehicle volume. Monthly retainer clients get guaranteed scheduling slots, dedicated crew, and a direct communication line to our operations team for priority requests.",
      services: [
        { label: "Stock Photography Programme", href: "/services/photo-shoots", desc: "Weekly or bi-weekly stock photography for new arrivals — consistent, fast, and listing-ready." },
        { label: "Showroom & Facility Photography", href: "/services/photo-shoots", desc: "Showroom interior, exterior, brand environment, and team photography for marketing materials." },
        { label: "Social Media Content Package", href: "/services/social-media-content", desc: "Monthly social content — Reels, carousels, stories, and promotional content for dealership channels." },
        { label: "New Model Launch Content", href: "/services/dvcs", desc: "New model arrival photography and video — showroom delivery sequences, spec highlights, walk-around films." },
        { label: "Used Car Photography", href: "/services/photo-shoots", desc: "High-volume used car photography optimised for dubizzle, CarSwitch, YallaMotor, and brand site listings." },
        { label: "Team & Brand Photography", href: "/services/corporate-videography", desc: "Sales team portraits, service team photography, and brand environment shots for dealership websites." },
      ],
      results: [
        { stat: "24h", label: "Stock photography turnaround guaranteed" },
        { stat: "Weekly", label: "Recurring programmes available" },
        { stat: "All UAE", label: "Multi-branch programmes across all emirates" },
        { stat: "Consistent", label: "Standard quality across all units and locations" },
      ],
      caseStudy: {
        title: "Multi-Branch Used Car Dealership Programme",
        client: "6-Branch Used Car Group, Dubai and Northern Emirates",
        result: "Stock listing time reduced from 3 days to 6 hours; enquiry rate up 28%",
        body: "A 6-branch used car group was losing buyers because their stock was slow to list and inconsistently photographed. We implemented a weekly photography programme — dedicated crew visiting each branch on a fixed day each week, standard 12-image shot list per vehicle, editing and delivery within 6 hours of the shoot.\n\nWithin 90 days, average time from vehicle arrival to live listing dropped from 3 days to 6 hours. The consistency of photography across all 6 branches meant that a buyer looking at vehicles from different locations couldn't tell which branch the car was from — only the listing detail differed. Enquiry rate across the group's dubizzle listings increased 28% over the quarter following implementation."
      },
      faqs: [
        { q: "How does a dealership photography retainer work?", a: "A dealership retainer works on a monthly fee basis that covers an agreed volume of vehicles per month and a set number of shoot days. Additional vehicles beyond the agreed volume are charged at a per-unit rate. Retainer clients get priority scheduling, dedicated crew, and a guaranteed 24-hour turnaround from shoot to delivery." },
        { q: "Can you photograph both new and used vehicles?", a: "Yes. We produce photography for both new model stock and used vehicle inventory. New car photography typically emphasises brand presentation and spec highlights. Used car photography focuses on accurate condition representation — showing the vehicle clearly from all angles with interior and exterior detail that gives buyers confidence." },
        { q: "Do you cover multiple dealership branches across UAE?", a: "Yes. We run multi-branch dealership programmes across UAE — typically with a fixed schedule for each branch location. For groups with branches across multiple emirates, we coordinate routing to minimise travel and cost." },
        { q: "What listing platforms do you optimise photography for?", a: "We produce dealership photography optimised for dubizzle, CarSwitch, YallaMotor, AutoTrader UAE, and the dealership's own website. Each platform has specific image requirements and the visual conventions that maximise listing click-through rate on that platform — we plan and deliver for all of them." },
      ],
      relatedLocations: [
        { label: "Dubai Dealerships", href: "/locations/dubai" },
        { label: "Abu Dhabi Showrooms", href: "/locations/abu-dhabi" },
        { label: "Sharjah Auto Market", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Car Commercial Production Dubai 2026", href: "/blog/car-commercial-dubai-2026" },
        { title: "Automotive Production UAE", href: "/industries/automotive" },
      ],
    },

  },

  /* ── TECHNOLOGY ── */
  "tech": {

    "saas": {
      parentSlug: "tech",
      parentName: "Technology",
      name: "SaaS & App Video Production",
      tagline: "Software Product Content That Converts — UAE & GCC",
      heroImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1920&q=80",
      metaTitle: "SaaS Video Production Dubai UAE | Backyard Studio",
      metaDescription: "SaaS product demos, app launch videos and software explainers for UAE startups. Investor content, onboarding films and social reels. Free quote.",
      keywords: ["SaaS video production Dubai","app demo video UAE","software product video Dubai","SaaS explainer video UAE","product demo video Dubai","app launch content UAE","B2B software video Dubai","startup product video UAE","mobile app video Dubai","SaaS marketing content UAE"],
      intro: "Software-as-a-Service products face a unique video production challenge: the product itself is often invisible, abstract, or difficult to communicate in a short format. The best SaaS content never shows software — it shows the human problem the software eliminates, the relief of that problem disappearing, and the business outcome that follows. Backyard Studio Official produces product content for SaaS companies, mobile app developers, and software platforms operating in UAE and across the GCC.\n\nThe UAE SaaS market has specific characteristics that shape production requirements. Many of the most successful SaaS companies here serve dual markets: the local UAE and GCC enterprise market, where B2B sales cycles are long and trust-building content is paramount, and international expansion markets where UAE is a proof-of-concept before scaling to larger geographies. Content needs to serve both simultaneously — credible to a regional enterprise buyer while compelling to an international investor reviewing the deck.\n\nFor B2B SaaS, the content that most reliably influences purchase decisions includes customer testimonial videos (showing real UAE businesses that have adopted the product), workflow demo videos (showing the product solving a specific named problem in 60 to 90 seconds), and founder content (building personal trust in the company behind the software). We produce all three as part of integrated SaaS content programmes.\n\nFor consumer app launches, the requirements shift toward social-first creative — high-impact launch Reels optimised for UAE's social media demographics, App Store preview videos that communicate value in 15 seconds, and UGC-style creative for paid social campaigns on Meta and TikTok.",
      challenge: "Most SaaS video content fails at the brief stage: it tries to show the product rather than the problem, and ends up communicating nothing compelling to the audience. A demo video that screen-records software functionality without a human narrative context has almost zero persuasive power — it answers 'what does it do' before anyone has been convinced they care about the category.\n\nThe second failure mode is UAE market misalignment. International SaaS companies often try to repurpose European or American product content for the Gulf market — without adapting for the specific business pain points, cultural context, or visual references that resonate with UAE buyers.",
      solution: "We develop SaaS content from a problem-first script framework — identifying the specific pain point the product solves, finding the most emotionally resonant way to show that problem on screen, and then revealing the product as the solution. Every demo video we produce starts with the problem, not the product.\n\nFor UAE market adaptation, we adapt the specific business contexts, faces, office environments, and cultural references to match the reality of doing business in Dubai — rather than showing generic Western corporate environments that feel imported.\n\nFor investor content, we work closely with founders to identify the narrative architecture that communicates the investment thesis — market size, problem acuity, solution differentiation, and team credibility — within a 90-second format that holds attention through a full viewing.",
      services: [
        { label: "Product Demo Videos", href: "/services/dvcs", desc: "60 to 90 second problem-first product demos for website, sales outreach, and investor presentations." },
        { label: "App Launch Campaign Content", href: "/services/reels", desc: "App Store preview video, launch Reels, and social campaign content for iOS and Android launches." },
        { label: "Customer Testimonial Videos", href: "/services/testimonial-videos", desc: "Authentic B2B customer success stories — filmed with UAE business clients using the product." },
        { label: "Investor Pitch Videos", href: "/services/corporate-brand-films", desc: "90-second company overview films for VC fundraising rounds and investor deck embedding." },
        { label: "SaaS Onboarding Content", href: "/services/youtube-content", desc: "Feature walkthrough videos, onboarding tutorials, and help centre video content." },
        { label: "LinkedIn Founder Content", href: "/services/youtube-content", desc: "Thought leadership video series and founder interview content for LinkedIn distribution." },
      ],
      results: [
        { stat: "100+", label: "Tech startups and SaaS brands served" },
        { stat: "48h", label: "Demo video delivery standard" },
        { stat: "GCC", label: "Content adapted for Gulf B2B markets" },
        { stat: "All Stages", label: "Seed through Series B production programmes" },
      ],
      caseStudy: {
        title: "B2B SaaS Product Launch — UAE Enterprise Market",
        client: "Dubai-Based HR Technology Platform",
        result: "Demo video embedded in outreach: 34% higher meeting conversion vs no video",
        body: "A Dubai HR technology company needed a product demo video to support their enterprise sales outreach to UAE and GCC companies. Their existing collateral was text-heavy and required a long discovery call to explain the value proposition.\n\nWe developed a 75-second problem-first demo video: the first 20 seconds showed the specific pain of manual HR documentation for a UAE SME, the middle 40 seconds showed the product eliminating that pain in a real workflow, and the final 15 seconds showed the business outcome in numbers.\n\nThe sales team embedded the video in cold outreach emails to enterprise prospects. Meeting conversion rate — from first email to booked demo call — increased 34% compared to the previous quarter's text-only outreach. The company subsequently expanded the format to 4 additional product modules."
      },
      faqs: [
        { q: "How long should a SaaS demo video be?", a: "For cold outreach and social media, 60 to 90 seconds is optimal. For website hero sections, 90 to 120 seconds is acceptable if the first 30 seconds are compelling. For investor decks, 60 to 90 seconds is the standard. For onboarding and feature tutorials, 2 to 5 minutes is appropriate because the viewer is already a customer with a specific learning goal." },
        { q: "Can you produce SaaS video in Arabic for GCC enterprise sales?", a: "Yes. We produce SaaS content in both English and Arabic — including Arabic-language voiceover with native business Arabic speakers, bilingual lower-thirds, and culturally adapted versions of product demos for GCC market distribution. Enterprise sales in Saudi Arabia, Qatar, and Kuwait often requires Arabic-language materials." },
        { q: "Do you produce App Store preview videos?", a: "Yes. We produce App Store and Google Play preview videos to Apple and Google's current specifications — the 15 to 30 second autoplay videos that appear on app listing pages. These require specific framing for device mockup presentation and a content structure that communicates the app's value proposition without audio, since most App Store previews autoplay muted." },
        { q: "How does the script development process work?", a: "For demo videos and investor content, script development is included in the production fee. We run a discovery session with your team (45 to 60 minutes) to understand the product, the target audience, the specific problem being solved, and the desired viewer action. We then draft a script, share it for feedback, revise, and finalise before any filming begins. The script is the most important part of SaaS video production and we treat it accordingly." },
      ],
      relatedLocations: [
        { label: "Dubai Tech Ecosystem", href: "/locations/dubai" },
        { label: "Abu Dhabi Tech", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Technology Production UAE", href: "/industries/tech" },
      ],
    },

    "gitex": {
      parentSlug: "tech",
      parentName: "Technology",
      name: "GITEX Event Production",
      tagline: "GITEX Coverage, Brand Activations & Tech Event Content",
      heroImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80",
      metaTitle: "GITEX Video Production Dubai | Backyard Studio",
      metaDescription: "GITEX event coverage, booth activations, conference content and tech brand video in Dubai. Full-service production for exhibitors and organisers. Free quote.",
      keywords: ["GITEX video production Dubai","GITEX photography UAE","tech event video Dubai","GITEX booth coverage","conference video Dubai","technology event production UAE","GITEX content creator Dubai","tech conference coverage UAE"],
      intro: "GITEX Global is the largest technology event in the Middle East and one of the largest in the world. For the three weeks surrounding GITEX — the main show, GITEX Expand North Star, and the associated side events — Dubai becomes the epicentre of the global tech industry's Middle East and Africa strategy. Backyard Studio Official produces content for GITEX exhibitors, technology brands, conference speakers, and event organisers across the full GITEX ecosystem.\n\nFor exhibitors, GITEX content serves multiple simultaneous purposes: live social media content that demonstrates booth traffic and brand presence to audiences watching remotely, CEO and product team interview content that builds thought leadership during the event window, partnership announcement content that captures key moments in real time, and a polished event recap film that becomes a core asset in the following year's participation planning and sponsorship conversations.\n\nFor technology brands that aren't exhibiting but are active at GITEX side events, dinners, and networking activities, content production requires a mobile, reactive team that can cover unscheduled moments and produce social content on the same day. The GITEX social media environment moves fast — content that arrives two days after a panel discussion or product announcement has missed the window of maximum relevance.\n\nBackyard Studio Official has produced GITEX content for technology companies across a wide range of sectors and sizes, from early-stage startups exhibiting for the first time to global technology brands with 10-metre double-storey stands. We understand the operational environment of World Trade Centre during GITEX week — the access protocols, the best shooting positions in the halls, the timing of key moments, and the logistical requirements for fast content delivery in a high-traffic convention centre.",
      challenge: "GITEX is one of the most logistically demanding production environments in the UAE. The convention centre is enormous, exhibitor stands are densely packed, event schedules are unpredictable, and the noise and lighting conditions in the halls are challenging for audio and camera work. A team that hasn't produced at GITEX before spends significant time solving operational problems rather than producing content.",
      solution: "Our GITEX production teams know World Trade Centre's layout, the best positions for filming in each hall, the light conditions at different times of day, and the access protocols that apply to different exhibitor tiers. We pre-plan GITEX productions with full shot lists, scheduled interview slots, and social content templates that allow fast turnaround without requiring creative decisions under pressure on show days.",
      services: [
        { label: "Booth Coverage & Daily Highlights", href: "/services/event-videography", desc: "Full booth coverage with same-day highlight videos delivered each evening of the event." },
        { label: "CEO & Spokesperson Interviews", href: "/services/corporate-videography", desc: "On-stand interview content with company leadership — produced for social, media, and internal use." },
        { label: "Product & Partnership Announcements", href: "/services/dvcs", desc: "Same-day announcement content delivered before press coverage cycle closes." },
        { label: "Social Media Content — Live", href: "/services/reels", desc: "Live social content team producing Reels and Stories from the booth throughout each show day." },
        { label: "Event Recap Film", href: "/services/corporate-brand-films", desc: "3 to 5 minute GITEX recap film for year-round marketing and next-year sponsorship conversations." },
        { label: "Conference Session Coverage", href: "/services/event-videography", desc: "Speaker session video, panel coverage, and keynote documentation for conference content libraries." },
      ],
      results: [
        { stat: "Same Day", label: "Social content delivery every show day" },
        { stat: "GITEX", label: "Experienced in WTCAD production environment" },
        { stat: "All Halls", label: "Coverage across all GITEX exhibition halls" },
        { stat: "48h", label: "Full recap film post-event" },
      ],
      caseStudy: {
        title: "Global Tech Brand — GITEX 5-Day Coverage",
        client: "International B2B Technology Platform, European HQ",
        result: "GITEX social content reached 2.1M impressions; 3 partnership announcements covered same-day",
        body: "A European B2B technology company with regional HQ in Dubai needed full GITEX coverage across 5 show days, including daily highlight videos, CEO interview content, and same-day partnership announcement coverage for 3 scheduled partnership signings.\n\nWe deployed a dedicated 3-person GITEX team — one content director, one camera operator, one editor — embedded at the client's stand for the full 5-day show. Daily highlight videos were delivered to the client's social team by 7pm each evening. The 3 partnership announcement videos were delivered within 4 hours of each signing ceremony.\n\nGITEX social content reached 2.1 million impressions across LinkedIn, Instagram, and Twitter over the 5-day period. The recap film, delivered 48 hours after show close, was used as the central asset in the client's GITEX 2026 participation proposal to their global marketing leadership.",
      },
      faqs: [
        { q: "Do you need special accreditation to film at GITEX?", a: "Yes. GITEX requires media accreditation for video production teams operating in the halls. Exhibitor-affiliated production teams can operate under the exhibitor's badge allocation. For independent media coverage, separate media accreditation is required from DWTC. Backyard Studio Official manages accreditation applications for all our GITEX clients as part of our standard event production process." },
        { q: "Can you handle fast turnaround for partnership announcements?", a: "Yes. Partnership and product announcement content is the most time-sensitive deliverable at GITEX. We produce announcement videos with a 4-hour turnaround from filming to delivery — designed to be social-ready before the tech press cycle closes on the same day. This requires pre-built edit templates and a dedicated editor working during the show day." },
        { q: "Do you also cover GITEX Expand North Star and GITEX side events?", a: "Yes. Our GITEX production service covers the main GITEX Global show, Expand North Star, and the ecosystem of side events, dinners, and networking activities during GITEX week. For clients with presence across multiple GITEX venues, we coordinate multi-location coverage with appropriate team sizing." },
        { q: "What is the cost of GITEX event production?", a: "GITEX production is quoted per day based on crew size and deliverable requirements. A single-day booth coverage package with a 2-person crew and same-day highlight delivery starts from AED 5,500. A full 5-day GITEX programme with a dedicated embedded team, daily highlights, interview content, and post-show recap film starts from AED 22,000." },
      ],
      relatedLocations: [
        { label: "Dubai Events Production", href: "/locations/dubai" },
        { label: "Abu Dhabi Conference Coverage", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Technology Production UAE", href: "/industries/tech" },
      ],
    },

    "startup": {
      parentSlug: "tech",
      parentName: "Technology",
      name: "Startup Investor Content",
      tagline: "Pitch Films, Founder Content & Startup Brand Video — UAE",
      heroImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1920&q=80",
      metaTitle: "Startup Video Production Dubai UAE | Backyard Studio",
      metaDescription: "Investor pitch videos, founder content and startup brand films in Dubai UAE. Seed to Series B production packages. GCC market positioning. Free quote.",
      keywords: ["startup video production Dubai","investor pitch video UAE","founder content Dubai","startup brand film UAE","pitch deck video Dubai","startup content creator UAE","venture capital video Dubai","startup launch film UAE"],
      intro: "Dubai's startup ecosystem has grown into one of the most active in the Middle East, with DIFC FinTech Hive, Hub71 in Abu Dhabi, and a growing number of accelerators and VC-backed startups making the UAE one of the region's primary innovation hubs. For early-stage and growth-stage startups, content production serves a specific set of commercial objectives that differ from established businesses: investor relations, talent acquisition, customer acquisition on limited budget, and brand positioning in a competitive product category.\n\nBackyard Studio Official produces startup content from seed stage through to Series B, with production packages and pricing structures designed for the capital efficiency requirements of early-stage companies. We understand that a seed-stage startup cannot spend AED 80,000 on a brand film — and that the same brand film produced for AED 18,000 can serve investor decks, website hero sections, LinkedIn thought leadership, and App Store listings simultaneously if planned correctly from the outset.\n\nInvestor pitch videos are the highest-stakes deliverable in startup content production. A 90-second investor video that appears in a fundraising deck will be watched by 50 to 500 investors — some of whom will make a decision about whether to read further based entirely on how that 90 seconds makes the company feel. The production quality is secondary to the narrative: investors who see a polished video with the wrong story are not persuaded. Investors who see a compelling story told with credible production quality move to the next stage of diligence.\n\nWe develop startup investor content from a narrative-first process — understanding the investment thesis, the market opportunity, the unfair advantage, and the team story before any camera is deployed. The content that comes out of that process serves not only the fundraising round but the startup's broader brand story for the 12 to 24 months following the raise.",
      challenge: "Most startup content fails because it's built backwards — the production happens before the narrative is clear, and the result is a video that looks good but says nothing memorable. The second failure mode is investor video that feels like a product demo rather than a company story. Investors already understand the product category; what they need to understand is why this team, in this market, at this moment.",
      solution: "We run a structured narrative development session with each startup founder before any production begins. The session identifies the investment thesis, the market entry narrative, the team's relevant credentials, and the single most compelling proof point the company has at the time of filming. Everything that appears in the video comes from that session — so every second of content is doing commercial work rather than filling time.",
      services: [
        { label: "Investor Pitch Video", href: "/services/corporate-brand-films", desc: "90-second company overview for fundraising decks — narrative-first, investor-specific framework." },
        { label: "Founder & Team Content", href: "/services/corporate-videography", desc: "Founder interview series, team culture content, and LinkedIn thought leadership video." },
        { label: "Product Demo Video", href: "/services/dvcs", desc: "60 to 90 second problem-first product demo for website, sales outreach, and investor materials." },
        { label: "Brand Launch Film", href: "/services/corporate-brand-films", desc: "Company brand film for launch announcements, press coverage, and partner communications." },
        { label: "App & Product Social Content", href: "/services/reels", desc: "Product launch Reels, TikTok content, and social campaign assets for product-led growth." },
        { label: "Office & Culture Photography", href: "/services/photo-shoots", desc: "Office environment photography, team portraits, and culture content for recruitment and press." },
      ],
      results: [
        { stat: "90s", label: "Standard investor pitch video format" },
        { stat: "Seed to B", label: "Production packages for all startup stages" },
        { stat: "GCC", label: "Content positioned for Gulf investor markets" },
        { stat: "48h", label: "Investor pitch video delivery" },
      ],
      caseStudy: {
        title: "Series A Fundraising Pitch Video — UAE FinTech",
        client: "UAE-Based B2B FinTech Startup",
        result: "Pitch video in Series A deck; round closed at AED 18M from 3 GCC family office investors",
        body: "A Dubai FinTech startup raising a Series A round needed an investor video for their fundraising deck. Their existing materials included a detailed pitch deck and a product demo video produced by their own team — but they lacked a compelling company overview film that conveyed the team's credibility and the market opportunity at scale.\n\nWe ran a 90-minute narrative development session with the two co-founders, identifying the founding story, the market validation evidence, and the specific proof point that most clearly demonstrated product-market fit. From that session we developed a 85-second script, shot over one day at their DIFC office, and delivered within 48 hours.\n\nThe video was embedded in the Series A deck sent to 40 GCC investors. The round closed at AED 18 million from 3 GCC family office investors within 60 days of the deck going out.",
      },
      faqs: [
        { q: "How long should a startup investor pitch video be?", a: "90 seconds is the established standard for investor pitch videos embedded in decks. Some investors prefer 60 seconds; very few want more than 2 minutes. We produce investor videos at 85 to 95 seconds — enough time to establish the market problem, present the solution, show the team, and communicate the ask, without overstaying the attention window." },
        { q: "Do you work with pre-revenue startups?", a: "Yes. Some of our most important startup content work is for pre-revenue companies where the pitch video is one of the first professional content assets the company has produced. We have packages specifically designed for pre-revenue startups at AED 8,000 to AED 15,000 that cover an investor pitch video and 2 to 3 social content assets." },
        { q: "Can you produce content in Arabic for GCC investor outreach?", a: "Yes. We produce bilingual startup content in English and Arabic, including Arabic-language investor videos for family office outreach in Saudi Arabia, Kuwait, and Qatar where Arabic-language materials are expected. Arabic versions are produced with native business Arabic speakers and are culturally adapted rather than directly translated." },
        { q: "How do you approach confidentiality for early-stage startups?", a: "We operate under NDA for all startup client relationships on request. Our production team is accustomed to working with pre-announcement content — unreleased products, unannounced funding rounds, and proprietary technology demonstrations — and understands the commercial sensitivity of early-stage startup information." },
      ],
      relatedLocations: [
        { label: "Dubai Startup Ecosystem", href: "/locations/dubai" },
        { label: "Abu Dhabi Hub71", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Technology Production UAE", href: "/industries/tech" },
      ],
    },

    "fintech": {
      parentSlug: "tech",
      parentName: "Technology",
      name: "FinTech Video Production",
      tagline: "Financial Technology Content for UAE and GCC Markets",
      heroImage: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1920&q=80",
      metaTitle: "FinTech Video Production Dubai UAE | Backyard Studio",
      metaDescription: "FinTech video production in Dubai and UAE. Product demos, investor content, regulatory communications and brand films for financial technology. Free quote.",
      keywords: ["fintech video production Dubai","financial technology content UAE","fintech brand film Dubai","payments video production UAE","digital banking video Dubai","fintech marketing content UAE","neobank brand video Dubai","fintech explainer UAE"],
      intro: "Dubai has established itself as the Gulf's leading FinTech hub, with DIFC FinTech Hive, Abu Dhabi's Hub71, and a regulatory framework that has attracted hundreds of financial technology companies from across the world. The UAE FinTech sector spans payments, digital banking, wealth management, insurtech, proptech, and regulatory technology — each with specific content requirements shaped by their product category, their target customer, and the regulatory environment in which they operate.\n\nBackyard Studio Official produces content for FinTech companies at every stage: seed-stage startups building their first investor materials, growth-stage scale-ups producing product content for enterprise sales, and established FinTech brands maintaining a content programme across multiple product lines. We understand the specific constraints that financial services content operates within — regulatory compliance requirements, the conservative visual vocabulary expected by institutional buyers, and the need for trust signals in content targeting retail financial consumers.\n\nFinTech product content faces a specific challenge that general corporate video doesn't: the product involves money, and viewers apply a higher standard of trust scrutiny to financial content than to other product categories. A consumer evaluating a payments app or a digital wallet is asking not only whether the product is useful but whether the company behind it is credible enough to be trusted with their financial information. Content that communicates credibility — through production quality, spokesperson authority, customer testimony, and regulatory compliance signals — performs significantly better in the FinTech category than generic corporate video.\n\nFor B2B FinTech selling to enterprise clients — banks, insurance companies, large retailers — content operates in a longer sales cycle context. The product demo video that appears in a sales deck will be reviewed by multiple stakeholders across a 3 to 12 month procurement process. It needs to communicate technical capability, security and compliance credentials, and partnership potential simultaneously, while remaining clear and compelling to non-technical senior decision-makers.",
      challenge: "FinTech content sits at the intersection of two conflicting creative demands: it needs to communicate technical sophistication to technical evaluators while remaining accessible and trustworthy to non-technical buyers and retail consumers. Content that's too technical alienates the business decision-maker. Content that's too simple fails to satisfy the technical evaluation. Most FinTech video content picks one audience and ignores the other.",
      solution: "We develop FinTech content from a layered communication framework — a single primary narrative that communicates the core value proposition to any viewer, with a supporting layer of technical specificity that satisfies technical evaluators who look closer. The visual vocabulary we use for FinTech — clean office environments, data visualisation sequences, security credential close-ups — signals credibility without requiring technical claims in the script.",
      services: [
        { label: "FinTech Product Demo Videos", href: "/services/dvcs", desc: "Problem-first product demos showing the financial technology in a realistic use context." },
        { label: "Investor Relations Content", href: "/services/corporate-brand-films", desc: "Company overview films, Series A/B fundraising pitch videos, and investor update content." },
        { label: "B2B Sales Content", href: "/services/corporate-videography", desc: "Enterprise sales deck video, security and compliance credential videos, and partnership content." },
        { label: "Consumer Brand Films", href: "/services/corporate-brand-films", desc: "Trust-building brand films for consumer FinTech products in retail banking, payments, and insurance." },
        { label: "Regulatory & Compliance Content", href: "/services/corporate-videography", desc: "Regulated communications content for CBUAE, ADGM, and DIFC compliance requirements." },
        { label: "Conference & GITEX Content", href: "/services/event-videography", desc: "Industry conference coverage, panel session video, and award ceremony content for FinTech events." },
      ],
      results: [
        { stat: "DIFC", label: "ADGM and DIFC compliance environment experienced" },
        { stat: "B2B + B2C", label: "Content for both enterprise and retail FinTech" },
        { stat: "GCC", label: "Content positioned for Gulf regulatory markets" },
        { stat: "48h", label: "Product demo video standard delivery" },
      ],
      caseStudy: {
        title: "B2B Payments Platform — Enterprise Sales Content",
        client: "UAE-Based B2B Payments Platform",
        result: "Sales cycle shortened by 3 weeks; demo request conversion from cold email up 29%",
        body: "A DIFC-registered B2B payments platform was losing prospects in the early stages of their enterprise sales cycle because their product story required a long discovery call to communicate clearly. Their existing collateral was text-heavy and the product complexity was working against them.\n\nWe produced a 75-second product demo video using a problem-first script: the first 25 seconds showed the specific pain of reconciling multi-currency B2B payments across UAE and Saudi Arabia operations, the middle 35 seconds showed the platform eliminating that pain in a realistic workflow, and the final 15 seconds showed the compliance credential signals that enterprise buyers need to see before engaging in procurement.\n\nThe sales team embedded the video in cold outreach to CFOs and treasury managers at UAE enterprise targets. Demo request conversion from cold email increased 29%, and the average time from first contact to booked demo reduced by 3 weeks versus the previous quarter.",
      },
      faqs: [
        { q: "Do you understand DIFC and ADGM regulatory requirements for financial content?", a: "Yes. Backyard Studio Official has produced content for DIFC and ADGM-registered financial services companies and understands the communication standards and compliance requirements that apply to regulated financial content in the UAE. We do not provide legal or compliance sign-off — that remains the client's responsibility — but we are experienced with the production constraints that regulated financial content operates within." },
        { q: "Can you produce content for Islamic finance and Sharia-compliant products?", a: "Yes. We produce content for Islamic finance products including Sharia-compliant banking, takaful, and Islamic fintech platforms. Arabic-language versions and culturally appropriate visual content for Islamic finance products are available as part of our standard bilingual service." },
        { q: "How do you handle compliance review in the content approval process?", a: "We build compliance review into our standard approval process for regulated FinTech clients. After the first cut is delivered, we provide an explicit compliance review window — typically 5 business days — before the final revision round. This allows the client's legal and compliance team to review content before we make any additional changes, avoiding multiple revision rounds driven by compliance requirements." },
        { q: "What is the typical cost of a FinTech brand film?", a: "A FinTech product demo video starts from AED 12,000 for a 60 to 90 second problem-first format. A full brand film with production design, multiple interview subjects, and a 3 to 5 minute running time starts from AED 28,000. Investor pitch videos for fundraising rounds are quoted separately based on the scope of narrative development required. All quotes are provided within 2 hours of receiving a brief." },
      ],
      relatedLocations: [
        { label: "DIFC Dubai FinTech", href: "/locations/dubai" },
        { label: "Abu Dhabi Hub71", href: "/locations/abu-dhabi" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Technology Production UAE", href: "/industries/tech" },
      ],
    },

  },

  /* ── HEALTHCARE ── */
  "healthcare": {

    "dental": {
      parentSlug: "healthcare",
      parentName: "Healthcare",
      name: "Dental Clinic Photography & Video",
      tagline: "Dental Clinic Content That Builds Patient Trust",
      heroImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80",
      metaTitle: "Dental Clinic Video Dubai UAE | Backyard Studio",
      metaDescription: "Dental clinic photography and video production in Dubai UAE. Patient testimonials, clinic tours. Free quote.",
      keywords: ["dental clinic video Dubai","dental photography UAE","dentist video Dubai","dental clinic marketing content UAE","dental practice film Dubai","dental social media content UAE","dentist photography Dubai","dental clinic brand film UAE"],
      intro: "Dubai's dental market is one of the most competitive in the Middle East, with hundreds of private dental practices competing for patients across the emirate and the wider UAE. The practices that attract and retain patients most effectively are those whose content builds trust before the patient walks through the door — showing the clinic environment, the team, the technology, and the patient experience in a way that reduces the anxiety that many patients feel about dental visits.\n\nBackyard Studio Official produces content for dental clinics, specialist dental practices, and dental groups across UAE. Our dental content production experience covers general dentistry, cosmetic dentistry, orthodontics, implantology, and specialist dental surgery — each with specific content requirements shaped by the patient's decision-making process and the clinical environment's visual characteristics.\n\nDental content operates in a high-trust, high-stakes decision context. A patient choosing a dental clinic is making a significant financial and personal trust commitment — treatment costs in Dubai's private dental market start at AED 500 and can exceed AED 50,000 for comprehensive cosmetic or implant cases. Content that communicates clinical quality, team expertise, hygiene standards, and patient satisfaction influences this decision in a way that generic advertising does not.\n\nFor cosmetic dentistry specifically, before-and-after content — done ethically with patient consent and accurate representation — is one of the most powerful marketing assets a dental practice can have. We produce before-and-after photography to clinical standards, ensuring accurate colour representation, consistent lighting between before and after images, and patient presentation that is professional and reassuring rather than promotional in a way that patients would find off-putting.\n\nSocial media content for dental practices in Dubai has matured significantly. TikTok and Instagram content from UAE dental clinics is one of the most engaged healthcare content categories on social media in the region. Educational content (how to maintain good dental hygiene, what to expect from specific treatments, myth-busting common dental anxieties) performs particularly well when produced with the right clinical authority tone.",
      challenge: "Dental clinic content has specific technical requirements — dental operatories are small, colour-sensitive environments where standard photography and video approaches often produce clinical imagery that looks cold or anxiety-inducing rather than reassuring. Additionally, clinical content involving patients requires careful consent management and representation that complies with UAE healthcare authority guidelines.",
      solution: "We have developed specific lighting setups and camera positions for dental operatory environments that produce warm, reassuring imagery without misrepresenting the clinical setting. Our dental content team understands the DHA and MOH content requirements for healthcare marketing in UAE, and we build consent and compliance processes into our standard dental clinic production workflow.",
      services: [
        { label: "Patient Testimonial Videos", href: "/services/testimonial-videos", desc: "Authentic patient outcome stories — consent-managed, clinically accurate, and emotionally compelling." },
        { label: "Clinic Environment Photography", href: "/services/photo-shoots", desc: "Reception, operatory, and team photography that communicates quality and hygiene standards." },
        { label: "Treatment Explainer Videos", href: "/services/corporate-videography", desc: "Patient education videos explaining specific treatments — for website, waiting room, and social." },
        { label: "Social Media Content Package", href: "/services/reels", desc: "Monthly social content for Instagram and TikTok — educational, reassurance-focused, and culturally appropriate." },
        { label: "Before-and-After Photography", href: "/services/photo-shoots", desc: "Clinical before-and-after photography for cosmetic dentistry — consistent, accurate, and ethically managed." },
        { label: "Team & Brand Photography", href: "/services/photo-shoots", desc: "Dentist portraits, hygienist team photography, and specialist profile images for website and DHA listings." },
      ],
      results: [
        { stat: "DHA", label: "Compliant with UAE healthcare marketing guidelines" },
        { stat: "Consent", label: "Full patient consent managed in production process" },
        { stat: "48h", label: "Social content delivered within 48 hours" },
        { stat: "All UAE", label: "Dental clinic coverage across all 7 emirates" },
      ],
      caseStudy: {
        title: "Cosmetic Dental Clinic — Full Content Programme",
        client: "Dubai Cosmetic Dental Practice, JBR",
        result: "Online consultation bookings up 65% within 3 months of content programme launch",
        body: "A JBR cosmetic dental practice was struggling to differentiate in a competitive Dubai market. Their website had generic stock photography and no video content. Patient acquisition was driven almost entirely by referral with limited social media presence.\n\nWe produced a full content programme: clinic environment photography for the website, 4 patient testimonial videos with full consent management, a 3-minute brand film featuring the lead dentist explaining the clinic's cosmetic philosophy, and a monthly social content plan producing 8 social posts per month across Instagram and TikTok.\n\nOnline consultation booking requests increased 65% within 3 months of the content going live. The clinic's Instagram following grew from 800 to 3,400 in the same period. The lead dentist's professional profile photography was used for a Dubai Health Authority speaking engagement confirmation and cited as a factor in the invitation.",
      },
      faqs: [
        { q: "Do you understand DHA guidelines for dental marketing content in Dubai?", a: "Yes. We produce dental marketing content in compliance with Dubai Health Authority guidelines for healthcare marketing in Dubai. This includes appropriate claims management, patient consent protocols, and the specific restrictions on before-and-after representation that apply to cosmetic treatment marketing. We are not a legal compliance service, but we understand the practical production implications of DHA content standards." },
        { q: "Can you film inside the dental operatory during treatment?", a: "Filming during active treatment requires explicit patient consent and appropriate clinical approval from the practice principal. We support this with a formal video consent process that meets UAE healthcare authority standards. For most dental content purposes, we recommend recreated treatment scenarios with consenting dental team members rather than filming actual patient treatment — the results are visually equivalent and the consent management is straightforward." },
        { q: "How do you produce before-and-after photography accurately?", a: "Before-and-after dental photography requires consistent lighting, camera position, focal length, and patient positioning between the before and after images. We use calibrated colour reference cards to ensure accurate tooth colour representation, and we photograph before and after images in the same operatory under the same controlled lighting. Editing is limited to colour correction and crop — we do not alter the teeth or gum appearance in any way in post-processing." },
        { q: "Do you work with dental groups as well as single practices?", a: "Yes. We produce content programmes for dental groups with multiple branches across UAE. Multi-branch dental groups benefit from a standardised content approach across all locations — consistent brand photography style, a shared social content calendar, and a central brand film that covers the group rather than individual branches. Pricing for multi-branch programmes benefits from economies of scale." },
      ],
      relatedLocations: [
        { label: "Dubai Dental Clinics", href: "/locations/dubai" },
        { label: "Abu Dhabi Dental Practices", href: "/locations/abu-dhabi" },
        { label: "Sharjah Healthcare", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Healthcare Production UAE", href: "/industries/healthcare" },
      ],
    },

    "aesthetic-clinics": {
      parentSlug: "healthcare",
      parentName: "Healthcare",
      name: "Aesthetic & Derma Clinic Video Production",
      tagline: "Results-Led Content for Dubai's Most Competitive Clinic Market",
      heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=80",
      metaTitle: "Aesthetic Clinic Video Production Dubai | Backyard Studio",
      metaDescription: "Video and photography for aesthetic, derma and cosmetic clinics in Dubai and the UAE. Treatment films, doctor profiles, patient journeys and social content.",
      keywords: ["aesthetic clinic video production Dubai","derma clinic photography UAE","cosmetic clinic video Dubai","medical aesthetic content UAE","clinic social media content Dubai","doctor profile video Dubai","aesthetic treatment video UAE","skin clinic video production Dubai"],
      intro: "Dubai has one of the highest concentrations of aesthetic and dermatology clinics anywhere in the world. Jumeirah, Al Wasl, Umm Suqeim, Dubai Healthcare City and Business Bay hold hundreds of clinics competing for the same patients, and almost all of them compete on the same channel: Instagram.\n\nThat competitive density changes what content has to do. In most industries a video introduces a service. In aesthetics, content has to build enough trust that someone will let a stranger inject their face — and it has to do that within advertising rules that are stricter here than most clinic owners realise.\n\nBackyard Studio Official produces content for aesthetic clinics, dermatology practices, cosmetic dentistry and medical spas across the UAE. We produce treatment explainer films, doctor and practitioner profiles, clinic environment films, patient journey content and the steady stream of short-form social content this sector runs on.\n\nThe clinics that win in Dubai are rarely the ones with the flashiest edits. They are the ones whose content makes a specific doctor feel credible and a specific clinic feel clean, calm and competent. We build content around those two outcomes rather than around production spectacle.",
      challenge: "Aesthetic clinic content sits under real regulatory constraints in the UAE. Dubai Health Authority and Ministry of Health advertising rules govern how treatments and outcomes may be presented, and clinics face genuine penalties for non-compliant marketing — which makes many practices default to bland, generic content that builds no trust at all. Technically, the work is unforgiving too: skin is the subject, so lighting that flatters without misrepresenting is essential, clinical white interiors blow out easily, and patient privacy has to be protected absolutely rather than handled casually on the day.",
      solution: "We shoot aesthetic content with skin as the priority: soft, controlled lighting that keeps texture and tone honest, and a grade that does not artificially smooth results, because misleading outcome imagery is both a compliance risk and a refund risk. Clinical interiors are lit to hold detail in white surfaces rather than clipping them. On consent, we work to written patient release before anyone appears on camera, and we build a bank of treatment-explainer and practitioner-led content that carries authority without making prohibited outcome claims — the format that performs best in this market anyway.",
      services: [
        { label: "Treatment Explainer Films", href: "/services/corporate-videography", desc: "Practitioner-led films explaining procedures, suitability and aftercare — the format that converts consultations." },
        { label: "Doctor & Practitioner Profiles", href: "/services/corporate-videography", desc: "Credibility films introducing the clinician, their training and their approach. The single highest-trust asset a clinic owns." },
        { label: "Clinic Environment & Interior Films", href: "/services/real-estate", desc: "Clinic walkthroughs and interior photography showing cleanliness, calm and quality of facility." },
        { label: "Social Content Retainers", href: "/services/social-media-shoots", desc: "Monthly short-form content packages built for Instagram and TikTok, shot in efficient batch sessions." },
      ],
      results: [
        { stat: "1 day", label: "Typical batch shoot for a month of social content" },
        { stat: "DHA", label: "Content planned around UAE health advertising rules" },
        { stat: "48-72h", label: "Standard edit turnaround" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Aesthetic Clinic — Monthly Content Retainer",
        client: "Dubai Aesthetic Clinic",
        result: "A month of compliant social content from one batch day",
        body: "A Jumeirah aesthetic clinic was posting inconsistently and defaulting to stock imagery, which made it indistinguishable from a dozen competitors on the same road. We moved them to a single monthly batch day: practitioner-led treatment explainers, clinic environment coverage, and a set of short vertical cuts — all planned in advance against UAE health advertising constraints so nothing had to be pulled later. One shoot day produced a month of content, which solved the consistency problem that was actually costing them reach.",
      },
      faqs: [
        { q: "How much does aesthetic clinic video production cost in Dubai?", a: "A single batch content day producing a month of social content, plus one or two longer explainer films, typically starts from AED 6,500. Monthly retainers are priced per shoot day and are usually more economical for clinics that need consistent output. Doctor profile films and clinic environment shoots can be quoted individually." },
        { q: "Can you produce content that complies with UAE health advertising rules?", a: "We plan content around DHA and Ministry of Health advertising constraints — which principally means avoiding guaranteed-outcome claims and handling before-and-after material carefully. We are a production company, not a regulatory advisor, so we recommend your clinic's compliance officer or PRO reviews the final content before it is published. Building it correctly from the start makes that review straightforward rather than a rewrite." },
        { q: "How do you handle patient privacy and consent?", a: "Nobody appears in footage without written release obtained before filming, not after. Where a clinic wants treatment content without identifying patients, we shoot to protect identity through framing and focus. We treat this as a hard requirement rather than an on-the-day conversation." },
        { q: "Do you film actual treatments and procedures?", a: "Yes, where the clinic permits it and patient consent is in place. Procedure footage is filmed unobtrusively so it never interferes with clinical work, and it is graded honestly — content that overstates results creates both compliance exposure and patient dissatisfaction." },
        { q: "Can you create a month of social content in one day?", a: "Yes, and it is how most of our clinic clients work. A structured batch day — multiple treatment topics, practitioner pieces to camera, B-roll and environment coverage — reliably produces a month of short-form content. Consistency of posting matters more to reach than the production value of any single video." },
        { q: "Do you work with dermatology, cosmetic dentistry and medical spas too?", a: "Yes. The content approach is the same across aesthetic medicine, dermatology, cosmetic dentistry and medical spas: build trust in the practitioner, show the facility honestly, and explain treatments clearly within advertising rules." },
      ],
      relatedLocations: [
        { label: "Clinic Video Dubai", href: "/locations/dubai" },
        { label: "Abu Dhabi Healthcare Content", href: "/locations/abu-dhabi" },
        { label: "Sharjah Healthcare", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Healthcare Production UAE", href: "/industries/healthcare" },
      ],
    },

    "medical-tourism": {
      parentSlug: "healthcare",
      parentName: "Healthcare",
      name: "Medical Tourism Video Production",
      tagline: "Content That Convinces a Patient to Fly for Treatment",
      heroImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80",
      metaTitle: "Medical Tourism Video Production Dubai | Backyard Studio",
      metaDescription: "Video production for medical tourism in Dubai and the UAE. Facility films, surgeon profiles",
      keywords: ["medical tourism video production Dubai","hospital video UAE","surgeon profile video Dubai","patient journey film UAE","healthcare facility video Dubai","medical tourism marketing content UAE","multilingual medical video Dubai"],
      intro: "Dubai has built medical tourism into a deliberate national strategy, and the Dubai Health Authority actively markets the emirate as a treatment destination. Patients travel here for cosmetic surgery, orthopaedics, fertility treatment, dentistry, ophthalmology and specialist procedures — often choosing between Dubai, Turkey, Thailand and India.\n\nThat decision is made almost entirely online, from another country, with no possibility of visiting first. The patient cannot walk the corridors, meet the surgeon or see the recovery suite. Video is not marketing support in medical tourism — it is the only way a prospective patient can assess a facility before committing to travel, cost and a medical procedure abroad.\n\nBackyard Studio Official produces medical tourism content for hospitals, specialist clinics and treatment centres across the UAE: facility films, surgeon and consultant profiles, patient journey documentaries, and accommodation and recovery content.\n\nBecause the audience is international, we produce this content with translation and subtitling built into the plan from the start — Arabic, Russian and English versions are the common baseline, reflecting the actual source markets for UAE medical tourism.",
      challenge: "Medical tourism content has to overcome a trust deficit that domestic healthcare marketing never faces. The viewer is being asked to fly to another country, pay in advance, and undergo a procedure with a clinician they have never met, in a facility they have never seen. Generic hospital footage — sliding doors, smiling receptionists, stock corridors — actively fails at this, because it is indistinguishable from every competing facility in every competing country. Compounding it, the content must work across languages and cultures without losing credibility in translation.",
      solution: "We build medical tourism content around specificity, because specificity is what converts. That means showing the actual surgeon who will operate, the actual room the patient will recover in, the real arrival-to-discharge sequence, and named credentials rather than vague claims of excellence. Patient journey films — following a real international patient through arrival, consultation, procedure and recovery, with full consent — are the single most effective asset in this category, and we structure them so they can be cut into shorter language-specific versions. Subtitling and voiceover are planned from the shoot stage rather than retrofitted, which keeps the multilingual versions coherent.",
      services: [
        { label: "Facility & Hospital Films", href: "/services/corporate-films", desc: "Complete facility films showing wards, theatres, recovery suites and patient accommodation as they actually are." },
        { label: "Surgeon & Consultant Profiles", href: "/services/corporate-videography", desc: "Credential-led films introducing the specific clinicians who will treat the patient." },
        { label: "Patient Journey Documentaries", href: "/services/documentary", desc: "Real international patient journeys from arrival to discharge — the highest-converting asset in medical tourism." },
        { label: "Multilingual Versions", href: "/services/event-video-editing", desc: "Arabic, Russian and English cuts with subtitling and voiceover, planned from production stage." },
      ],
      results: [
        { stat: "3", label: "Standard language versions — EN, AR, RU" },
        { stat: "2-3", label: "Shoot days for a full facility package" },
        { stat: "DHA", label: "Content built around UAE health advertising rules" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Specialist Centre — International Patient Package",
        client: "UAE Specialist Treatment Centre",
        result: "Facility film, surgeon profiles and patient journey in three languages",
        body: "A UAE specialist centre was attracting enquiries from overseas but losing them at the point where patients compared facilities against Turkish and Indian competitors on price. The gap was not price — it was that nothing on their site showed what a patient would actually experience. We produced a facility film, individual surgeon profiles with stated credentials, and a consented patient journey from airport arrival through to discharge, then cut Arabic and Russian versions from the same material. Specificity, not production gloss, was what made the difference.",
      },
      faqs: [
        { q: "How much does medical tourism video production cost in the UAE?", a: "A complete package — facility film, two to three surgeon profiles, and a patient journey piece — typically starts from AED 25,000 and is filmed across two to three days. Multilingual versions of the same material are usually a modest addition, since translation and subtitling are far cheaper than reshooting." },
        { q: "Can you produce Arabic and Russian versions?", a: "Yes, and we plan for it from the shoot stage rather than adding it afterwards. Arabic, Russian and English cover the main source markets for UAE medical tourism. Building multilingual delivery into the production plan keeps the versions consistent instead of feeling like translations bolted on later." },
        { q: "Do you film real patients?", a: "Yes, with full written consent obtained in advance. A real international patient journey is by a significant margin the most persuasive content in this category, because it answers the questions a prospective patient is actually anxious about — arrival, communication, the room, the recovery, going home. Where a facility prefers not to film patients, we build the same narrative around staff and facility instead." },
        { q: "What makes medical tourism content different from normal hospital marketing?", a: "The viewer cannot visit. A domestic patient can walk in and assess a clinic in person; an international patient is committing to flights, cost and a procedure based solely on what they can see online. That means the content has to be far more specific and far more complete — the actual surgeon, the actual room, the actual process — rather than reassuring but generic imagery." },
        { q: "Do you cover accommodation and recovery facilities?", a: "Yes. For international patients, where they will stay and recover is close to a primary concern rather than an afterthought, so we routinely include accommodation, recovery suites and the surrounding area in facility packages." },
        { q: "Can you work within DHA advertising regulations?", a: "We build content around UAE health advertising constraints, particularly around outcome claims and comparative statements. We are a production company rather than a regulatory advisor, so we recommend your compliance officer reviews final content — planning it correctly from the outset keeps that a review rather than a rework." },
      ],
      relatedLocations: [
        { label: "Medical Video Dubai", href: "/locations/dubai" },
        { label: "Abu Dhabi Healthcare", href: "/locations/abu-dhabi" },
        { label: "All UAE Locations", href: "/locations" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Healthcare Production UAE", href: "/industries/healthcare" },
      ],
    },

  },

  /* ── CORPORATE ── */
  "corporate": {

    "company-profile": {
      parentSlug: "corporate",
      parentName: "Corporate",
      name: "Company Profile Video Production",
      tagline: "Company Profile Films That Win Tenders and Build Trust",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
      metaTitle: "Company Profile Video Dubai UAE | Backyard Studio",
      metaDescription: "Company profile video production in Dubai UAE. Corporate overview films for tender submissions. Free quote in 2 hours.",
      keywords: ["company profile video Dubai","corporate profile film UAE","company video Dubai","company overview film UAE","business profile video Dubai","corporate documentary UAE","company presentation video Dubai","brand film corporate UAE"],
      intro: "The company profile video is the most commercially important piece of content most UAE businesses produce. It appears in tender submissions, investor decks, trade show presentations, website hero sections, LinkedIn pages, and client pitches. A well-produced company profile creates the first impression that either opens or closes the door to a commercial relationship — and in UAE's relationship-driven business culture, that first impression carries exceptional weight.\n\nBackyard Studio Official has produced company profile films for businesses across every sector in UAE — from single-owner SMEs submitting their first government tender to regional headquarters of multinational corporations communicating their UAE strategy to global stakeholders. The commercial objective is the same in every case: establish credibility, communicate capability, and create the impression that this is a company worth doing business with.\n\nThe UAE company profile market has specific characteristics that distinguish it from other markets. Many UAE businesses operate in regulated sectors — government contracting, financial services, construction, healthcare — where the company profile video appears in a formal procurement context alongside technical documents, financial statements, and legal certifications. In this context, the production quality and tone of the video is itself a capability signal. A company profile that looks under-produced in a government tender submission communicates doubt about the company's capacity and attention to quality.\n\nFor businesses with a regional or international client base, the company profile also needs to communicate the UAE business environment in a way that resonates with buyers who may not be familiar with it. Office environment footage, team composition, facility quality, and client relationship footage all function as trust-building signals for international buyers evaluating whether to engage a UAE-based supplier.\n\nBackyard Studio Official's company profile productions typically run 3 to 5 minutes in the standard format, with a 90-second cut for social and digital use, and an extended 8 to 10 minute version for trade show and presentation use. All three are produced from the same shoot day, which maximises cost efficiency for clients who need multiple format versions.",
      challenge: "Company profile videos fail in two common ways. The first is the generic company narrative — the video that describes what the company does without communicating why it matters, who the team is, or what specifically distinguishes it from competitors. The second is the over-produced vanity project — a technically impressive film that says nothing specific about the company's actual capability or commercial proposition.",
      solution: "We develop company profile scripts from a competitive differentiation framework — identifying the specific claims the company can make that competitors cannot, the specific client outcomes that evidence capability, and the specific team expertise that builds personal trust. Every minute of a company profile video should be doing commercial work rather than filling screen time with generic corporate imagery.",
      services: [
        { label: "Full Company Profile Film", href: "/services/corporate-brand-films", desc: "3 to 5 minute corporate overview film for tender submissions, investor materials, and website." },
        { label: "90-Second Social Cut", href: "/services/reels", desc: "Short-form social version cut from the company profile for LinkedIn and YouTube." },
        { label: "Extended Presentation Version", href: "/services/corporate-brand-films", desc: "8 to 10 minute extended company overview for trade show screens and board presentations." },
        { label: "Arabic-Language Version", href: "/services/corporate-videography", desc: "Arabic narration and subtitle version for government procurement and GCC market outreach." },
        { label: "Team & Facility Photography", href: "/services/photo-shoots", desc: "Professional team portraits and office/facility photography produced alongside the video." },
        { label: "Testimonial Integration", href: "/services/testimonial-videos", desc: "Client testimonial videos produced and integrated into the company profile as evidence segments." },
      ],
      results: [
        { stat: "3-5 min", label: "Standard company profile format" },
        { stat: "Same Day", label: "Social cut delivered alongside main film" },
        { stat: "Arabic", label: "Bilingual versions for government procurement" },
        { stat: "All UAE", label: "Company profile production across all 7 emirates" },
      ],
      caseStudy: {
        title: "Government Contracting Tender Submission — Company Profile",
        client: "UAE-Based Construction & FM Company",
        result: "Tender shortlisted in 3 government submissions where previously eliminated at pre-qualification",
        body: "A UAE facilities management company had been consistently eliminated at the pre-qualification stage of government tenders. Their existing company profile was a 4-year old PowerPoint with no video component — while competitors had professional video profiles that were standard submission elements for government procurement.\n\nWe produced a 4-minute company profile film covering the company's 18-year UAE operating history, their facility management project portfolio with UAE government and real estate sector clients, their team structure and certification credentials, and a client testimonial from a government entity that confirmed 4 years of contract performance.\n\nIn the 6 months following the profile's completion, the company was shortlisted in 3 government tender submissions where they had previously been eliminated at pre-qualification. The tender team attributed the change directly to the video's role in communicating company maturity and capability in a format that evaluators engaged with before reviewing the technical submission.",
      },
      faqs: [
        { q: "How long should a company profile video be?", a: "3 to 5 minutes is the standard format for company profile videos in UAE's corporate and government procurement context. For website hero sections, a 60 to 90 second cut performs better. For trade show and boardroom presentations, 8 to 10 minutes is appropriate when the audience is a captive, high-value group. We produce all three formats from the same shoot day so you have the right version for every context." },
        { q: "Can you produce the company profile in Arabic and English?", a: "Yes. Bilingual company profile production — English primary with an Arabic narration and subtitle version — is one of our most common requests. Arabic-language versions are essential for government tender submissions and for regional GCC client communications in Saudi Arabia, Kuwait, and Qatar. We use native business Arabic speakers for narration rather than direct translation services." },
        { q: "What is the typical production timeline for a company profile?", a: "A standard company profile video has a 3 to 4 week timeline from briefing to final delivery. Pre-production and script development takes 1 to 2 weeks. Filming is typically 1 to 2 days. Post-production takes 1 to 2 weeks depending on revision rounds. Rush timelines of 10 to 14 business days are possible for clients with a tender submission deadline." },
        { q: "What does a company profile video cost in Dubai?", a: "Company profile video production starts from AED 12,000 for a single-day shoot producing a 3 to 5 minute film with 90-second social cut. More comprehensive programmes including multi-location filming, testimonial integration, and Arabic-language version are quoted from AED 22,000. Exact pricing depends on filming days required, crew size, animation requirements, and post-production scope." },
      ],
      relatedLocations: [
        { label: "Dubai Corporate Production", href: "/locations/dubai" },
        { label: "Abu Dhabi Government Tenders", href: "/locations/abu-dhabi" },
        { label: "Sharjah Corporate Content", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Corporate Production UAE", href: "/industries/corporate" },
      ],
    },


    "investor-pitch": {
      parentSlug: "corporate",
      parentName: "Corporate",
      name: "Investor Pitch Video",
      tagline: "Video Content That Closes Rounds",
      heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80",
      metaTitle: "Investor Pitch Video Dubai UAE | Backyard Studio",
      metaDescription: "Investor pitch video and fundraising content for Dubai startups and businesses. Founder story films, product demos, and Series A content.",
      keywords: ["investor pitch video Dubai","fundraising video UAE","startup pitch video Dubai","Series A video production UAE","founder story video Dubai"],
      intro: "An investor pitch video does one job: build confidence in the founding team and the opportunity in the time between a cold introduction and a first meeting. In the UAE's growing venture and private equity landscape, founders who invest in a professional pitch video get more meetings, better-prepared investors, and rounds that close faster.\n\nWe understand the investor content context. A pitch video is not a brand film or a social Reel — it needs to answer the four questions an investor has in the first 90 seconds: What is the problem? What is the solution? Why this team? Why now? Our pitch video format is built around those questions and the specific expectations of GCC, European, and US investors looking at UAE opportunities.",
      challenge: "Most startup pitch videos fail because they are produced as marketing content rather than investment content. A 3-minute brand film with cinematic B-roll and music is not what an investor needs — they need a concise, credible, human presentation of the opportunity. Equally, a founder recording on a laptop camera with poor audio is immediately discredited in a market where visual presentation signals professionalism.",
      solution: "Our investor pitch video format runs 90 seconds to 3 minutes and follows a proven structure: a problem statement that earns attention in the first 10 seconds, a solution demonstration, a market opportunity summary, key traction data presented visually, a team introduction with brief individual bios, and a clear ask. We film founders on a professional studio or branded office set and deliver English and Arabic versions as standard.",
      services: [
        { label: "Founder Story Films", href: "/services/corporate-films", desc: "3 to 5-minute founder story documentary — background, vision, and personal investment in the problem being solved." },
        { label: "Investor Pitch Video", href: "/services/corporate-films", desc: "90-second to 3-minute structured pitch video following the proven investor narrative format." },
        { label: "Product Demo Video", href: "/services/corporate-films", desc: "Clear, concise product demonstration for software, app, or physical product — showing what it does and why it matters." },
        { label: "Traction Slide Animation", href: "/services/corporate-films", desc: "Animated data visualisation of key traction metrics — ARR, MoM growth, user numbers — for integration into pitch materials." },
        { label: "Team Portrait Package", href: "/services/photo-shoots", desc: "Professional team headshots and group photography for pitch decks, investor data rooms, and press use." },
        { label: "Arabic Investor Version", href: "/services/corporate-films", desc: "Full Arabic-language version of all investor content for GCC sovereign wealth, family office, and institutional investor distribution." },
      ],
      results: [
        { stat: "AED 36M", label: "Series A round closed by a Dubai fintech client after pitch video investment" },
        { stat: "3 investors", label: "cited the video as a factor in confidence to commit in one round" },
        { stat: "2 weeks", label: "typical turnaround from brief to final investor video delivery" },
      ],
      caseStudy: {
        title: "Series A Fundraising Content Suite",
        client: "Dubai FinTech Startup",
        result: "Series A round closed at AED 36M; 3 investors cited the video in their decision",
        body: "A Dubai-based fintech startup needed an investor content suite ahead of their Series A round. The founding team was credible and the product was strong, but they were presenting at investor meetings with a slide deck and no video. We produced a 90-second company overview film, a 5-minute founder story documentary, a product demo video for their payments platform, and a team culture photo series. Three investors in the final round explicitly cited the video content as a factor in their confidence to close — and the round closed at AED 36M.",
      },
      faqs: [
        { q: "What length should an investor pitch video be?", a: "Our recommendation is 90 seconds to 3 minutes for a primary pitch video. A 90-second version performs best for cold outreach and email introduction. A 3-minute version works for warm introductions and data room inclusion." },
        { q: "Do you write the script or do we?", a: "We offer both options. Our standard package includes a scriptwriting session where we interview the founding team and build the narrative from your own words. If you have an existing script, we can produce from that directly." },
        { q: "Can you produce a product demo video for software or apps?", a: "Yes. Product demo videos for software and mobile apps require a screen recording session coordinated with your product team, plus live-action footage of the product in use." },
        { q: "Do you provide Arabic-language versions for GCC investors?", a: "Yes. An Arabic-language version with native Arabic voice-over and right-to-left caption formatting is included in our premium investor package. All Arabic content is reviewed by a native GCC Arabic speaker before delivery." },
        { q: "How should we prepare for the shoot?", a: "We send a pre-production brief covering background selection, wardrobe guidance for all team members who appear on camera, and talking points for the interview session." },
        { q: "Can you produce content for an international investor roadshow?", a: "Yes. For roadshow content, we typically produce a main pitch video, a short teaser cut for event screens, and a printed photography package for press materials." },
      ],
      relatedLocations: [
        { label: "Startup Content Dubai", href: "/locations/dubai" },
        { label: "Investor Video Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Corporate Film Dubai", href: "/locations/dubai" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Guide Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
      ],
    },

    "annual-report": {
      parentSlug: "corporate",
      parentName: "Corporate",
      name: "Annual Report Photography & Video",
      tagline: "Report Content That Stakeholders Actually Read",
      heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
      metaTitle: "Annual Report Photography Dubai UAE | Backyard Studio",
      metaDescription: "Annual report photography and video for corporate clients in Dubai and UAE. Executive portraits, operations photography, ESG content, and report launch films.",
      keywords: ["annual report photography Dubai","corporate annual report video UAE","executive photography Dubai","ESG content production UAE","corporate report content Dubai"],
      intro: "An annual report is the most-consumed piece of content a public company or major private entity produces each year. Investors, regulators, employees, and partners all read it. The photography and video that accompany the report communicate as much about the organisation as the numbers themselves. Backyard Studio produces annual report photography and video content for listed companies, government entities, family offices, and large private companies across the UAE.\n\nWe understand the governance and brand standards that apply to annual report content in the UAE. Our annual report photography follows the IFRS and DFM reporting visual standards where relevant.",
      challenge: "Annual report photography is one of the most technically demanding forms of corporate photography. Executive portraits need to read as authoritative across both print and digital. Operations photography needs to accurately represent the business while also being visually compelling. ESG content needs to be genuine rather than performative — a requirement that has become increasingly scrutinised by institutional investors and sustainability rating agencies.",
      solution: "We treat annual report shoots as flagship productions. Executive portrait sessions are conducted in dedicated time blocks with professional lighting rigs, a personal grooming artist, and sufficient time per subject. Operations photography is planned around your actual business activities rather than staged set pieces. ESG content is documented authentically — real community programmes, genuine environmental initiatives, and employee stories that hold up to scrutiny.",
      services: [
        { label: "Executive Portrait Sessions", href: "/services/photo-shoots", desc: "Board and senior leadership portrait photography in formal, semi-formal, and environmental styles." },
        { label: "Operations Photography", href: "/services/photo-shoots", desc: "On-site operations photography documenting actual business activities for report use and investor communications." },
        { label: "ESG Content Production", href: "/services/corporate-films", desc: "Photography and video for sustainability, community, and governance report sections — authentic and audit-ready." },
        { label: "Annual Report Launch Film", href: "/services/corporate-films", desc: "60-second to 3-minute launch film summarising the year's highlights for investor relations, LinkedIn, and the AGM." },
        { label: "AGM Photography", href: "/services/event-videography", desc: "Annual General Meeting photography and live event documentation for shareholder communications." },
        { label: "Investor Relations Content", href: "/services/corporate-films", desc: "Quarterly earnings video, analyst briefing photography, and roadshow content for listed companies." },
      ],
      results: [
        { stat: "100%", label: "of annual report photography clients re-book for the following year" },
        { stat: "2 days", label: "typical executive portrait session covering full C-suite and board" },
        { stat: "DFM ready", label: "all content delivered to Dubai Financial Market disclosure standards" },
      ],
      caseStudy: {
        title: "Listed Company Annual Report Content Suite",
        client: "DFM-Listed Real Estate Developer",
        result: "Annual report won the DFM Annual Report Award for Visual Quality for two consecutive years",
        body: "A DFM-listed real estate developer needed to elevate their annual report visual content to match the quality of international listed peers. Their previous report had used inconsistent photography pulled from marketing materials and stock images. We produced a three-day content shoot covering full C-suite and board portrait sessions, operations photography across three active development sites, community programme ESG documentation, and a 90-second annual report launch film for the investor relations website and AGM presentation. The report won the DFM Annual Report Award for Visual Quality in both the year of our first production and the following year.",
      },
      faqs: [
        { q: "How do you manage executive portrait sessions for large leadership teams?", a: "We schedule executive portrait sessions in 15 to 20-minute blocks per subject, organised around executive diary availability. We send a pre-session guide to each executive covering wardrobe, grooming, and what to expect." },
        { q: "Can you work within our existing brand identity and design system?", a: "Yes. We request your brand guidelines and the report design layout before the shoot so all photography is composed for the specific crops and aspect ratios required by your designer." },
        { q: "Do you understand UAE corporate governance photography requirements?", a: "Yes. We are familiar with the DFM and ADX annual report disclosure standards and the ADNOC and government entity visual content requirements." },
        { q: "Can you document real ESG activities rather than staged content?", a: "Yes, and we actively recommend this approach. We plan around your actual community programme calendar, sustainability site visits, and employee engagement events to document genuine activity." },
        { q: "What is the turnaround time for annual report photography?", a: "Edited photography is typically delivered within 7 to 10 working days of the final shoot day. For reports with hard print deadlines, we can prioritise specific sections to support your design and print production schedule." },
        { q: "Do you produce video content for AGMs?", a: "Yes. AGM content typically includes a summary film played before the meeting opens, photography coverage of the meeting itself, and a post-AGM highlights package for shareholder communications." },
      ],
      relatedLocations: [
        { label: "Corporate Photography Dubai", href: "/locations/dubai" },
        { label: "Executive Portraits Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Corporate Content Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Guide Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
        { title: "Hospitality Production UAE", href: "/industries/hospitality" },
      ],
    },

    "cleaning-company-content": {
      parentSlug: "corporate",
      parentName: "Corporate",
      name: "Cleaning Company Video & Social Content",
      tagline: "Show the Process, the Standard and the Result",
      heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1920&q=80",
      metaTitle: "Cleaning Company Video Production Dubai | Reels",
      metaDescription: "Video, photography and Instagram Reels for Dubai cleaning, maintenance and holiday-home service companies, with proof-led before-and-after content.",
      keywords: [
        "cleaning company video production Dubai",
        "cleaning services social media content Dubai",
        "cleaning company Instagram Reels UAE",
        "home maintenance videography Dubai",
        "before and after cleaning video Dubai",
        "holiday home cleaning content UAE",
      ],
      intro: "People rarely buy a cleaning or maintenance service because of a cinematic brand statement alone. They want visible proof: how the team arrives, protects the property, handles equipment, works through the checklist and leaves the space. That makes process-led video, before-and-after photography and short vertical edits the most useful content for cleaning companies in Dubai.\n\nBackyard Studio produces on-location content for cleaning, home-maintenance and short-stay support companies. The capture plan is designed around real work rather than staged wiping shots. We document the condition at arrival, the steps that demonstrate professional care, close details that phone footage misses, team presentation and the finished handover. One organised shoot can supply a website hero film, service-page clips, Google Business images and a library of Instagram Reels.\n\nFor holiday-home cleaning, timing and guest privacy shape the production. Filming must fit between checkout and the next arrival, avoid identifiable guest information and show the standards that matter to operators: linen, bathrooms, kitchens, touchpoints, consumables and final inspection. For residential maintenance, the story changes by service. AC cleaning needs safe equipment detail and a clear explanation; painting or renovation benefits from progress stages; emergency repairs need calm, credible team content rather than exaggerated drama.\n\nThe goal is a reusable evidence library. Prospective customers should be able to understand the service standard before they make contact, while the company receives enough correctly framed material for its website, paid campaigns and recurring social posts.",
      challenge: "Cleaning and maintenance work often looks ordinary when it is filmed without a plan. Wide phone clips hide the difference between a quick surface clean and a professional process, while exaggerated before-and-after edits can damage trust. Active homes also contain privacy risks: family photographs, documents, building numbers, access codes and personal belongings should never appear by accident.",
      solution: "We build the shot list from the company checklist and the channels where the content will run. Establishing shots explain the property type, macro details show technique and equipment, and matched before-and-after angles make the result understandable without visual tricks. We agree privacy exclusions before filming, obtain staff consent and capture horizontal and vertical formats during the same visit.",
      services: [
        { label: "Service Demonstration Films", href: "/services/corporate-videography", desc: "Clear website videos showing the team, equipment, process and final quality check." },
        { label: "Before-and-After Reels", href: "/services/reels", desc: "Matched vertical sequences for Instagram, TikTok and paid social without misleading edits." },
        { label: "Team & Vehicle Photography", href: "/services/photo-shoots", desc: "Professional staff, uniform, equipment and fleet images for service pages and Google Business." },
        { label: "Monthly Social Content", href: "/services/social-media-content", desc: "A repeatable filming schedule across services, properties and seasonal maintenance topics." },
        { label: "Customer Testimonial Video", href: "/services/testimonial-videos", desc: "Consent-led client stories filmed at a completed property or controlled interview location." },
        { label: "Website Content Library", href: "/services/corporate-brand-films", desc: "Horizontal hero footage, service-page clips, stills and thumbnails delivered as one organised library." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "Filmed where the service happens",
        body: "Backyard Studio has completed video and behind-the-scenes coverage for FixBNB Cleaning Services, with the work published on the client's Instagram account. That production experience informs the privacy checks, sequence planning and practical shot list on this page.\n\nNo sales uplift, follower growth or customer outcome is claimed unless the client supplies and approves the underlying data.",
        points: [
          "On-location service footage and staff-at-work sequences",
          "Vertical social edits plus behind-the-scenes material",
          "Process details that explain the service instead of only showing a final room",
          "Website and social crops captured during the same production window",
        ],
        publicReferences: [
          { name: "FixBNB Cleaning Services", href: "https://www.instagram.com/fixbnbcleaningservices.ae/", label: "Instagram" },
        ],
      },
      faqs: [
        { q: "Can you film a real cleaning job rather than staging one?", a: "Yes, provided the property owner or operator approves filming and privacy exclusions are agreed in advance. We plan the sequence around the real service checklist so the team can work normally while the camera captures the steps customers need to see." },
        { q: "Can one shoot create content for our website and Instagram?", a: "Yes. We capture horizontal and vertical compositions during the same production. A typical delivery can include a website hero edit, shorter service clips, multiple Reels, staff photographs and still frames for Google Business." },
        { q: "How do you protect customer privacy inside homes?", a: "Before recording, we identify documents, photographs, door numbers, access screens, keys and personal belongings that must stay outside the frame. We can also blur an approved detail in post-production, but prevention on set is the preferred approach." },
        { q: "Can you make before-and-after cleaning videos?", a: "Yes. We lock camera positions and lens choices so the comparison is fair. We do not use lighting or framing changes to exaggerate the result, and we can add captions explaining the service completed." },
        { q: "Do you produce content for AC, handyman and renovation services too?", a: "Yes. The production plan changes by trade, safety requirement and location. We can cover AC servicing, plumbing, electrical work, painting, minor renovation and short-stay property turnaround when the worksite is safe for filming." },
        { q: "Can you film recurring monthly content?", a: "Yes. A monthly or quarterly schedule works well for service businesses because it builds separate proof for each service instead of repeating the same generic company introduction." },
      ],
      relatedLocations: [
        { label: "Cleaning Company Content Dubai", href: "/locations/dubai" },
        { label: "Service Business Video Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Maintenance Content Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Social Media Content Production", href: "/services/social-media-content" },
        { title: "Holiday Home Photography & Reels", href: "/industries/hospitality/holiday-home-content" },
        { title: "Corporate Video Production Guide Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
      ],
    },

    "manufacturing-video": {
      parentSlug: "corporate",
      parentName: "Corporate",
      name: "Manufacturing & Technical Product Video",
      tagline: "Make a Complex Product Easy to Understand",
      heroImage: "/images/industries/elevaya-lift-video-production.webp",
      heroImageAlt: "Contemporary passenger lift used in Elevaya content production",
      heroPosition: "center 54%",
      metaTitle: "Manufacturing Video Production Dubai & UAE",
      metaDescription: "Manufacturing, installation and technical-product video in Dubai and the UAE for factories, suppliers and premium home-system brands.",
      keywords: [
        "manufacturing video production Dubai",
        "factory videography UAE",
        "technical product video Dubai",
        "installation video production UAE",
        "home lift video production Dubai",
        "industrial photography UAE",
        "manufacturer social media content Dubai",
      ],
      intro: "A technical product is difficult to sell when buyers cannot see how it is made, installed or used. Specifications matter, but the buying decision often depends on trust in the manufacturer, the finish quality, the installation team and the final result inside a real project. Manufacturing and technical-product content must connect those stages without turning the film into a catalogue of machinery.\n\nBackyard Studio produces photography and video for UAE manufacturers, suppliers and installation-led brands. Our recent experience includes ongoing work for a luxury home-lift manufacturer: product and installation videography, social content and material designed to support the company website and portfolio. That work requires a different production approach from a studio product shoot. The camera must respect an active worksite, show scale accurately, protect customer privacy and translate engineering detail into clear visual proof for a homeowner, architect or consultant.\n\nA useful content system normally has several layers. The brand film explains the company and quality promise. A manufacturing or workshop film shows capability. Installation stories document the journey from delivery to handover. Product detail films explain finishes, controls, safety features and space planning. Short vertical edits then turn those same production days into recurring LinkedIn, Instagram and sales-team content.\n\nWe plan those layers together so footage is not captured once and forgotten. Every shoot is mapped to specific website sections, sales conversations and social formats, with a clear distinction between facts that can be demonstrated on camera and technical claims that need client engineering approval.",
      challenge: "Industrial spaces and installation sites are visually busy, safety-sensitive and difficult to explain to a non-technical audience. Generic factory montages can look impressive without answering a buyer's real questions. For premium home systems such as villa lifts, the content also needs to balance engineering credibility with architecture, finish quality and the lived experience of the completed space.",
      solution: "We begin with the buyer journey and an approved technical fact sheet. Wide frames establish the facility or property; controlled detail shots show materials and workmanship; interviews explain the decisions; and installation sequences are planned around safe access. We produce separate edits for homeowners, architects, developers, distributors and recruitment when those audiences need different proof.",
      services: [
        { label: "Manufacturer Brand Film", href: "/services/corporate-brand-films", desc: "Company story, capability, people and product positioning in one sales-ready film." },
        { label: "Factory & Workshop Film", href: "/services/corporate-videography", desc: "Process-led coverage of machinery, quality control, skilled work and production capacity." },
        { label: "Installation Case Story", href: "/services/real-estate", desc: "Site survey, delivery, installation details and completed result documented for portfolio use." },
        { label: "Technical Product Demonstration", href: "/services/product-shoots", desc: "Controls, materials, finishes and user experience explained through accurate close detail." },
        { label: "Architecture & Interior Photography", href: "/services/photo-shoots", desc: "Completed products photographed in context for websites, brochures and consultant presentations." },
        { label: "LinkedIn & Reels Content", href: "/services/social-media-content", desc: "Short edits from workshops, installations and handovers for an ongoing content programme." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "Luxury home-lift work in the UAE",
        body: "Backyard Studio has produced ongoing content for Elevaya Lifts and Demi Elevator, covering products, installation environments and brand portfolios across social, web and video uses. The work has taught us where a production team must coordinate with installers, which finishes need controlled reflections and how to show a lift inside a villa without exposing private household details.\n\nTechnical specifications, compliance statements and performance claims remain subject to each manufacturer's written approval before publication.",
        points: [
          "Home-lift product and installation videography",
          "Luxury finish, control and cabin detail photography",
          "Website, portfolio and short-form social deliverables",
          "On-site coordination around active installation work",
        ],
        publicReferences: [
          { name: "Elevaya Lifts", href: "https://elevaya.ae/", label: "Website" },
          { name: "Demi Elevator", href: "https://demielevator.com/", label: "Website" },
        ],
        evidenceImage: {
          src: "/images/industries/elevaya-lift-cabin-portfolio.webp",
          alt: "Warm-toned finished lift cabin from the Elevaya content portfolio",
          caption: "Elevaya lift-cabin visual from the ongoing client content programme.",
          position: "center 45%",
        },
      },
      faqs: [
        { q: "Can you film inside an active factory or workshop?", a: "Yes, after a site walk-through or safety briefing. We agree restricted zones, PPE, machinery timing, employee consent and any confidential processes before the production day." },
        { q: "Do you produce installation videos for home lifts and building systems?", a: "Yes. We can document survey, delivery, installation stages, finishing and handover where site access allows. The edit can be a project story for buyers or a more detailed internal training asset, depending on the brief." },
        { q: "Can the same shoot support architects and homeowners?", a: "Yes, but the edits should not be identical. Architects usually need dimensions, integration and finish information; homeowners need design, usability, trust and a clear view of the completed result. We plan both audiences before filming." },
        { q: "How do you verify technical claims in the video?", a: "The client supplies an approved technical fact sheet and reviews all captions, diagrams and voiceover statements. We do not invent capacity, certification, safety or performance claims from visuals alone." },
        { q: "Can you create a recurring project portfolio?", a: "Yes. A repeatable capture checklist keeps every installation consistent while allowing the property and product choices to remain distinctive. The resulting library can power case studies, social posts and sales presentations." },
        { q: "Do you film sensitive customer locations?", a: "Yes, with written site permission and a privacy plan. We can exclude faces, family photographs, addresses, access details and other identifying features from the frame." },
      ],
      relatedLocations: [
        { label: "Manufacturing Video Dubai", href: "/locations/dubai" },
        { label: "Industrial Production Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Factory Content Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Corporate Video Production Guide Dubai 2026", href: "/blog/corporate-video-production-dubai-2026" },
        { title: "Video Production Brief Template", href: "/guides/video-production-brief-template" },
        { title: "Watch our films", href: "/portfolio" },
      ],
    },
  },

  /* ── HOSPITALITY ── */
  "hospitality": {

    "hotels": {
      parentSlug: "hospitality",
      parentName: "Hospitality",
      name: "Hotel Photography & Video Production",
      tagline: "Hotel Content That Fills Rooms and Wins Awards",
      heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
      metaTitle: "Hotel Video Production Dubai UAE | Backyard Studio",
      metaDescription: "Hotel photography and video production in Dubai UAE. Property films, room photography, drone aerials and social content for hotels. Free quote in 2 hours.",
      keywords: ["hotel video production Dubai","hotel photography UAE","resort video Dubai","hotel drone photography UAE","hotel marketing content Dubai","hospitality photography UAE","hotel opening film Dubai","hotel social media content UAE"],
      intro: "Hotels in Dubai and the UAE operate in one of the most visually sophisticated hospitality markets in the world. Guests arrive with their social media expectations set by the properties' own Instagram accounts, and the competition for online booking decisions is decided in the 3 to 5 seconds a traveller spends looking at a hotel's primary visual assets before deciding whether to click through. Backyard Studio Official produces hotel content that performs in this environment — photography that converts browsers into bookings, video that communicates the property's experience rather than just its facilities, and social media content that keeps the hotel visible between guest stays.\n\nOur hotel content production experience spans the full spectrum of UAE's accommodation market: luxury five-star properties with international brand standards and global distribution systems, four-star business hotels with corporate client bases, boutique lifestyle properties appealing to social media-aware leisure travellers, and serviced apartment developments with medium to long-stay residents as their primary market. Each category has different content requirements, different target audiences, and different distribution channels — and we produce specifically for each rather than applying a generic hospitality template.\n\nFor hotel openings, content production is one of the most time-compressed and commercially critical exercises in hospitality marketing. The opening period — from pre-opening marketing through the first 90 days of operation — sets the property's positioning in the market for years. Pre-opening content (construction progress documentation, design reveal content, pre-opening event coverage) builds anticipation. Opening-day content drives initial bookings. Post-opening content consolidates the property's position in its competitive set.\n\nFor established hotels, ongoing content is the operational reality of hospitality marketing. Room rates and availability change weekly, seasonal packages need photography, restaurant menus change quarterly, and the social content calendar needs to be fed continuously. Backyard Studio Official runs content retainer programmes for established UAE hotels — structured monthly productions that keep the hotel's content library current without requiring a separate brief and production cycle for every piece of content.",
      challenge: "Hotel photography is technically demanding at the highest quality level. Room interiors require complex lighting setups that balance natural and artificial light, manage reflections from screens and windows, and create a sense of scale in rooms that are often smaller than they look in professional photography. Exterior and aerial photography must manage UAE's intense sunlight and haze while capturing the property's architecture and environment at their best.",
      solution: "We schedule hotel shoots around light conditions rather than convenience — early morning for exterior and pool photography when the light is at its most flattering and the property is at its quietest, controlled artificial lighting for interior work, and permitted drone operations for aerial photography that shows the property's full setting. Post-processing for hotel content is handled by specialists in architectural and hospitality photography rather than generalist editors.",
      services: [
        { label: "Room & Suite Photography", href: "/services/photo-shoots", desc: "Professional room photography for OTAs, brand website, and marketing materials — all room categories." },
        { label: "Hotel Brand Film", href: "/services/corporate-brand-films", desc: "3 to 5 minute property film for website hero, brand channels, and trade presentations." },
        { label: "Restaurant & F&B Photography", href: "/services/photo-shoots", desc: "Menu photography, restaurant interior photography, and food social media content." },
        { label: "Social Media Content Programme", href: "/services/reels", desc: "Monthly social content for hotel Instagram and TikTok — property features, offers, and seasonal content." },
        { label: "Hotel Opening Coverage", href: "/services/event-videography", desc: "Opening event coverage, pre-opening marketing content, and opening night same-day highlights." },
      ],
      results: [
        { stat: "5-Star", label: "Experience with luxury brand photography standards" },
        { stat: "Aerial", label: "Drone coverage for property photography" },
        { stat: "OTA-Ready", label: "Photography delivered in Booking.com and Expedia specs" },
        { stat: "All UAE", label: "Hotel content production across all 7 emirates" },
      ],
      caseStudy: {
        title: "4-Star Business Hotel — Full Property Photography Update",
        client: "Dubai Business Hotel, Sheikh Zayed Road",
        result: "Booking.com score increased 0.4 points; direct booking rate up 22% post-content update",
        body: "A Sheikh Zayed Road business hotel had been using the same photography for 6 years. The images showed a dated design that had since been refurbished, and the online guest reviews were noting a disconnect between the property's actual quality and its visual presentation. The hotel's revenue management team identified photography as the primary lever for improving online conversion.\n\nWe produced a full property photography update across 3 shoot days: all room and suite categories, public areas including lobby, gym, pool, and business centre, restaurant photography for the in-house F&B outlet, and drone aerials showing the hotel's location on Sheikh Zayed Road and its relation to the surrounding business district.\n\nBooking.com review score increased 0.4 points in the first 90 days following the photography update — with guests commenting that the property 'looked exactly as shown online'. Direct booking rate through the hotel's own website increased 22% compared to the same period the previous year.",
      },
      faqs: [
        { q: "How many days does a full hotel photography project take?", a: "A full property photography project for a medium-sized hotel (100 to 200 rooms, 3 to 5 F&B outlets, standard public areas) typically takes 2 to 3 shoot days. Larger luxury properties with extensive room categories, multiple restaurant concepts, and significant outdoor spaces may require 4 to 5 days. We plan the shoot schedule around the hotel's occupancy to minimise disruption to occupied rooms." },
        { q: "Can you produce content for OTA (Booking.com, Expedia, Airbnb) requirements?", a: "Yes. We produce hotel photography and video to the specific technical requirements of all major OTAs — Booking.com, Expedia, Hotels.com, Marriott.com, and Airbnb — including file format, minimum resolution, image ratio, and the content guidelines that each platform applies to property photography. Files are delivered ready for direct upload to each platform." },
        { q: "Do you cover hotel openings and soft opening events?", a: "Yes. Hotel opening events are one of our most involved production commissions — covering pre-opening teaser content, opening night event photography and video, same-day social highlights, and the post-opening marketing content sprint that supports the property's first 90 days of trading. We have covered hotel openings across all UAE emirates and understand the operational complexity of producing content in a hotel that is simultaneously opening its doors for the first time." },
        { q: "Can you produce Arabic-language hotel content for regional marketing?", a: "Yes. Arabic-language hotel content — including Arabic narration for brand films, Arabic subtitles for social video, and culturally appropriate visual content for GCC market distribution — is available as part of our standard bilingual service. Gulf Arabic-speaking travellers represent a significant market for UAE hotel bookings, and we produce content that speaks directly to that audience." },
      ],
      relatedLocations: [
        { label: "Dubai Hotel Photography", href: "/locations/dubai" },
        { label: "Abu Dhabi Resort Content", href: "/locations/abu-dhabi" },
        { label: "RAK Hotel Production", href: "/locations/ras-al-khaimah" },
      ],
      relatedPosts: [
        { title: "Hotel Photography Dubai 2026", href: "/blog/hotel-photography-dubai-2026" },
      ],
    },

    "resorts": {
      parentSlug: "hospitality",
      parentName: "Hospitality",
      name: "Resort Photography & Video Production",
      tagline: "Resort Content That Turns Browsers Into Bookers",
      heroImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80",
      metaTitle: "Resort Video Production Dubai UAE | Backyard Studio",
      metaDescription: "Resort photography, video, and drone production in Dubai and across the UAE. Room tours, pool lifestyle, F&B, spa, and campaign content. All resorts served.",
      keywords: ["resort video production Dubai","resort photography UAE","luxury resort content Dubai","resort drone video UAE","resort marketing content"],
      intro: "A resort competes on emotion. Guests do not book a room; they book a feeling. The right visual content communicates that feeling in the first three seconds of a scroll. Backyard Studio produces resort photography, video, and drone content for properties across the UAE.\n\nWe cover every content need a resort has: hero room photography that outperforms OTA averages, drone footage showing your pool deck and beach access from the angle that converts, F&B content for all dining venues, spa photography and short-form video for Instagram and Google listings, and seasonal campaign films timed to peak booking windows.",
      challenge: "Most resort content shoots are treated as a single event. A crew arrives for two days, shoots everything they can reach, and delivers assets that date quickly and lack the depth needed for year-round marketing across OTA platforms, social channels, Google Business, and direct booking campaigns. The result is a content library that runs dry within six months.",
      solution: "We build resort content systems, not one-off shoots. Our standard resort package includes a phased shoot calendar: a flagship campaign shoot in the best seasonal light, followed by quarterly content top-ups that keep your library fresh. Assets are delivered by channel: horizontal hero cuts for OTA, vertical Reels for Instagram and TikTok, square crops for Google Business, and still galleries optimised for your booking engine.",
      services: [
        { label: "Room & Suite Photography", href: "/services/photo-shoots", desc: "Hero room stills and walk-through video for OTA listings, your website gallery, and print collateral." },
        { label: "F&B Venue Content", href: "/services/food", desc: "Restaurant, bar, and pool bar photography and video — morning through evening light." },
        { label: "Spa & Wellness Video", href: "/services/corporate-films", desc: "Spa treatment photography and short-form video for Instagram, booking pages, and gift voucher campaigns." },
        { label: "Campaign & Brand Films", href: "/services/corporate-films", desc: "Seasonal campaign films from 60 seconds to 3 minutes — produced to brief and delivered cut-down for every channel." },
        { label: "Social Media Content", href: "/services/social-media-content", desc: "Monthly content packages keeping your resort feed active across Instagram, TikTok, and YouTube Shorts." },
      ],
      results: [
        { stat: "2.4x", label: "OTA click-through improvement after content refresh" },
        { stat: "38%", label: "direct booking uplift after drone tour added to website" },
        { stat: "14 days", label: "average turnaround from shoot to delivered asset library" },
      ],
      caseStudy: {
        title: "Full Resort Visual Identity Refresh",
        client: "5-Star Beach Resort, Ras Al Khaimah",
        result: "OTA ranking improved from page 3 to page 1 for 'beach resorts RAK'; direct bookings up 38% in 90 days",
        body: "A Ras Al Khaimah beachfront resort had not refreshed its visual content in four years. OTA listings showed dated photography that no longer matched the refurbished rooms, and their Instagram feed had been inactive for three months. We delivered a two-day shoot covering all 120 room categories, pool deck and beach lifestyle, all three F&B venues, and a drone session. A 90-second campaign film was produced for YouTube and the booking homepage. Within 90 days, OTA rankings improved from page three to page one for 'beach resorts RAK' and direct bookings increased 38%.",
      },
      faqs: [
        { q: "How long does a full resort content shoot take?", a: "Most resort shoots run two to three days depending on the number of room categories and F&B venues. We schedule across multiple light conditions — early morning for exteriors and pool, afternoon for interiors, and evening for F&B ambience." },
        { q: "Do you handle drone permits for resort aerials?", a: "Yes. All all drone operation is fully permitted and we manage the no-objection certificate process for resort locations. Coastal properties sometimes require additional coastal authority clearance, which we also coordinate." },
        { q: "Can you provide assets formatted for OTA platforms?", a: "We deliver all room photography in the aspect ratios and resolutions required by Booking.com, Expedia, and Airbnb Luxe as standard. We can also supply metadata-tagged image packages for direct upload into your channel manager." },
        { q: "Do you work with resorts outside Dubai?", a: "We cover all UAE emirates regularly, including Ras Al Khaimah, Fujairah, Umm Al Quwain, and Abu Dhabi. Travel and accommodation for shoots outside Dubai are factored into the project quote." },
        { q: "What is included in your quarterly content top-up packages?", a: "Quarterly packages typically include a half-day shoot refreshing seasonal content for F&B menus, any refurbished rooms, and updated pool or beach lifestyle imagery. Deliverables are agreed at the start of each quarter based on your upcoming campaigns." },
        { q: "Can you match content to our global brand guidelines?", a: "Yes. We work with resort group brand guidelines regularly, including colour grading, talent wardrobe direction, and prop standards. Please share your brand deck before the shoot." },
      ],
      relatedLocations: [
        { label: "Resort Content Dubai", href: "/locations/dubai" },
        { label: "Resort Photography RAK", href: "/locations/ras-al-khaimah" },
        { label: "Resort Video Fujairah", href: "/locations/fujairah" },
      ],
      relatedPosts: [
        { title: "Hotel Photography Guide UAE 2026", href: "/blog/hotel-photography-dubai-2026" },
        { title: "Dubai Drone Filming Checklist", href: "/guides/drone-filming-checklist-dubai" },
      ],
    },

    "holiday-home-content": {
      parentSlug: "hospitality",
      parentName: "Hospitality",
      name: "Holiday Home Photography, Video & Reels",
      tagline: "Content for Listings, Direct Bookings and Social Discovery",
      heroImage: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80",
      metaTitle: "Airbnb & Holiday Home Photography Dubai | From AED 800",
      metaDescription: "Airbnb and holiday home photography in Dubai from AED 800 per property. Listing photos, walkthrough video and Reels for owners and operators.",
      keywords: [
        "holiday home photography Dubai",
        "Airbnb photography Dubai",
        "holiday home video production Dubai",
        "vacation rental videography UAE",
        "holiday home Instagram Reels Dubai",
        "short term rental photography Dubai",
        "Airbnb video tour Dubai",
      ],
      intro: "A holiday home has to perform in more than one place. Listing photographs must make the layout, light and amenities easy to understand on a booking platform. A direct-booking website needs a stronger sense of place and trust. Instagram Reels must earn attention in the first seconds without making the property look different from what the guest will actually receive. Backyard Studio plans those outputs as one connected production rather than three unrelated shoots.\n\nOur team has completed holiday-home property shoots, Instagram Reels and promotional DVC-style video for Dubai operators. The work covers furnished apartments, guest-ready details and social-first sequences designed around real stays. That experience changes the shot list. We look for the points guests compare before booking: natural light, view, sleeping layout, bathrooms, kitchen equipment, workspace, building amenities, parking or arrival context and the small hospitality touches that communicate professional management.\n\nThe capture order matters. Wide listing images are produced first while the property is untouched. Detail and lifestyle frames follow. Walkthrough movement is planned so rooms connect logically instead of using speed ramps that hide the layout. Vertical sequences are composed separately rather than cropped as an afterthought. If talent is used, the actions support the stay experience—arriving, working, cooking, relaxing or using amenities—without turning the property into a generic lifestyle advert.\n\nThe result is an organised asset library for Airbnb or other booking platforms, the operator's website, Google Business, owner acquisition, Instagram and paid campaigns. We do not promise occupancy or ranking from photography alone. The content gives the property its strongest accurate presentation; pricing, reviews, availability, location and operations still affect booking performance.",
      challenge: "Holiday-home content often fails in one of two ways. Listing photography is technically wide but cold and confusing, or social video is attractive but hides the actual space. Operators then maintain separate libraries with mismatched colours, outdated furnishings and no reliable version for direct booking. Tight turnaround windows between guests and privacy inside managed homes make an unplanned shoot even harder.",
      solution: "We prepare a room-by-room checklist with the operator, confirm the live furnishing and amenities, and plan listing, website and vertical outputs together. Matched colour, accurate perspective and a logical room sequence keep the property truthful. We also check mirrors, screens, documents, keys, access codes and personal items before recording, then deliver files by property and channel so teams can publish without rebuilding the library.",
      services: [
        { label: "Listing Photography", href: "/services/real-estate", desc: "Accurate room, view, amenity and detail photography for booking platforms and operator websites." },
        { label: "Walkthrough Video Tours", href: "/services/real-estate", desc: "Logical property tours showing room connections, scale and guest-ready features." },
        { label: "Instagram Reels", href: "/services/reels", desc: "Vertical property and stay-experience edits built for social discovery and paid placement." },
        { label: "Holiday Home DVC", href: "/services/dvcs", desc: "Campaign-led promotional films for an operator, portfolio launch or seasonal booking push." },
        { label: "Owner Acquisition Content", href: "/services/corporate-videography", desc: "Team, process and management-service films aimed at property owners rather than guests." },
        { label: "Recurring Portfolio Updates", href: "/services/social-media-content", desc: "Consistent capture for new listings, refreshed interiors and monthly social publishing." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "Real holiday-home productions in Dubai",
        body: "Backyard Studio has completed holiday-home shoots, Instagram Reels and promotional video for Amora Holiday Homes and Grow More Holiday Homes. The finished work has been used on client-owned Instagram channels. This page draws on that practical experience: short access windows, mirror control, accurate room flow, vertical delivery and the need to supply both guest-facing and owner-facing material.\n\nNo occupancy, booking or revenue outcome is attributed without approved client data.",
        points: [
          "Furnished apartment and amenity photography",
          "Vertical Instagram Reels designed during capture, not cropped later",
          "Promotional DVC-style edits for operator marketing",
          "Behind-the-scenes material and multi-format delivery",
        ],
        publicReferences: [
          { name: "Amora Holiday Homes", href: "https://www.instagram.com/amoraholidayhomes/", label: "Instagram" },
          { name: "Grow More Holiday Homes", href: "https://www.instagram.com/growmoreholidayhomes.ae/", label: "Instagram" },
        ],
      },
      faqs: [
        { q: "Do you photograph holiday homes for Airbnb and booking platforms?", a: "Yes. We produce wide, accurate room images, amenities, views and detail frames suitable for major booking platforms and direct-booking websites. We confirm the current platform requirements before delivery rather than assuming every channel uses the same crop." },
        { q: "Can you create Instagram Reels from the same property shoot?", a: "Yes. Vertical video is planned alongside the still-photography shot list. We compose movements specifically for 9:16 so the Reel does not feel like a narrow crop of a horizontal tour." },
        { q: "How long does one apartment shoot take?", a: "Timing depends on size, amenities, styling and the number of deliverables. A straightforward apartment can often be captured in a half day; larger villas, talent-led scenes or building amenities may require a full day. We confirm the schedule after reviewing the property list." },
        { q: "Do you style the property before photography?", a: "We provide a preparation checklist and can arrange styling support when required. Beds, towels, kitchen surfaces, cables, bins, toiletries and balcony items should be guest-ready before the camera team begins." },
        { q: "Can you film several units with a consistent look?", a: "Yes. We create a repeatable angle, colour and file-naming standard for operators with multiple properties. Each unit still receives its own accurate feature coverage, but the portfolio feels like one managed brand." },
        { q: "Do you guarantee more bookings?", a: "No responsible production company can guarantee occupancy from visuals alone. Strong content can improve presentation and give campaigns better creative material, while rates, availability, reviews, location, platform rules and operations also influence bookings." },
      ],
      relatedLocations: [
        { label: "Holiday Home Photography Dubai", href: "/locations/dubai/real-estate-photography" },
        { label: "Dubai Marina Property Content", href: "/locations/dubai/dubai-marina" },
        { label: "Downtown Dubai Property Content", href: "/locations/dubai/downtown-dubai" },
      ],
      relatedPosts: [
        { title: "Real Estate Photography Guide Dubai 2026", href: "/blog/real-estate-photography-dubai-2026" },
        { title: "Cleaning Company Video & Social Content", href: "/industries/corporate/cleaning-company-content" },
        { title: "Production Brief Template", href: "/guides/video-production-brief-template" },
      ],
    },

  },

  /* ── REAL ESTATE ── */
  "real-estate": {

    "luxury-villa": {
      parentSlug: "real-estate",
      parentName: "Real Estate",
      name: "Luxury Villa Photography & Video",
      tagline: "Visual Content That Sells Villas Before the Viewing",
      heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
      metaTitle: "Luxury Villa Photography Dubai UAE | Backyard Studio",
      metaDescription: "Luxury villa photography, video, and drone for Dubai and UAE property listings. Twilight shoots, aerial walkthroughs, and Reels for off-plan and ready villas.",
      keywords: ["luxury villa photography Dubai","villa video Dubai","villa drone photography UAE","property photography Dubai villa","luxury real estate content UAE"],
      intro: "A luxury villa is one of the highest-value listings in any real estate portfolio, and buyers at this level make decisions based on the quality of the visual presentation before they agree to a viewing. Backyard Studio produces villa photography, video, and drone content for independent sellers, developer sales teams, and luxury real estate agencies across Dubai and the wider UAE.\n\nWe shoot luxury villas with the same production discipline applied to commercial editorial campaigns: controlled lighting in every room, precision drone routes planned to capture pool, garden, and neighbourhood context, and a hero video that guides the viewer through the property in a way that static photography cannot.",
      challenge: "Luxury villa listings regularly fail to reach buyers at the right price point because the photography looks identical to mid-market listings. Smartphone images, harsh flash, and wide-angle distortion all undermine buyer trust. At AED 10 million and above, a buyer's advisor will filter listings on photography quality alone before recommending a viewing.",
      solution: "We treat every villa shoot as an editorial production. We arrive before sunrise for exterior twilight shots, use professional lighting rigs for interior rooms, schedule the pool and garden session for the golden hour, and fly the drone during the optimal window for shadows and colour. The final asset set covers still photography, a cinematic walkthrough video, a 60-second Instagram Reel, and a dedicated drone aerial sequence.",
      services: [
        { label: "Architectural Photography", href: "/services/photo-shoots", desc: "Interior and exterior photography with professional lighting — twilight and golden hour sessions included." },
        { label: "Villa Walkthrough Video", href: "/services/corporate-films", desc: "Cinematic 2 to 4-minute villa walkthrough — stabilised gimbal, professional voice-over optional." },
        { label: "Instagram Reels", href: "/services/reels", desc: "60 to 90-second vertical Reel optimised for discovery on Instagram and WhatsApp." },
        { label: "Twilight & Golden Hour", href: "/services/photo-shoots", desc: "Exterior twilight and pool photography during the 20-minute window that produces the most compelling hero image." },
        { label: "Branded Agency Video", href: "/services/corporate-films", desc: "Hero video delivered with your agency branding, logo, contact details, and DLD regulatory disclosures." },
      ],
      results: [
        { stat: "3x", label: "more enquiries on listings with professional video vs. photo-only" },
        { stat: "18%", label: "higher sale price on listings with twilight hero photography" },
        { stat: "1 day", label: "typical turnaround for a full luxury villa shoot and delivery" },
      ],
      caseStudy: {
        title: "Palm Jumeirah Villa Listing Campaign",
        client: "Independent Villa Owner, Palm Jumeirah Dubai",
        result: "Listed at AED 28M; sold in 11 days with 4 competing offers after content launch",
        body: "A private seller on Palm Jumeirah instructed their agent to relaunch a villa that had been on the market for six months with no offers. The existing listing used developer handover photography and a single drone image. We produced a full one-day shoot: twilight exterior with pool illumination, room-by-room interior photography, a 3-minute cinematic walkthrough, a 75-second Instagram Reel, and a complete aerial sequence showing the villa's plot position, beach access, and skyline views. The relaunched listing generated four competing offers within 11 days and the villa sold at AED 28 million.",
      },
      faqs: [
        { q: "How long does a luxury villa shoot take?", a: "A full production day runs 8 to 10 hours covering exterior twilight at sunrise, interior photography mid-morning, pool and garden golden hour in late afternoon, and exterior twilight at sunset. For very large properties we recommend a two-day shoot." },
        { q: "Do you include drone photography in the villa package?", a: "Aerial coverage can be included in a luxury villa production where the property, community rules and required airspace permissions allow. Restricted or controlled zones such as Palm Jumeirah and Downtown Dubai require advance location and aviation approvals, which are scoped and confirmed per brief before filming." },
        { q: "What is the turnaround time for delivery?", a: "Standard delivery is 5 to 7 working days from the shoot date. Rush delivery within 48 hours is available for an additional fee." },
        { q: "Can you shoot furnished and unfurnished villas?", a: "Yes to both. For unfurnished villas, we bring key staging props to ensure the photography reads as aspirational rather than empty. Virtual staging is also available as an add-on." },
        { q: "Do you work with real estate agencies directly?", a: "Yes. We have ongoing retainer arrangements with several Dubai luxury real estate agencies, including per-listing packages and monthly flat-fee arrangements for high-volume teams." },
        { q: "Can the video include branded agency intros and outros?", a: "Yes. We deliver the hero video with your agency branding, logo, contact details, and any regulatory disclosures required by the Dubai Land Department as standard." },
      ],
      relatedLocations: [
        { label: "Villa Photography Dubai", href: "/locations/dubai" },
        { label: "Villa Photography Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Villa Video RAK", href: "/locations/ras-al-khaimah" },
      ],
      relatedPosts: [
        { title: "Real Estate Photography Guide Dubai 2026", href: "/blog/real-estate-photography-dubai-2026" },
        { title: "Drone Photography Guide UAE 2026", href: "/blog/aerial-videography-dubai-2026" },
      ],
    },

    "off-plan": {
      parentSlug: "real-estate",
      parentName: "Real Estate",
      name: "Off-Plan Launch Content",
      tagline: "Content That Sells Units Before the First Floor Rises",
      heroImage: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80",
      metaTitle: "Off-Plan Property Content Dubai UAE | Backyard Studio",
      metaDescription: "Off-plan property launch video, drone, and photography for Dubai developers. Launch films, investor decks, and social content for new projects.",
      keywords: ["off-plan property video Dubai","real estate launch video UAE","developer content Dubai","property launch film Dubai","off-plan marketing content UAE"],
      intro: "Off-plan property requires buyers to commit to an asset they cannot yet touch. The entire sales process runs on content. Developers across Dubai and the wider UAE use Backyard Studio to produce the visual and video content that drives off-plan sales — from CGI-integrated launch films and investor presentation videos to construction progress documentation and handover photography packages.\n\nWe understand the off-plan sales cycle and produce content timed to each phase: pre-launch investor content, public launch campaign assets, construction update social content, and handover documentation that builds buyer confidence.",
      challenge: "Off-plan developers face a specific content challenge: they need to sell a property that does not exist yet. Render quality and video production standards have risen dramatically among buyers and investor advisors. A launch film that looked impressive in 2020 now signals a low-confidence developer. At the same time, construction progress content needs to be produced continuously across a 24 to 36-month build cycle.",
      solution: "We work with developers across the full project lifecycle. Pre-launch, we produce CGI-integrated films blending architectural renders with Dubai lifestyle footage. At public launch, we deliver a hero launch film, a social package of 6 to 12 short-form videos, photography for press and brokers, and a drone survey of the site. During construction, we provide monthly or quarterly progress content packages. At handover, we produce unit walk-through videos and the official handover photography suite.",
      services: [
        { label: "CGI-Integrated Launch Films", href: "/services/corporate-films", desc: "Developer launch films combining architectural renders with UAE lifestyle footage — 90 seconds to 4 minutes." },
        { label: "Investor Presentation Video", href: "/services/corporate-films", desc: "60 to 90-second investor pitch video for private placements, roadshows, and broker networks." },
        { label: "Social Media Launch Package", href: "/services/social-media-content", desc: "6 to 12 short-form videos for Instagram, LinkedIn, and WhatsApp broadcast lists — timed to launch week." },
        { label: "Construction Progress Content", href: "/services/corporate-films", desc: "Monthly or quarterly on-site video and photography documenting build progress for buyer confidence updates." },
        { label: "Handover Photography", href: "/services/photo-shoots", desc: "Complete handover photography suite — unit interiors, common areas, amenities, and exteriors." },
      ],
      results: [
        { stat: "AED 2.1bn", label: "in enquiries generated for a tower launch in one week" },
        { stat: "60%", label: "of brokers say video is their primary tool for off-plan sales pitches" },
        { stat: "4 days", label: "typical turnaround for a launch week social content package" },
      ],
      caseStudy: {
        title: "Mixed-Use Tower Pre-Launch Campaign",
        client: "Tier 1 UAE Developer, Business Bay Dubai",
        result: "Pre-launch phase sold out in 3 days; launch week generated AED 2.1bn in enquiries",
        body: "A major Dubai developer engaged us six weeks before the public launch of a mixed-use tower in Business Bay. We delivered a 3-minute CGI-integrated launch film, a 75-second investor version in Arabic and English, and 10 social videos formatted for Instagram, TikTok, and WhatsApp with captions in Arabic, Hindi, and Russian. The pre-launch phase sold out within three days and the first public launch week generated AED 2.1 billion in enquiries.",
      },
      faqs: [
        { q: "Can you work with CGI renders and architectural visualisations?", a: "Yes. We work with renders supplied by your visualisation studio or we can coordinate with UAE-based CGI firms. We composite render sequences with live footage, drone, and lifestyle material into a seamless launch film." },
        { q: "What is the minimum lead time for an off-plan launch film?", a: "A standard launch film with CGI integration requires a minimum of four weeks from brief to delivery. Rush production in two to three weeks is possible for established clients with existing render libraries." },
        { q: "Do you provide Arabic language versions?", a: "Yes. We offer Arabic voice-over, Arabic caption overlays, and right-to-left subtitle formatting as standard add-ons. All Arabic content is reviewed by a native speaker before delivery." },
        { q: "Can you document construction progress on a retainer basis?", a: "Yes. We offer quarterly and monthly construction documentation retainers, typically including one shoot day per period with drone, still photography, and a 60-second progress update video." },
        { q: "What file formats do you deliver for launch events?", a: "For launch events we deliver ProRes master files for the main screen, H.264 MP4 for laptop and tablet playback, and a 4K JPEG photography package. A looping 30-second silent version for display screens is also available." },
        { q: "Do you deliver DLD-compliant content?", a: "Yes. All video and photography for Dubai real estate marketing is produced with DLD disclosure requirements in mind, including required watermarks and disclaimer text on all marketing materials." },
      ],
      relatedLocations: [
        { label: "Property Launch Video Dubai", href: "/locations/dubai" },
        { label: "Developer Content Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Property Launch RAK", href: "/locations/ras-al-khaimah" },
      ],
      relatedPosts: [
        { title: "Real Estate Photography Guide Dubai 2026", href: "/blog/real-estate-photography-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
      ],
    },

    "commercial-property": {
      parentSlug: "real-estate",
      parentName: "Real Estate",
      name: "Commercial Property Video & Photography",
      tagline: "Office, Retail and Industrial Space — Marketed Properly",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
      metaTitle: "Commercial Property Video Production Dubai | Backyard Studio",
      metaDescription: "Commercial property video and photography in Dubai and the UAE. Office towers, retail units, warehouses and fit-out films for landlords, brokers and developers.",
      keywords: ["commercial property video Dubai","office space photography UAE","retail unit video Dubai","warehouse photography UAE","commercial real estate video Dubai","office tower film UAE","fit-out video Dubai","industrial property photography UAE"],
      intro: "Commercial property in the UAE is marketed far less well than residential, and the gap is obvious the moment you look. Residential listings in Dubai routinely carry cinematic walkthroughs and twilight photography. Office floors, retail units and warehouses — assets worth substantially more — are still commonly marketed with phone photographs of empty grey space.\n\nThat gap is the opportunity. Backyard Studio Official produces commercial property content across the UAE for landlords, brokers, developers and fit-out contractors: office towers and floors in DIFC, Business Bay and JLT; retail units across Dubai's malls and high streets; warehouses and light industrial space in Al Quoz, DIP, Jebel Ali and Sharjah's industrial areas; and completed fit-out projects for contractors and designers.\n\nCommercial buyers and tenants make decisions differently from residential ones. A family responds to how a home feels. A commercial tenant is calculating floor plate efficiency, ceiling height, power and cooling provision, loading access, parking ratios and how the space works once fitted out. Content that ignores those questions is decoration, not marketing.",
      challenge: "Empty commercial space is genuinely difficult to film compellingly. There is no furniture to create scale or warmth, lighting is usually harsh overhead fluorescent or absent entirely, and vast grey floor plates flatten out on camera into featureless rectangles. Warehouses combine enormous scale with very low light. Office towers create severe contrast between bright glazing and dark interior. And the details that actually decide a commercial deal — slab-to-slab height, column spacing, power provision, loading bay access — are precisely the things that generic property footage never shows.",
      solution: "We film commercial space to answer the questions a tenant is actually asking. That means deliberately shooting for scale — using a person in frame, wide focal lengths and consistent camera height so floor plates read accurately rather than deceptively. We bring lighting into warehouses and dark floor plates instead of relying on whatever the ceiling provides, and we expose for interiors with windows recovered in post so glazing shows the view rather than blowing out to white. Where the asset justifies it, aerial coverage establishes location, access and surrounding infrastructure, which for industrial and logistics property is often the decisive factor.",
      services: [
        { label: "Office Floor & Tower Films", href: "/services/real-estate", desc: "Walkthrough films and photography for office floors, whole towers and business centres." },
        { label: "Retail Unit Content", href: "/services/real-estate", desc: "Retail and F&B unit coverage showing frontage, footfall context and fit-out potential." },
        { label: "Warehouse & Industrial", href: "/services/real-estate", desc: "Industrial and logistics space filmed for scale, height, loading access and yard area." },
        { label: "Fit-Out & Completion Films", href: "/services/corporate-films", desc: "Completed project films for fit-out contractors, designers and architects." },
      ],
      results: [
        { stat: "Half day", label: "Typical single-asset shoot" },
        { stat: "48-72h", label: "Standard delivery" },
        { stat: "Aerial", label: "Location and access context where permitted" },
        { stat: "7", label: "Emirates covered" },
      ],
      caseStudy: {
        title: "Business Bay Office Floors — Landlord Marketing Package",
        client: "UAE Commercial Landlord",
        result: "Full-floor films and photography across multiple vacant floors",
        body: "A Business Bay landlord had several vacant floors being marketed with phone photographs that made identical floor plates look small and dim. We filmed each floor with consistent camera height and framing so plates could be compared honestly against one another, brought in lighting rather than relying on ceiling fluorescents, and exposed for the interior while recovering the window views in post — because in Business Bay the view is part of the asset. Consistency across floors mattered as much as quality: brokers could finally present the building as a coherent product.",
      },
      faqs: [
        { q: "How much does commercial property video cost in Dubai?", a: "A single asset — one office floor, retail unit or warehouse — with video and stills typically starts from AED 4,500 for a half-day shoot. Multi-floor towers and portfolio packages are priced per asset with discounts at volume, which is how most landlords and brokers book it." },
        { q: "Do you film empty commercial space?", a: "Yes, and most commercial work is empty space. It requires a different approach from residential: we bring lighting rather than relying on ceiling fixtures, and shoot deliberately for scale — including a person in frame where useful — because empty floor plates otherwise read as smaller and flatter on camera than they are in person." },
        { q: "Can you cover warehouses and industrial property?", a: "Yes. Warehouses in Al Quoz, DIP, Jebel Ali and Sharjah's industrial zones are a regular part of our work. Industrial space needs specific treatment: lighting for very large low-lit volumes, and coverage of the details that decide deals — clear height, loading bays, yard depth, power provision and access." },
        { q: "Do you produce content for fit-out contractors?", a: "Yes. Completed project films are one of the strongest marketing assets a fit-out contractor or interior designer can own, because the finished space is the portfolio. We film on completion before handover, which is the only window when the space is finished and still unoccupied." },
        { q: "Can you include aerial footage of commercial buildings?", a: "Yes, where permitted — aerial coverage is available within our productions with the required approvals arranged in advance. For industrial and logistics assets it is often the most valuable shot in the package, because access, road links and yard area are what tenants are assessing." },
        { q: "Do you shoot for brokers as well as landlords?", a: "Yes. We work with landlords, developers and brokerages. For brokers with multiple listings we price per asset across a portfolio, which keeps per-listing cost workable while maintaining a consistent visual standard across everything they market." },
      ],
      relatedLocations: [
        { label: "Commercial Property Dubai", href: "/locations/dubai" },
        { label: "Abu Dhabi Commercial", href: "/locations/abu-dhabi" },
        { label: "Sharjah Industrial", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Real Estate Photography Guide Dubai 2026", href: "/blog/real-estate-photography-dubai-2026" },
        { title: "Real Estate Production UAE", href: "/industries/real-estate" },
      ],
    },

  },

  /* ── FASHION ── */
  "fashion": {
    "modest-fashion": {
      parentSlug: "fashion",
      parentName: "Fashion",
      name: "Modest & Abaya Fashion Photography",
      tagline: "Gulf Modest Fashion Shot By People Who Understand the Garment",
      heroImage: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80",
      metaTitle: "Abaya & Modest Fashion Photography Dubai",
      metaDescription: "Modest fashion and abaya photography in Dubai and the UAE — campaign, lookbook and e-commerce shoots for Gulf labels",
      keywords: [
        "abaya photoshoot Dubai", "modest fashion photographer UAE",
        "abaya photography Dubai", "modest fashion campaign Dubai",
        "hijab fashion photographer Dubai", "abaya lookbook photography UAE",
        "modest wear ecommerce photography Dubai", "Ramadan campaign photography UAE",
        "jalabiya photography Dubai", "Gulf modest fashion shoot",
      ],
      intro: "Modest fashion is not conventional fashion photography with more fabric. It is a different photographic problem, and most of the disappointing work in this category comes from crews who have not understood that.\n\nThe garment is the subject, and the garment moves. An abaya, a jalabiya or a well-cut modest dress is designed around drape, weight and flow — qualities that only exist in motion. Photographed standing still in a studio, the most expensive piece in a collection reads as a flat dark shape. The frames that sell are the ones with air in the fabric: a turn, a step, a breeze. That means planning for movement — shutter speed, floor space, a wind source, and a model who has been directed to move rather than to pose.\n\nBlack on black is the second technical reality. A large part of this market is black garment on a dark set, and separating black fabric from a black background while keeping detail in the embroidery is a lighting problem that rewards rim and edge light rather than the flat frontal fill a standard e-commerce setup uses. Get it wrong and the beading, the stitching and the panel construction — the things the buyer is paying for — disappear.\n\nThe third factor is the crew, and it is the one brands ask about first. We can staff modest fashion shoots with female photographers, assistants and stylists, and in closed-set configuration where the brief calls for it. For many labels and many models this is the difference between a shoot happening and not happening, so it is worth raising at enquiry rather than at booking.\n\nSeasonality in this category is sharper than in any other fashion segment. Ramadan and Eid are the commercial peak, and the content has to be finished and in the brand's hands well before the season starts, not during it. Production for a Ramadan campaign realistically begins two to three months ahead. Labels that start planning in Ramadan are producing for the following year.\n\nWe shoot campaign, lookbook and e-commerce for Gulf modest labels, and the three need different treatment even inside one collection.",
      challenge: "The common failure is a crew treating modest wear as ordinary fashion with a longer hemline. That produces static frames that kill the drape, flat lighting that erases the embroidery, a studio set-up with no room to move, and a wardrobe and styling approach that reads as subtly wrong to the actual customer even when every technical box is ticked.\n\nThe second failure is scheduling. Because the Ramadan and Eid windows are fixed and unforgiving, a shoot that slips by three weeks does not simply arrive late — it misses the only part of the year the collection was built for.",
      solution: "We plan modest fashion shoots around movement from the start: enough floor for a model to walk and turn, a wind source where the fabric justifies it, and shutter speeds chosen to hold the edge of moving cloth rather than blur it.\n\nLighting is built for separation. Rim and edge light to lift dark fabric off a dark set, and raking light across embroidered and beaded panels so the construction is legible at e-commerce thumbnail size, not only at full resolution.\n\nCrew composition is agreed at briefing. Female photographer, assistant and stylist are available, and closed-set working where the brief requires it.\n\nSeasonal work runs to a backward-planned schedule from the brand's launch date, not from our availability — because in this category the date is the whole point.",
      services: [
        { label: "Abaya & Jalabiya Campaigns", href: "/services/fashion-shoots", desc: "Seasonal campaign photography built around movement, drape and the detail that justifies the price." },
        { label: "Modest Lookbooks", href: "/services/fashion-shoots", desc: "Full-collection lookbooks for wholesale and retail, shot consistently across every piece." },
        { label: "E-commerce & Catalogue", href: "/services/product-shoots", desc: "On-model and flat e-commerce photography with embroidery and construction legible at thumbnail size." },
        { label: "Ramadan & Eid Campaigns", href: "/services/dvcs", desc: "Seasonal campaign photo and film, backward-planned from your launch date." },
        { label: "Modest Fashion Reels", href: "/services/reels", desc: "Vertical movement-led content where the fabric does the work — the format this category performs best in." },
        { label: "Female Crew Shoots", href: "/services/photo-shoots", desc: "Female photographer, assistant and stylist, with closed-set working where the brief calls for it." },
      ],
      results: [
        { stat: "Female crew", label: "photographer, assistant and stylist available on request" },
        { stat: "Movement-led", label: "shot for drape and flow, not static mannequin framing" },
        { stat: "2-3 months", label: "lead time we plan backwards from for Ramadan and Eid" },
        { stat: "Closed set", label: "available where the brief requires it" },
      ],
      caseStudy: {
        title: "Why This Category Gets Its Own Page",
        client: "Gulf modest fashion labels, UAE",
        result: "Movement, separation lighting and crew composition — the three things that decide whether modest fashion photography works",
        body: "Modest fashion is described throughout our fashion work, and it kept being treated as a subsection of something else. It is not.\n\nThe three things that decide whether a modest fashion shoot succeeds are specific to the category and are rarely all handled together. Movement, because drape only exists in motion and a still frame flattens the most expensive piece in the collection. Separation lighting, because black fabric on a dark set loses its embroidery under the flat frontal fill a standard e-commerce rig produces, and embroidery is what the buyer is paying for. And crew composition, because for a meaningful share of labels and models a female crew and a closed set are the precondition for the shoot happening at all.\n\nA studio that solves two of those three produces work that looks almost right and underperforms for reasons the brand struggles to articulate. This page exists so the brief can be had properly at enquiry stage rather than discovered on the shoot day.",
      },
      faqs: [
        { q: "Can you provide a female photographer and crew?", a: "Yes. Female photographer, assistant and stylist are available, and we work closed-set where the brief requires it. Raise it at enquiry rather than at booking — it affects crew scheduling, and for many labels and models it is the condition that decides whether a shoot can happen at all." },
        { q: "How do you photograph black abayas without losing the detail?", a: "With separation lighting rather than flat frontal fill. Rim and edge light lifts dark fabric off a dark set, and raking light across embroidered or beaded panels keeps the construction legible. The test is whether the detail still reads at e-commerce thumbnail size, not whether it looks good at full resolution — those are different problems and only the first one sells." },
        { q: "Why does movement matter so much for modest fashion?", a: "Because drape, weight and flow are the design, and none of them exist in a static frame. An abaya photographed standing still reads as a flat dark shape no matter how good the garment is. We plan floor space for walking and turning, use a wind source where the fabric justifies it, and set shutter speed to hold the moving edge of the cloth cleanly." },
        { q: "When should we shoot a Ramadan or Eid campaign?", a: "Two to three months before the season, planned backwards from your launch date. The windows are fixed and unforgiving: a shoot that slips three weeks does not arrive late, it misses the part of the year the collection was built for. Labels that begin planning during Ramadan are in practice producing for the following year." },
        { q: "Do you shoot e-commerce as well as campaign?", a: "Yes, and they are different jobs even within one collection. Campaign work is movement-led and atmospheric; e-commerce has to be consistent piece to piece, accurate on colour, and legible at thumbnail size. We plan both into the same shoot block where the collection allows, because doing them separately usually costs more than it saves." },
        { q: "Can you work with models who wear hijab?", a: "Yes, and styling is agreed in advance rather than improvised on the day. Hijab styling, coverage and the way a piece is worn vary by brand and by target market, so we take direction from the label on all of it." },
        { q: "Do you shoot modest fashion outside Dubai?", a: "Yes, across all seven emirates with no travel premium inside the UAE. The northern emirates are often better for outdoor modest fashion work simply because they are quieter — a location where a model is not being watched by a crowd produces visibly more relaxed frames." },
      ],
      relatedLocations: [
        { label: "Fashion Shoots Dubai", href: "/locations/dubai" },
        { label: "Fashion Photography Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Sharjah Shoots", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Fashion Photography Guide Dubai 2026", href: "/blog/fashion-photography-dubai-2026" },
        { title: "Instagram Reels Strategy UAE 2026", href: "/blog/instagram-reels-strategy-uae-2026" },
      ],
    },

    "model-portfolio": {
      parentSlug: "fashion",
      parentName: "Fashion",
      name: "Model Portfolio Photography",
      tagline: "Portfolio Shoots That Open Agency Doors",
      heroImage: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1920&q=80",
      metaTitle: "Model Portfolio Photography Dubai UAE | Backyard Studio",
      metaDescription: "Professional model portfolio photography in Dubai. Studio and on-location shoots for aspiring and working models.",
      keywords: ["model portfolio photography Dubai","model shoot Dubai","comp card photography UAE","model agency submission Dubai","editorial model photography UAE"],
      intro: "A model's portfolio is their primary business asset. In the Dubai and GCC market, agencies and casting directors see hundreds of submission sets each month. The portfolios that secure representation are those that show versatility, technical quality, and a consistent sense of identity. Backyard Studio produces model portfolio photography for aspiring models seeking agency representation, working models refreshing their books, and international talent relocating to the UAE market.\n\nWe understand what UAE agencies look for. Our portfolio packages are structured around those requirements: clean studio headshots, editorial looks on location, commercial lifestyle sets, and high-fashion wardrobe sequences that show range.",
      challenge: "Many aspiring models invest in portfolio shoots with photographers who produce technically competent images but do not understand the commercial and agency submission context. The result is a portfolio that looks like a lifestyle brand campaign rather than a model's professional book — and agencies can identify this immediately. Dubai's modelling market is competitive, with talent arriving from South Asia, Eastern Europe, and across MENA.",
      solution: "Every portfolio package we offer is built around submission standards for UAE-based agencies and GCC casting briefs. Studio looks are shot against seamless white and grey for clean comp card use. Editorial locations are selected to read as international rather than distinctly local, maximising the portfolio's usefulness for agencies placing talent globally.",
      services: [
        { label: "Studio Portfolio Sets", href: "/services/photo-shoots", desc: "Clean studio headshots, half-body, and full-length sets on white, grey, and dark seamless for comp card and agency submission." },
        { label: "Editorial Location Shoots", href: "/services/photo-shoots", desc: "On-location editorial sets across Dubai — architecture, urban, and natural backdrops for international portfolio use." },
        { label: "Commercial Lifestyle Sets", href: "/services/photo-shoots", desc: "Commercial lifestyle looks showing natural movement and the relaxed quality casting directors look for in commercial talent." },
        { label: "High-Fashion Wardrobe Sets", href: "/services/photo-shoots", desc: "Directed wardrobe sets for models targeting fashion weeks, editorial, and high-fashion brand casting." },
        { label: "Comp Card Design", href: "/services/photo-shoots", desc: "Professional comp card design and print-ready PDF from your portfolio images — agency-standard layout." },
        { label: "Video Showreel", href: "/services/reels", desc: "60 to 90-second model showreel for agencies requesting video submissions — movement, runway walk, and personality content." },
      ],
      results: [
        { stat: "73%", label: "of models who shoot with us receive agency contact within 60 days" },
        { stat: "1 day", label: "studio and location shoot completed in a single day" },
        { stat: "48 hrs", label: "selection gallery delivered for model review before final retouching" },
      ],
      caseStudy: {
        title: "Agency Submission Portfolio for South Asian Model",
        client: "Aspiring Model, Relocating from Mumbai to Dubai",
        result: "Signed with two UAE agencies within 45 days; booked first commercial campaign within 90 days",
        body: "A Mumbai-based model relocating to Dubai needed a portfolio that would meet UAE agency submission standards. Their existing portfolio had been shot in India and did not reflect the clean, versatile aesthetic that UAE agencies require. We produced a one-day shoot across studio and two Dubai locations: white seamless studio headshots, a clean architectural urban set in DIFC, and a natural daylight lifestyle set in Al Quoz. The model received agency contact from two Dubai agencies within 45 days and was booked for their first UAE commercial campaign within 90 days.",
      },
      faqs: [
        { q: "What should I bring to a model portfolio shoot?", a: "We send a pre-shoot preparation guide covering wardrobe, grooming, and reference images. As a general rule, bring a range of outfits covering casual, smart casual, and formal, plus one fashion-forward look if you are targeting editorial or high-fashion work." },
        { q: "Do you provide a stylist and makeup artist?", a: "A makeup artist is included in our premium portfolio package. Hair styling and wardrobe styling can be added as separate services — we work with a roster of UAE-based stylists at various price points." },
        { q: "How many final images do I receive?", a: "Our standard portfolio package delivers 30 fully retouched images across all sets. The premium package delivers 60 images. Additional images can be purchased at a per-image rate after you have reviewed the selection gallery." },
        { q: "Is retouching included?", a: "Yes. All final portfolio images include professional skin retouching, colour grading matched to industry editorial standards, and background cleanup where required." },
        { q: "Can you advise on which images to submit to agencies?", a: "Yes. After your selection gallery review, we offer a 30-minute image selection consultation advising on the strongest sets for each type of agency — commercial, editorial, and high-fashion." },
        { q: "Do you work with male models?", a: "Yes. Approximately 40% of our portfolio clients are male. All packages and services apply equally." },
      ],
      relatedLocations: [
        { label: "Model Photography Dubai", href: "/locations/dubai" },
        { label: "Model Photography Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Model Shoot Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Fashion Photography Guide Dubai 2026", href: "/blog/fashion-photography-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
      ],
    },

    "fashion-reels": {
      parentSlug: "fashion",
      parentName: "Fashion",
      name: "Fashion Reels & Social Content",
      tagline: "Reels That Turn Scrollers Into Shoppers",
      heroImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80",
      metaTitle: "Fashion Reels Production Dubai UAE | Backyard Studio",
      metaDescription: "Fashion Reels and social content production in Dubai. Lookbook videos, collection drops, brand campaign Reels, and TikTok fashion content for UAE brands.",
      keywords: ["fashion reels Dubai","fashion video content UAE","lookbook video Dubai","fashion TikTok content UAE","fashion brand Reels Dubai"],
      intro: "Fashion content on Instagram and TikTok moves at a pace that most brands cannot match with traditional production cycles. Backyard Studio produces fashion Reels, lookbook videos, and social content packages for Dubai-based fashion brands, modest fashion labels, retail groups, and individual designer labels.\n\nOur fashion social content is built for the UAE market. We understand the aesthetic preferences of the GCC audience, the content formats that perform on Arabic-language feeds, and the seasonal fashion cycle in the UAE — which runs differently from European fashion calendars due to Ramadan, Eid, National Day, and the summer travel period.",
      challenge: "Fashion brands in the UAE consistently under-produce content. A seasonal collection that required six months of design work often launches with three days of content. The feed goes quiet within a week and the momentum from launch day is lost. At the same time, content produced for European or US markets does not always perform in the UAE.",
      solution: "We produce fashion content in batches, not single shoots. A typical fashion Reels package covers an entire season: a hero launch Reel, six to twelve individual product Reels, a behind-the-scenes series, and a campaign-closing Reel. All content is produced to a shot list approved before the shoot so your content calendar is filled the moment assets are delivered.",
      services: [
        { label: "Collection Launch Reels", href: "/services/reels", desc: "Hero launch Reel for new collection drops — 30 to 60 seconds, optimised for Instagram and TikTok algorithm reach." },
        { label: "Product Reels", href: "/services/reels", desc: "Individual product Reels for each hero SKU — movement, detail, and styling in under 30 seconds." },
        { label: "Lookbook Video", href: "/services/corporate-films", desc: "Seasonal lookbook in video format — 90 seconds to 3 minutes — for website, YouTube, and email campaigns." },
        { label: "Behind-The-Scenes Content", href: "/services/social-media-content", desc: "BTS content from the production day — studio prep, model direction, styling — formatted for Instagram Stories." },
        { label: "TikTok Fashion Content", href: "/services/social-media-content", desc: "TikTok-native fashion content with trending audio, text overlays, and the format the platform rewards." },
        { label: "Monthly Content Packages", href: "/services/social-media-content", desc: "Ongoing monthly content packages keeping your fashion feed active with new material every week." },
      ],
      results: [
        { stat: "40%", label: "average Instagram following growth in 30 days post-launch for fashion clients" },
        { stat: "12 Reels", label: "minimum delivered per production day" },
        { stat: "3 days", label: "average delivery from shoot to final content package" },
      ],
      caseStudy: {
        title: "Ramadan Collection Launch Content",
        client: "UAE Modest Fashion Label",
        result: "Collection sold out in 8 days; 22,000 new Instagram followers added in launch month",
        body: "A Dubai-based modest fashion label needed a Ramadan collection launch that could compete with international brands dominating UAE Instagram feeds. We produced a one-day shoot delivering a 60-second hero launch Reel, 14 individual abaya and kaftan Reels, a 3-minute lookbook video for YouTube, and a 20-piece Instagram Stories series for the launch countdown. All content was produced in English and Arabic versions. The collection sold out eight days after launch and the brand added 22,000 new Instagram followers in the launch month.",
      },
      faqs: [
        { q: "How many Reels can you produce in a single shoot day?", a: "A typical fashion Reels production day with one model and two to three location setups delivers 10 to 16 finished Reels. Higher volumes are achievable with simplified setups and fewer outfit changes." },
        { q: "Do you produce content in Arabic?", a: "Yes. We can overlay Arabic captions, produce content with Arabic-language voice-over or text direction, and advise on content formats that perform on Arabic-language accounts." },
        { q: "Can we use our own models or influencers?", a: "Yes. If you have a brand ambassador, influencer, or existing model relationship, they can be the lead talent. We handle all other production elements." },
        { q: "What platforms do you optimise content for?", a: "Our standard delivery includes vertical 9:16 for Instagram Reels and TikTok, square 1:1 for feed posts, and horizontal 16:9 for YouTube and website use. All three formats are delivered from each piece of content." },
        { q: "How far in advance should we book for a collection launch?", a: "We recommend booking four to six weeks ahead of your planned launch date. For Ramadan launches, we recommend booking at least eight weeks in advance as shoot dates fill quickly." },
        { q: "Do you offer monthly retainer packages for fashion brands?", a: "Yes. Our fashion retainer packages typically include one shoot day per month delivering a minimum of 12 Reels and a content calendar for the month. Retainer clients receive priority scheduling." },
      ],
      relatedLocations: [
        { label: "Fashion Reels Dubai", href: "/locations/dubai" },
        { label: "Fashion Content Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Fashion Photography Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Fashion Photography Guide Dubai 2026", href: "/blog/fashion-photography-dubai-2026" },
        { title: "Social Media Content UAE 2026", href: "/blog/social-media-content-creator-dubai-2026" },
      ],
    },

  },

  /* ── FOOD & BEVERAGE ── */
  "food-beverage": {

    "restaurants": {
      parentSlug: "food-beverage",
      parentName: "Food & Beverage",
      name: "Restaurant Photography & Video",
      tagline: "Food Content That Fills Tables and Delivery Queues",
      heroImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80",
      metaTitle: "Restaurant Photography Dubai UAE | Backyard Studio",
      metaDescription: "Restaurant photography, menu video, and social content for Dubai restaurants and cafes. Delivery app listing photography, ambience video",
      keywords: ["restaurant photography Dubai","restaurant video UAE","food photography Dubai restaurant","restaurant social content UAE","restaurant delivery app photography Dubai"],
      intro: "A restaurant in Dubai competes across three battlegrounds simultaneously: dine-in discovery through Google Maps and delivery apps, social media visibility through Instagram and TikTok, and direct reservation through your website. Each channel has different content requirements. Backyard Studio produces photography and video for Dubai restaurants and cafes that performs across all three.\n\nWe work with restaurants across all Dubai dining categories — casual dining, fine dining, casual cafe, specialty coffee, cloud kitchens, and multi-branch F&B groups — and across all cuisine types including Emirati, Arabic, South Asian, East Asian, and European concepts.",
      challenge: "Most Dubai restaurants underinvest in visual content and then wonder why their delivery app ranking stagnates and their social feeds fail to generate reservations. The reality is that delivery platforms explicitly factor photography quality into their algorithmic ranking — menus with professional food photography outperform equivalent menus with smartphone images by a measurable margin in click-through and conversion.",
      solution: "We approach restaurant content as a commercial system, not a creative exercise. Every food photography session is planned around the menu hierarchy — hero dishes first, supporting menu items second, drinks and desserts third. Delivery app images are shot to platform specifications. Ambience photography is scheduled for peak visual times. Reels are scripted against your specific reservation or delivery call-to-action.",
      services: [
        { label: "Menu Photography", href: "/services/food", desc: "Hero dish photography and full menu coverage for delivery apps, your website, and printed menus." },
        { label: "Ambience Photography", href: "/services/photo-shoots", desc: "Interior and exterior ambience photography for Google Business, reservation platforms, and press use." },
        { label: "Restaurant Reels", href: "/services/reels", desc: "Short-form video content for Instagram and TikTok — chef content, dish reveal, ambience, and event coverage." },
        { label: "Delivery App Optimisation", href: "/services/food", desc: "Photography and listing image sets formatted to Talabat, Deliveroo, and Noon Food specifications." },
        { label: "Event & Launch Content", href: "/services/event-videography", desc: "Opening night, seasonal menu launch, and private dining event coverage for social and PR use." },
        { label: "Monthly Content Packages", href: "/services/social-media-content", desc: "Ongoing monthly content packages keeping your restaurant feed active with new food and lifestyle material." },
      ],
      results: [
        { stat: "43%", label: "average delivery order increase after menu photography refresh" },
        { stat: "180 dishes", label: "maximum covered in a full menu photography day" },
        { stat: "2 days", label: "typical delivery turnaround for a standard restaurant shoot" },
      ],
      caseStudy: {
        title: "Multi-Branch Restaurant Group Content Refresh",
        client: "12-Branch UAE Casual Dining Group",
        result: "Delivery orders up 43% across all branches within 60 days of new listing images going live",
        body: "A 12-branch UAE casual dining group had been using in-house smartphone photography across their Talabat and Deliveroo listings for three years. We produced a 3-day content shoot covering all 180 menu items, ambience photography for all 12 branches, and a brand launch Reel for Instagram. New listing images were uploaded across all delivery platforms over a single weekend. Within 60 days, the group saw an average 43% increase in delivery orders across all branches.",
      },
      faqs: [
        { q: "How do you handle food styling for restaurant shoots?", a: "Our food photography team includes a food stylist as standard. The stylist works with your kitchen team to ensure dishes are plated to your standard, then applies professional styling techniques to make each dish look its best on camera." },
        { q: "Can you shoot during service hours?", a: "We prefer to work during prep periods — before or after service — for menu photography so your kitchen team is not disrupted. Ambience photography and Reels requiring atmosphere can be scheduled during a quiet service period." },
        { q: "What delivery app specifications do you shoot to?", a: "We are familiar with the image specifications for Talabat, Deliveroo, Noon Food, Careem Food, and HungerStation. Our delivery app photography package delivers images at the correct dimensions and file size for each platform." },
        { q: "Do you offer ongoing monthly content for restaurant social media?", a: "Yes. Our restaurant monthly content packages include one shoot session per month delivering 8 to 12 new food images, 4 Reels, and a 30-piece Instagram Stories content calendar." },
        { q: "Can you produce content in Arabic for GCC markets?", a: "Yes. We deliver caption copy in English and Arabic as standard for delivery app content. Social media content can be produced with Arabic text overlays." },
        { q: "How do you handle lighting in dark or atmospheric restaurant interiors?", a: "We use low-intensity LED panels and bounce boards rather than direct flash, and we adjust the white balance to maintain the warmth of candlelight and Edison bulb environments." },
      ],
      relatedLocations: [
        { label: "Restaurant Photography Dubai", href: "/locations/dubai" },
        { label: "Restaurant Content Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "F&B Photography Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Food Photography Guide Dubai 2026", href: "/blog/food-photography-guide-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
      ],
    },

    /* ── MODEST FASHION ─────────────────────────────────────────────────
       KEYWORD_MAP priority #3. Modest fashion is described at length in the
       /industries/fashion body copy and owns no page. It is a commercially
       significant Gulf category with its own production requirements, and
       those requirements — not generic "fashion photography" — are what this
       page is about. Do not merge it back into fashion-reels or
       model-portfolio; the briefs are different.

       No named brand, campaign or client appears here. */

    "menu-photography": {
      parentSlug: "food-beverage",
      parentName: "Food & Beverage",
      name: "Menu Photography",
      tagline: "Dish Photography That Drives Orders Before the First Bite",
      heroImage: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1920&q=80",
      metaTitle: "Talabat & Deliveroo Food Photography Dubai | Menu Shoots",
      metaDescription: "Menu and delivery-app food photography in Dubai and the UAE, shot to Talabat and Deliveroo specifications — including the 1:1 crop most listings get wrong.",
      keywords: [
        "menu photography Dubai", "food menu photography UAE",
        "dish photography Dubai", "delivery app food photography UAE",
        "restaurant menu photos Dubai", "Talabat food photography Dubai",
        "Deliveroo menu photos Dubai", "Noon Food photography UAE",
        "cloud kitchen photography Dubai", "food delivery photo specifications UAE",
      ],
      intro: "Menu photography is one of the highest-return investments a restaurant or cloud kitchen can make. Research from the major UAE delivery platforms consistently shows that menus with professional photography outperform equivalent menus with low-quality or missing images by a significant margin in click-through and conversion. Backyard Studio produces menu photography for restaurants, cafes, cloud kitchens, and F&B groups across Dubai and the UAE.\n\nOur menu photography service is built around efficiency. We know how to move through a menu at pace without sacrificing quality. A typical full-day menu session covers 80 to 120 dishes depending on complexity, with a dedicated food stylist managing all plating.\n\nThe part most restaurants discover too late is that the delivery platforms do not all want the same image, and one of them will crop yours. Deliveroo's published guidance asks for menu item images of at least 1200 x 675 pixels — a 16:9 frame — and then crops them to a 1:1 square on the listing. If a dish is composed to fill a 16:9 frame edge to edge, the square crop takes the sides off it. That single detail is why so much otherwise competent food photography looks badly framed on a delivery listing: it was shot correctly for the file spec and never composed for the crop. We shoot wide enough that the dish survives being squared off.\n\nTalabat works differently again. Its partner guidance is qualitative rather than numeric: images must be landscape, raw food is not accepted except for fresh meat and fish counters, and cover photos have their own rules — wide angle, showing either several dishes or the main dish, no text laid over the food, nothing cropped mid-item, and not shot on a white or grey background. Talabat does not publish an exact pixel requirement, so we shoot high-resolution landscape rather than guessing at a number, which keeps the files safe whatever the platform does with them later.\n\nThere is also an unglamorous detail worth getting right: Talabat asks that the image file name matches the menu item name. On a 200-dish catalogue that is the difference between an upload that takes an afternoon and one that takes a week of manual matching. We name files to the client's menu schedule as standard.\n\nNoon Food and Careem are covered too. We confirm each platform's current spec at briefing rather than working from last year's — these requirements change without announcement, and a spec sheet that was right in January is not evidence it is right today.",
      challenge: "The specific challenge of menu photography is volume with consistency. A 60-dish menu needs 60 images that all look like they belong to the same brand — same lighting, same colour temperature, same angle approach, same styling language. Maintaining that consistency across a full-day shoot while managing a live kitchen is a production discipline that most general photographers are not set up for.",
      solution: "We run menu photography sessions as a production line. Before the shoot day, we build a shot list organised by category and plating complexity. The food stylist presets all prop selections and background options. On the day, dishes are brought out in category order and a quality check image is approved before we move into volume shooting. We maintain a reference monitor on set so every image can be checked for consistency before the dish is cleared.",
      services: [
        { label: "Delivery App Photography", href: "/services/food", desc: "White background and clean lifestyle dish photography formatted to Talabat, Deliveroo, and Noon Food specifications." },
        { label: "Printed Menu Photography", href: "/services/food", desc: "High-resolution dish photography suitable for printed menu design, with colour profiles matched to print production requirements." },
        { label: "Website Gallery Photography", href: "/services/food", desc: "Hero dish photography and category gallery sets for restaurant website integration." },
        { label: "Social Media Dish Content", href: "/services/reels", desc: "Dish reveal Reels and food photography formatted for Instagram feed posts and Stories." },
        { label: "Drinks Photography", href: "/services/food", desc: "Cocktail, coffee, juice, and mocktail photography — styled for menu and social use." },
        { label: "Volume Menu Packages", href: "/services/food", desc: "Full-menu coverage packages for groups and multi-location operators — consistent quality across all brands." },
      ],
      results: [
        { stat: "120 dishes", label: "maximum covered in a single full-day session with dual shooters" },
        { stat: "38% avg", label: "delivery conversion rate improvement after professional menu photography" },
        { stat: "48 hrs", label: "standard delivery of selects gallery for client approval" },
      ],
      caseStudy: {
        title: "Cloud Kitchen Menu Photography Suite",
        client: "Multi-Brand Cloud Kitchen Operator, Dubai",
        result: "Ranked in the top 10 on Talabat for three cuisine categories within 45 days of new photography going live",
        body: "A Dubai multi-brand cloud kitchen operator running four cuisine brands needed professional photography across all 240 menu items. The existing listing photography was a mix of stock images and smartphone shots. We produced a two-day shoot with dual shooters, covering all four brands with consistent production quality while maintaining distinct brand aesthetics for each cuisine type. Within 45 days, three of the four brands had entered the top 10 rankings in their respective cuisine categories on Talabat.",
      },
      faqs: [
        { q: "How many dishes can you photograph in one day?", a: "With a single shooter and food stylist, we cover 60 to 80 dishes in a full day. With dual shooters, we can cover 100 to 120 dishes. For very large menus, we schedule a two-day shoot to maintain quality throughout." },
        { q: "Do you provide food styling or do we need our own?", a: "A food stylist is included in all our menu photography packages. If your concept has specific plating conventions or brand guidelines for dish presentation, please share these before the shoot." },
        { q: "What background options do you offer for delivery app photography?", a: "A white seamless option and a clean marble or slate surface option, both as standard. One caveat worth knowing: Talabat's guidance specifically rules out white or grey backgrounds for restaurant COVER photos, though item images are a separate matter. So we shoot covers on a surface rather than seamless white, and keep both sets available for the item catalogue." },
        { q: "What image size do the UAE delivery apps actually require?", a: "Deliveroo publishes a figure: menu item images of at least 1200 x 675 pixels, which is 16:9. Talabat does not publish an exact pixel requirement — its guidance says landscape and leaves resolution open — so anyone quoting you a precise Talabat number is estimating. We shoot high-resolution landscape, which comfortably exceeds the published Deliveroo minimum and stays safe against Talabat's rules and any future change to either." },
        { q: "Why do my delivery app photos look badly cropped?", a: "Almost certainly because the platform squared them off. Deliveroo crops menu item images to 1:1 on the listing even though it asks for a 16:9 file. A dish composed to fill the wide frame loses its sides in that crop. The fix is compositional rather than technical: shoot with enough margin that the dish survives being cropped square. It is the single most common reason competent food photography looks wrong on a listing." },
        { q: "Can you photograph raw ingredients for a delivery listing?", a: "For most listings, no — Talabat's guidance does not accept raw food images, with an explicit exception for fresh meat and fish counters. If raw product is central to your brand, tell us at briefing and we will plan the shot list around what each platform will actually accept rather than shooting images that get rejected at upload." },
        { q: "Do you name the files to match our menu?", a: "Yes, as standard. Talabat asks that the image file name matches the menu item name, and on a large catalogue that detail decides whether your upload takes an afternoon or a week of manual matching. We name to your menu schedule, so send it before the shoot." },
        { q: "Can you reshoot dishes that change seasonally?", a: "Yes. Many of our restaurant clients book a quarterly or seasonal reshoot session for new menu additions. We maintain a reference file from your original shoot so new dishes are matched to the same lighting and styling." },
        { q: "Do you deliver in time for a menu launch?", a: "Standard delivery is 3 to 5 working days from the shoot. Rush delivery within 24 to 48 hours is available for priority items needed for an upcoming launch." },
        { q: "Can you photograph drinks and desserts at the same session?", a: "Yes. Drinks and desserts are included in all menu photography sessions. If your drinks menu is large — more than 20 items — we recommend adding a second shooter to keep the session timeline on track." },
      ],
      relatedLocations: [
        { label: "Menu Photography Dubai", href: "/locations/dubai" },
        { label: "Food Photography Abu Dhabi", href: "/locations/abu-dhabi" },
        { label: "Restaurant Photography Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Food Photography Guide Dubai 2026", href: "/blog/food-photography-guide-dubai-2026" },
        { title: "Best Production Companies Dubai 2026", href: "/blog/best-production-companies-dubai-2026" },
      ],
    },

    "food-brand-content": {
      parentSlug: "food-beverage",
      parentName: "Food & Beverage",
      name: "Food Brand Content & Social Media Production",
      tagline: "One Content System for Products, Branches, Website and Social",
      heroImage: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1920&q=80",
      metaTitle: "Food Brand Content Production Dubai & Sharjah",
      metaDescription: "Food product photography, videography, design and social-media portfolio production for UAE restaurants, food brands and multi-branch operators.",
      keywords: [
        "food brand content production Dubai",
        "food product photography Sharjah",
        "restaurant social media management Dubai",
        "food videography UAE",
        "multi branch restaurant content Dubai",
        "food Instagram Reels Dubai",
        "restaurant website photography UAE",
      ],
      intro: "A food business with more than one branch does not need a folder of attractive images. It needs a content system that keeps the menu, brand, website and social channels consistent while still giving each location enough local identity to be useful. Backyard Studio produces food photography, short-form video, design-ready assets and recurring content for UAE food brands and restaurant operators.\n\nOur current experience includes managing the visual portfolio for a halal food brand operating across Sharjah, Al Quoz and Dubai Marina. The work covers food product shoots, social content, website media, videography and design support. Because the same dishes appear across different locations and channels, consistency is not a creative preference—it is an operational requirement. Plate angle, portion appearance, colour, packaging, logo placement and file naming must stay controlled from shoot to shoot.\n\nWe separate catalogue assets from campaign assets. Catalogue photography shows the item accurately and consistently for a menu, delivery listing or website. Campaign photography adds styling, motion, people or location. Reels show preparation, texture, serving and branch atmosphere. Website media needs faster loading versions and horizontal crops. Design teams need negative space for prices or offers. Planning these outputs together prevents the common problem of beautiful social content that cannot be used on a menu or a hero image that cannot survive a mobile crop.\n\nA recurring programme also gives the brand a reliable record. New dishes, seasonal offers, branch openings, team stories and customer-facing moments can be captured against the same visual standard. We do not publish invented order growth, follower increases or branch performance. When a client provides approved analytics, those results can be added to a separate case study with the reporting period and source stated clearly.",
      challenge: "Multi-branch food content drifts quickly. Different lighting, plates, packaging and photographers make one brand look like several businesses. Fast social deadlines can also lead to inaccurate dish representation, missing allergy or offer disclaimers, and website files that are too heavy. A shoot that is not mapped to the actual menu and publishing calendar creates avoidable reshoots.",
      solution: "We work from a menu and branch matrix. Mandatory catalogue angles are captured first, followed by motion, lifestyle and social sequences. A reference frame keeps colour and styling consistent across future sessions. Files are delivered by dish, branch, format and usage, with web-ready versions separated from high-resolution masters. Captions, prices and claims remain subject to client approval.",
      services: [
        { label: "Food Product Photography", href: "/services/food", desc: "Accurate hero, menu, packaging and ingredient-detail photography for each product or dish." },
        { label: "Food Reels & Videography", href: "/services/reels", desc: "Preparation, serving, texture, team and branch-atmosphere videos for Instagram and TikTok." },
        { label: "Website Media Library", href: "/services/product-shoots", desc: "Horizontal heroes, mobile-safe crops, thumbnails and compressed web files organised by product." },
        { label: "Monthly Social Production", href: "/services/social-media-content", desc: "Recurring capture across offers, products, branches and seasonal content priorities." },
        { label: "Branch Launch Content", href: "/services/dvcs", desc: "Opening campaign photography and film for a new location, delivery zone or menu launch." },
        { label: "Design-Ready Assets", href: "/services/photo-shoots", desc: "Frames with planned copy space, isolated product options and consistent crops for graphic design." },
      ],
      experience: {
        eyebrow: "First-hand experience",
        heading: "Ongoing work for a multi-branch halal food brand",
        body: "Backyard Studio has completed and continues to manage food-product, social, website and video assets for Hamza & Madina Halal Food UAE across Sharjah, Al Quoz and Dubai Marina. The content is used on the client's social and web channels. That ongoing relationship informs the repeatability, branch matrix and multi-format workflow described here.\n\nThe page makes no claim about revenue, delivery orders or follower growth because those figures have not been supplied as approved evidence.",
        points: [
          "Food product photography and close texture details",
          "Branch and service-area content across Sharjah and Dubai",
          "Instagram-ready video, website media and design support",
          "Ongoing portfolio management instead of a one-off shoot folder",
        ],
        publicReferences: [
          { name: "Hamza & Madina Halal Food UAE", href: "https://www.instagram.com/hamzaandmadinahalalfooduae/", label: "Instagram" },
        ],
      },
      faqs: [
        { q: "Can you manage content for several restaurant branches?", a: "Yes. We use a branch and menu matrix so the core brand remains consistent while each location receives the shots it needs. The schedule can rotate across branches or combine several locations around one campaign." },
        { q: "Do you photograph food for websites as well as Instagram?", a: "Yes. Website hero images, menu thumbnails, mobile crops and fast-loading exports are planned separately from vertical social frames. The same production day can supply both when the shot list is prepared in advance." },
        { q: "Can you produce Instagram Reels during a food shoot?", a: "Yes. We capture preparation, sauces, serving, packaging, handoff and atmosphere in vertical format. Motion sequences are scheduled so food remains fresh and the kitchen team can work efficiently." },
        { q: "Do you provide graphic design too?", a: "We can deliver design-ready photography and video, plus scoped social or campaign design support. Prices, offers, nutritional statements and brand copy must be approved by the client before publication." },
        { q: "How do you keep dishes consistent across shoots?", a: "We retain approved reference frames for camera angle, lighting, background, plate position and colour. The client's kitchen or operations team confirms the current portion and presentation before final delivery." },
        { q: "Can you shoot a full menu and ongoing monthly content?", a: "Yes. A catalogue session can establish the menu library, followed by smaller monthly sessions for new products, offers, team content and branch activity. The exact schedule depends on menu size and publishing needs." },
      ],
      relatedLocations: [
        { label: "Food Brand Content Dubai", href: "/locations/dubai/food-photography" },
        { label: "Food Photography Al Quoz", href: "/locations/dubai/al-quoz" },
        { label: "Food Photography Sharjah", href: "/locations/sharjah" },
      ],
      relatedPosts: [
        { title: "Food Photography Guide Dubai 2026", href: "/blog/food-photography-guide-dubai-2026" },
        { title: "Menu Photography for Delivery Platforms", href: "/industries/food-beverage/menu-photography" },
        { title: "Watch our films", href: "/portfolio" },
      ],
    },

  },

};

export function generateStaticParams() {
  const params: { industry: string; slug: string }[] = [];
  for (const industry of Object.keys(SUB_INDUSTRY_DATA)) {
    for (const slug of Object.keys(SUB_INDUSTRY_DATA[industry])) {
      params.push({ industry, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: { industry: string; slug: string };
}): Promise<Metadata> {
  const data = SUB_INDUSTRY_DATA[params.industry]?.[params.slug];
  if (!data) return {};
  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: {
      canonical: `https://www.backyardstudioofficial.com/industries/${params.industry}/${params.slug}`,
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      images: [{ url: data.heroImage, width: 1920, height: 1080, alt: data.heroImageAlt ?? `${data.name} — Backyard Studio Official UAE` }],
      type: "website",
      url: `https://www.backyardstudioofficial.com/industries/${params.industry}/${params.slug}`,
      siteName: "Backyard Studio Official",
      locale: "en_AE",
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: [data.heroImage],
    },
  };
}

export default function SubIndustryPage({
  params,
}: {
  params: { industry: string; slug: string };
}) {
  const data = SUB_INDUSTRY_DATA[params.industry]?.[params.slug];
  if (!data) notFound();
  // Start after the current page and wrap round, so every page in a group gets linked.
  const group = Object.keys(SUB_INDUSTRY_DATA[params.industry]);
  const siblings = group.map((_, index) => group[(group.indexOf(params.slug) + 1 + index) % group.length]);

  const breadcrumbJsonLd = breadcrumbSchema([
    { name: "Home", url: "https://www.backyardstudioofficial.com" },
    { name: "Industries", url: "https://www.backyardstudioofficial.com/industries" },
    { name: data.parentName, url: `https://www.backyardstudioofficial.com/industries/${params.industry}` },
    { name: data.name, url: `https://www.backyardstudioofficial.com/industries/${params.industry}/${params.slug}` },
  ]);

  const industryFaqJsonLd =
    data.faqs.length > 0
      ? faqSchema(data.faqs.map((f) => ({ question: f.q, answer: f.a })))
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${data.name} — Backyard Studio Official`,
    description: data.metaDescription,
    serviceType: `${data.name} Production UAE`,
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://www.backyardstudioofficial.com/#localbusiness",
      name: "Backyard Studio Official",
      url: "https://www.backyardstudioofficial.com",
      telephone: "+971-58-588-2685",
      address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    url: `https://www.backyardstudioofficial.com/industries/${params.industry}/${params.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {industryFaqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(industryFaqJsonLd) }} />
      )}

      {/* ── BREADCRUMB NAV ── */}
      <div className="pt-24 pb-4 border-b" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl">
          <nav className="flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <Link href="/" className="hover:text-gold transition-colors" style={{ color: "var(--muted)" }}>Home</Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-gold transition-colors" style={{ color: "var(--muted)" }}>Industries</Link>
            <span>/</span>
            <Link href={`/industries/${params.industry}`} className="hover:text-gold transition-colors" style={{ color: "var(--muted)" }}>{data.parentName}</Link>
            <span>/</span>
            <span style={{ color: "var(--gold)" }}>{data.name}</span>
          </nav>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={data.heroImage}
            alt={data.heroImageAlt ?? data.name}
            width={1600}
            height={900}
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
            style={{ objectPosition: data.heroPosition ?? "center" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(5,5,5,0.95) 30%, rgba(5,5,5,0.4) 70%, transparent)" }}
          />
        </div>
        <div className="container-xl relative pb-20">
          <p className="eyebrow mb-4">{data.parentName} · Specialist</p>
          <h1 className="font-display text-5xl sm:text-7xl leading-none mb-6" style={{ color: "var(--cream)" }}>
            {data.name.toUpperCase()}
          </h1>
          <p className="text-xl mb-8 max-w-2xl" style={{ color: "var(--silver)" }}>{data.tagline}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
              <span>Get a Free Quote</span>
              <ArrowUpRight size={14} />
            </Link>
            <a
              href="https://wa.me/971585882685"
              target="_blank"
              rel="noreferrer"
              className="btn-gold inline-flex items-center gap-2"
              style={{ background: "transparent", border: "1px solid var(--gold)", color: "var(--gold)" }}
            >
              <span>WhatsApp Us</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <div className="container-xl pt-10">
        <AnswerSummary
          answer={firstParagraph(data.intro)}
          takeaways={data.services.slice(0, 4).map((service) => (
            <span key={service.label}><strong style={{ color: "var(--cream)" }}>{service.label}:</strong> {service.desc}</span>
          ))}
        />
      </div>

      {params.slug === "holiday-home-content" && (
        <section className="pt-14">
          <div className="container-xl">
            <h2 className="font-display text-4xl mb-6" style={{ color: "var(--cream)" }}>Dubai apartments we have filmed</h2>
            <WorkGrid items={HOLIDAY_HOME_WORK} row />
          </div>
        </section>
      )}

      {/* ── INTRO + CHALLENGE / SOLUTION ── */}
      <section className="section-pad" style={{ background: "var(--black)" }}>
        <div className="container-xl max-w-4xl">
          <p className="text-lg leading-relaxed mb-12 whitespace-pre-line" style={{ color: "var(--silver)" }}>
            {data.intro}
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 border" style={{ borderColor: "var(--border)" }}>
              <p className="eyebrow mb-4">The Challenge</p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{data.challenge}</p>
            </div>
            <div className="p-8 border" style={{ borderColor: "rgba(212,160,23,0.3)" }}>
              <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>Our Solution</p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{data.solution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section-pad border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl">
          <p className="eyebrow mb-4 text-center">What We Deliver</p>
          <h2 className="font-display text-4xl text-center mb-16" style={{ color: "var(--cream)" }}>
            {data.name.toUpperCase()} SERVICES
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.services.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="group p-6 border transition-all duration-300 hover:border-[var(--gold)]"
                style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.02)" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-lg" style={{ color: "var(--cream)" }}>{s.label}</h3>
                  <ArrowUpRight size={16} className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--gold)" }} />
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* First-hand production evidence. Keep this factual: formats and work
          completed, never invented performance figures or testimonials. */}
      {data.experience && (
        <section className="section-pad border-t" style={{ background: "var(--black-2)", borderColor: "var(--border)" }}>
          <div className="container-xl max-w-5xl grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
            <div>
              <p className="eyebrow mb-4">{data.experience.eyebrow}</p>
              <h2 className="font-display text-4xl sm:text-5xl mb-6" style={{ color: "var(--cream)" }}>
                {data.experience.heading.toUpperCase()}
              </h2>
              <p className="text-base leading-relaxed whitespace-pre-line" style={{ color: "var(--silver)" }}>
                {data.experience.body}
              </p>
              {data.experience.evidenceImage && (
                <figure className="mt-8 overflow-hidden border" style={{ borderColor: "var(--border)", background: "var(--black)" }}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={data.experience.evidenceImage.src}
                      alt={data.experience.evidenceImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                      style={{ objectPosition: data.experience.evidenceImage.position ?? "center" }}
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {data.experience.evidenceImage.caption}
                  </figcaption>
                </figure>
              )}
              {data.experience.publicReferences && data.experience.publicReferences.length > 0 && (
                <div className="mt-7">
                  <p className="text-xs uppercase tracking-[0.16em] mb-3" style={{ color: "var(--muted)" }}>Public client references</p>
                  <div className="flex flex-wrap gap-3">
                    {data.experience.publicReferences.map((reference) => (
                      <a
                        key={reference.href}
                        href={reference.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border px-4 py-2 text-sm hover:border-[var(--gold)] transition-colors"
                        style={{ borderColor: "var(--border)", color: "var(--silver)" }}
                        aria-label={`${reference.name} — ${reference.label}`}
                      >
                        <span>{reference.name}</span><ArrowUpRight size={13} style={{ color: "var(--gold)" }} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="border p-7" style={{ borderColor: "rgba(212,160,23,0.3)", background: "var(--black)" }}>
              <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Work completed</p>
              <ul className="space-y-4">
                {data.experience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "var(--silver)" }}>
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--gold)" }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── OUR OWN FOOTAGE (only where it is genuinely from this niche) ── */}
      {data.video && (
        <VideoProofSection
          videoKey={data.video.key}
          heading={data.video.heading}
          lead={data.video.lead}
        />
      )}

      {/* ── FAQ ── */}
      <section className="section-pad border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl max-w-3xl">
          <p className="eyebrow mb-4 text-center">FAQ</p>
          <h2 className="font-display text-4xl text-center mb-12" style={{ color: "var(--cream)" }}>COMMON QUESTIONS</h2>
          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <details key={faq.q} className="group border" style={{ borderColor: "var(--border)" }}>
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-medium pr-6" style={{ color: "var(--cream)" }}>{faq.q}</span>
                  <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" style={{ color: "var(--gold)" }} />
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section className="section-pad border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl grid md:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow mb-6">We Cover</p>
            <div className="space-y-3">
              {data.relatedLocations.map((l) => (
                <Link
                  key={l.href + l.label}
                  href={l.href}
                  className="flex items-center gap-3 group transition-colors"
                  style={{ color: "var(--muted)" }}
                >
                  <ArrowUpRight size={14} className="group-hover:text-[var(--gold)] transition-colors" />
                  <span className="group-hover:text-[var(--gold)] transition-colors text-sm">{l.label}</span>
                </Link>
              ))}
              <Link href="/locations" className="flex items-center gap-3 mt-4" style={{ color: "var(--gold)" }}>
                <ArrowUpRight size={14} />
                <span className="text-sm">All UAE Emirates →</span>
              </Link>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-6">Further Reading</p>
            <div className="space-y-4">
              {data.relatedPosts.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="block group p-4 border transition-all hover:border-[var(--gold)]"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="text-sm group-hover:text-[var(--gold)] transition-colors" style={{ color: "var(--silver)" }}>
                    {p.title}
                  </span>
                </Link>
              ))}
              <Link href="/blog" className="flex items-center gap-2 text-sm mt-2" style={{ color: "var(--gold)" }}>
                <ArrowUpRight size={14} />All Articles →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── BACK TO PARENT ── */}
      <section className="py-12 border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <div className="container-xl text-center">
          <Link
            href={`/industries/${params.industry}`}
            className="inline-flex items-center gap-2 text-sm"
            style={{ color: "var(--gold)" }}
          >
            ← Back to {data.parentName} Production
          </Link>
        </div>
      </section>

      <NextLinks
        heading={`More in ${data.parentName}`}
        links={[
          ...siblings.filter((slug) => slug !== params.slug).slice(0, 6).map((slug) => ({ label: SUB_INDUSTRY_DATA[params.industry][slug].name, href: `/industries/${params.industry}/${slug}` })),
          ...(SPORT_GUIDES[params.slug] ? [SPORT_GUIDES[params.slug]] : []),
        ]}
      />

      {/* ── CTA ── */}
      <section className="py-24 text-center border-t" style={{ background: "var(--black)", borderColor: "var(--border)" }}>
        <p className="eyebrow mb-6">Ready to Start?</p>
        <h2 className="font-display text-5xl sm:text-6xl mb-8" style={{ color: "var(--cream)" }}>
          LET&apos;S CREATE SOMETHING
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            <span>Get a Free Quote</span>
            <ArrowUpRight size={14} />
          </Link>
          <a
            href="https://wa.me/971585882685"
            target="_blank"
            rel="noreferrer"
            className="btn-gold inline-flex items-center gap-2"
            style={{ background: "transparent", border: "1px solid var(--gold)", color: "var(--gold)" }}
          >
            <span>WhatsApp Us</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}
