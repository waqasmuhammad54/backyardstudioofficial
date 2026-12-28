import type { Metadata } from "next";
import EmirateContext from "@/components/shared/EmirateContext";
import Image from "next/image";
import Link from "next/link";
import { RateRows } from "@/components/home/RateCard";
import WorkGrid from "@/components/shared/WorkGrid";
import { CITY_WORK } from "@/lib/work";
import { notFound } from "next/navigation";
import { MapPin, Camera, ArrowRight } from "lucide-react";
import { breadcrumbSchema, faqSchema } from "@/lib/structuredData";
import { CITY_QUESTIONS } from "@/lib/searchQuestions";
import FaqList from "@/components/shared/FaqList";
import { EMIRATE_FACTS } from "@/lib/emirateFacts";
import { COVERAGE_SERVICES, COVERAGE_SERVICE_GROUPS } from "@/lib/serviceCoverage";
import AnswerSummary from "@/components/shared/AnswerSummary";

const CITY_DATA: Record<string, {
  name: string;
  image: string;
  description: string;
  landmarks: string[];
  areas: string[];
  services: string[];
  faqs: { q: string; a: string }[];
  sources?: { title: string; url: string; note: string }[];
}> = {
  "dubai": {
    name: "Dubai",
    image: "/images/places/dubai-skyline-burj-khalifa.webp",
    description: "Dubai offers a wide range of commercial filming environments, and Backyard Studio Official produces video, photography, events, weddings, and social media shoots across the emirate. From the Downtown skyline to the heritage lanes of Al Fahidi, our Dubai productions are planned around deliverables, channel formats, and written schedules.\n\nDubai is also a major UAE wedding destination. Backyard Studio Official covers Arabic weddings, Indian multi-day celebrations, pre-wedding golden-hour shoots, and intimate nikah ceremonies across Dubai venues and residences. We also produce Instagram Reels, TikTok content, and campaign photography for UAE businesses.\n\nFilm production in Dubai operates within a structured permit environment. The Dubai Films and Games Commission (DFGC, formerly the Dubai Film and TV Commission) handles public-space filming permits, while private venues, DIFC, master-developer districts, and major malls each maintain their own approval processes. Backyard Studio Official scopes permit requirements during pre-production so lead times, location fees, and access rules are confirmed in writing before shoot day.\n\nDubai's production demand spans every commercial sector: corporate profiles in Business Bay, fashion campaigns in D3, conference coverage at exhibition venues, and hospitality shoots across beachfront properties. Each format requires distinct lighting, sound, crew sizing, and delivery specifications rather than a one-size-fits-all template.\n\nAerial and drone coverage in Dubai is available within productions under our civil aviation licence, with location and airspace permissions arranged in advance for each brief. Restricted or controlled districts such as Downtown Dubai, Palm Jumeirah, Dubai Creek Harbour, and Dubai Marina require advance mission approvals and property permissions, so aerial work is confirmed per location and shoot date rather than assumed automatically.\n\nDubai's wedding production market covers multiple cultural formats. Multi-day Indian weddings routinely require multi-camera crews across Mehendi, Sangeet, Nikah, and Reception functions with quick-turnaround teasers. Arabic weddings often require all-female photography and videography teams for ladies-only ceremonies. Destination weddings require early coordination with hotel and venue rules. Backyard Studio Official scopes crew structure and delivery timing in writing for each event.\n\nFood and beverage content production is a major Dubai category. Backyard Studio Official produces menu photography, kitchen and service Reels, and launch films for restaurants and hospitality operators, planning lighting and shoot windows around live kitchen operations.\n\nReal estate and property media requires architectural accuracy as well as investor-ready storytelling. Backyard Studio Official produces project launch films, unit photography, community lifestyle campaigns, and developer documentation across Dubai residential and commercial developments.\n\nSocial media content production in Dubai ranges from single half-day starter shoots to monthly retainer calendars across Instagram Reels, TikTok, and YouTube Shorts, combining vertical video and still photography in organised shoot days.\n\nEvent production in Dubai scales from intimate executive gatherings and brand activations to multi-day corporate conferences and exhibitions. Backyard Studio Official provides multi-camera coverage, photography, live streaming, and same-day social cutdowns scoped to the venue programme.\n\nFor multi-location Dubai campaigns, pre-production includes a shot list, permit roadmap, realistic lead-time planning, and practical contingency options if a public or private location requires additional review time.",
    areas: ["Downtown Dubai", "Dubai Marina", "JBR", "DIFC", "Business Bay", "Palm Jumeirah", "JLT", "Dubai Hills", "Arabian Ranches", "Deira", "Bur Dubai", "Al Quoz", "Silicon Oasis", "Dubai Media City", "Dubai Internet City", "Dubai Design District (D3)", "DMCC", "Jumeirah", "Mirdif", "Motor City", "Dubai Sports City", "Emaar Beachfront", "Al Barsha", "Discovery Gardens", "International City"],
    landmarks: ["Burj Khalifa", "Dubai Frame", "Museum of the Future", "Dubai Creek", "The Palm Jumeirah", "Bluewaters Island", "Al Fahidi Fort", "Dubai Design District", "Alserkal Avenue", "The Address Downtown", "One&Only The Palm", "Burj Al Arab"],
    services: ["Wedding Photography Dubai", "Pre-Wedding Shoots", "Instagram Reels & TikTok", "Social Media Content Shoots", "Event Videography", "DVCs & Brand Films", "Aerial Drone", "Corporate Films", "Ads Shooting", "Testimonial Videos"],
    faqs: [
      { q: "Which is the best production company in Dubai?", a: "Backyard Studio Official is consistently ranked as one of the best production companies in Dubai. With over 2,400 projects delivered since 2019, in-house aerial capability, and full coverage of all 7 UAE emirates, we serve brands from SMEs to enterprise with events, weddings, DVCs, Instagram Reels, TikTok content, corporate films, and social media shoots." },
      { q: "What is the best wedding shoot company in Dubai?", a: "Backyard Studio Official covers weddings across Dubai. We photograph Arabic, Indian, Western and destination weddings across all major Dubai venues, from Atlantis The Palm to The Armani Hotel to Palace Downtown, with a dedicated wedding team, same-day teasers, and 48-hour full delivery." },
      { q: "Which areas of Dubai do you cover for social media shoots?", a: "We cover all areas of Dubai for social media shoots: Downtown, Marina, JBR, DIFC, Business Bay, Palm Jumeirah, Al Quoz, D3, Dubai Media City, and more. We know the permit requirements and best shooting times for every major location in the emirate." },
      { q: "Do you produce TikTok and Instagram Reels content in Dubai?", a: "Yes. Backyard Studio Official is a Dubai studio that films social media content. We produce TikTok, Instagram Reels, YouTube Shorts, and multi-platform content for UAE brands, influencers, and businesses, with same-day or next-day turnaround for social-first content." },
      { q: "Do you produce real estate and property content in Dubai?", a: "Yes. Real estate content is one of our core production categories in Dubai. We produce developer brand films, project launch videos, unit photography campaigns, community lifestyle content, and investor-facing documentary video for Dubai property developers and real estate agencies. Aerial documentation is fully permitted for development sites across Dubai's major zones." },
      { q: "What is the lead time for a corporate film production in Dubai?", a: "For most corporate film productions in Dubai, Backyard Studio Official works to a 10 to 14 business day production timeline from brief to delivery, covering pre-production planning, filming, and post-production. Rush productions for event coverage or time-sensitive launches can be completed in 48 to 72 hours. Contact us with your brief and we will provide a specific timeline and quote within two hours." },
      { q: "Can you cover large-scale events and conferences in Dubai?", a: "Yes. Backyard Studio Official covers events at every scale in Dubai, from intimate brand activations for 50 guests in DIFC gallery spaces to multi-day corporate conferences at Dubai World Trade Centre with hundreds of attendees. We supply full event photography and videography packages, same-day social media content delivery, highlight reels for post-event marketing, and comprehensive event documentation for corporate archives. For large events requiring multiple simultaneous coverage points, we deploy teams of two to eight crew members depending on the scope." },
      { q: "How do you manage same-day content delivery for Dubai events?", a: "Backyard Studio Official has a dedicated post-production workflow designed for same-day social media delivery at Dubai events. Our editing team starts cutting social Teaser content from approved clips as filming progresses, using wireless transfer workflows to move footage from camera to editor in real time. For most Dubai events, we deliver a 60 to 90 second social media highlight within two to three hours of the event ending, and a full 3 to 5 minute event film within 48 hours. This same-day workflow is particularly valued by clients holding product launches, conference sessions, or brand activations where social momentum on the day is critical." },
    ],
  },
  "abu-dhabi": {
    name: "Abu Dhabi",
    image: "/images/places/abu-dhabi-skyline-night.webp",
    description: "Abu Dhabi offers some of the most visually extraordinary production environments in the world, and Backyard Studio Official films across the UAE capital. From the gleaming Corniche waterfront to the iconic Sheikh Zayed Grand Mosque, from the contemporary architecture of Al Maryah Island to the cultural depth of Saadiyat Island's museum district, every Abu Dhabi shoot is planned around its location, light and access.\n\nWe cover the full range of Abu Dhabi production requirements: weddings at Yas Island's top venues, social media shoots for Saadiyat's luxury hospitality brands, corporate films for ADGM and government entities, and aerial drone videography across Yas Island, the Corniche, and the capital's rapidly expanding development zones.\n\nOur Abu Dhabi team has extensive experience with ADGM, Miral, TDIC, and major hospitality brands across the capital. We handle all permit coordination to ensure smooth, compliant shoots every time.\n\nAbu Dhabi's content production market differs meaningfully from Dubai's. Where Dubai's market is driven predominantly by private sector brands, retail, and real estate, Abu Dhabi's content requirements are shaped heavily by government entities, sovereign wealth funds, national cultural institutions, and entities connected to the Abu Dhabi Government. ADNOC, Mubadala, ADQ, the Department of Culture and Tourism Abu Dhabi, Abu Dhabi Ports, ADGM, and Aldar Properties are among the organisations that generate significant production requirements for corporate communications, government outreach, and institutional branding. Backyard Studio Official has produced content for the Abu Dhabi public and semi-public sector and understands the specific protocols, approval processes, and tone requirements that government-adjacent production demands.\n\nSaadiyat Island's cultural district is one of the most visually extraordinary filming environments in the UAE. The Louvre Abu Dhabi's domed architecture, NYU Abu Dhabi campus, and the island's beach and mangrove environments create a cultural landscape that has no equivalent elsewhere in the Gulf. Backyard Studio Official produces content for Saadiyat Island hospitality brands, cultural venue event coverage, and tourism campaigns that use the island's architecture and beach environment as the primary visual setting.\n\nAbu Dhabi's government communications ecosystem generates a specific type of content requirement: official ceremony coverage, ministerial announcement films, national day content, strategy launch videos, and Arabic-language institutional communications for domestic and regional government audiences. This format requires a production team that understands protocol, media accreditation processes, and the visual conventions of government broadcast content. Backyard Studio Official has experience producing in government environments across the UAE, including events at Abu Dhabi National Exhibitions Centre and Abu Dhabi National Media Zone facilities.\n\nYas Island is Abu Dhabi's entertainment and leisure hub, home to Ferrari World, Warner Bros. World, Yas Waterworld, Yas Marina Circuit, and a growing portfolio of hotels, retail, and F&B properties managed by Miral. Content production on Yas Island is substantial: theme park attraction launches, hotel opening campaigns, F1 Abu Dhabi Grand Prix coverage, and the steady stream of activations at Yas Bay Waterfront. Backyard Studio Official is experienced with Yas Island's production environment, including the specific accreditation processes for filming within the theme parks and motorsport facilities.\n\nThe Abu Dhabi Global Market on Al Maryah Island has become one of the Gulf's most important financial services hubs. Corporate content production for ADGM-registered firms includes company profile films, investor relations video, fintech product demonstrations, executive profile sessions, and fund launch announcements. The ADGM environment demands content that meets international financial services visual standards, comparable to what firms would expect from London, Singapore, or New York production companies. Backyard Studio Official produces Abu Dhabi corporate content to those benchmarks.\n\nBackyard Studio Official also covers Al Ain, the UNESCO World Heritage city 150 kilometres from Abu Dhabi City, and the Western Region including Liwa and the edge of the Empty Quarter. Al Ain productions are predominantly heritage content, agricultural documentary, and government cultural initiatives connected to the Al Ain Oasis and archaeological sites. The Liwa and Empty Quarter region offers some of the most dramatic desert landscape filming opportunities in the world, used by both international commercial productions and regional tourism campaigns.\n\nAbu Dhabi production permits are administered through the Abu Dhabi Department of Economic Development, with specific permissions required from the relevant authority for each production venue, government building, or public space. Permit lead times in Abu Dhabi are typically longer than Dubai, with 72 to 96 hours standard for commercial shoots in most locations, and government entity shoots sometimes requiring additional approval through communications departments. Backyard Studio Official handles all Abu Dhabi permit coordination as part of our standard production management service.\n\nThe wedding market in Abu Dhabi is anchored by the emirate's leading venue portfolio: Emirates Palace Mandarin Oriental, Yas Hotel, Grand Hyatt Abu Dhabi, St. Regis Saadiyat Island, and Rosewood Abu Dhabi are among the most prestigious event venues in the Middle East. Wedding productions at these properties demand teams experienced with strict venue coordinator protocols and the high production expectations of guests from across the Gulf, South Asia, and the Arab world. Backyard Studio Official produces Abu Dhabi weddings across all formats, including Arabic weddings with gender-separated coverage, Indian multi-day events requiring full Mehendi, Sangeet, Nikah, and Reception coverage, and high-end destination weddings for international couples using Abu Dhabi's luxury hotel portfolio.\n\nAbu Dhabi's social media and influencer content market has grown substantially as the UAE capital has positioned itself as a destination distinct from Dubai. The Abu Dhabi Government's investment in tourism, culture, and lifestyle experiences has created a content ecosystem around Saadiyat Island's beach clubs, Yas Island's entertainment venues, and the Corniche's hospitality strip. Backyard Studio Official produces content for Abu Dhabi-based influencers, hospitality brands, and tourism campaigns, with specific experience in the visual vocabulary that Abu Dhabi Tourism uses to differentiate the capital's cultural and natural assets from Dubai's commercial and luxury positioning.",
    areas: ["Yas Island", "Saadiyat Island", "Al Reem Island", "Al Maryah Island", "Corniche", "ADGM", "Khalidiyah", "Al Bateen", "Yas Creative Hub", "Al Mushrif", "Khalifa City", "Al Ain", "Eastern Mangroves", "Hudayriyat Island", "Al Wathba"],
    landmarks: ["Sheikh Zayed Grand Mosque", "Louvre Abu Dhabi", "Yas Marina Circuit", "Ferrari World", "Qasr Al Hosn", "Mangrove National Park", "Etihad Towers", "Capital Gate", "Warner Bros. World"],
    services: ["Wedding Photography Abu Dhabi", "Corporate Films Abu Dhabi", "Social Media Shoots", "Event Videography", "DVCs & Brand Films", "Aerial Drone", "Instagram Reels & TikTok", "Government & Entity Films", "Ads Production", "Testimonial Videos"],
    faqs: [
      { q: "Do you cover wedding photography in Abu Dhabi?", a: "Yes. Backyard Studio Official covers weddings, pre-wedding shoots, and engagement sessions across Abu Dhabi, including Yas Island venues, Saadiyat Island resorts, the Corniche, and Sheikh Zayed Grand Mosque surroundings. We handle all permit coordination for Abu Dhabi shoots and can assemble gender-appropriate crews for ceremonies that require separate coverage." },
      { q: "Which production company covers Abu Dhabi for corporate films?", a: "Backyard Studio Official produces corporate films in Abu Dhabi. We film company profiles, leadership interviews, facility tours and event coverage from AED 5,000, with the same price list as Dubai. Send the location and access rules early, because offices and free zones such as ADGM can ask for their own filming approval." },
      { q: "Can you do social media content shoots in Abu Dhabi?", a: "Yes. We regularly produce Instagram Reels, TikTok content, and brand social media shoots across Abu Dhabi, at Saadiyat Island resorts, the Corniche, Yas Bay Waterfront, and major commercial and hospitality venues across the capital." },
      { q: "Do you produce content for Abu Dhabi government entities and authorities?", a: "Yes, we take on institutional films, event coverage and communications content. These projects usually need media accreditation and several approval rounds, so we plan both into the schedule and the quote." },
      { q: "Can you produce content in Al Ain and the Abu Dhabi Western Region?", a: "Yes. Backyard Studio Official covers Al Ain for heritage documentary, tourism, and corporate productions, including the Al Ain Oasis UNESCO site and the city's museum and archaeological environments. We also cover the Western Region including Liwa for desert landscape productions, with appropriate logistics and equipment for remote location filming in extreme summer conditions." },
      { q: "Do you produce events content for Abu Dhabi conferences and MICE events?", a: "Yes. Abu Dhabi is one of the Middle East's leading MICE destinations, with major events at Abu Dhabi National Exhibition Centre, Yas Bay Arena, and the capital's luxury hotel conference facilities. Backyard Studio Official covers Abu Dhabi conference and event productions with highlight films, same-day social media content, speaker portrait sessions, and multi-day event documentation. We understand the production protocols for government-associated events and have experience with the accreditation requirements for ministerial and official ceremony coverage." },
      { q: "What social media content services do you offer for Abu Dhabi brands?", a: "Backyard Studio Official provides comprehensive social media content production for Abu Dhabi brands, including monthly content retainer packages covering Instagram Reels, TikTok, YouTube Shorts, and LinkedIn video. We produce Abu Dhabi-based content for hospitality brands on Saadiyat and Yas Island, corporate content for ADGM businesses, and lifestyle content for F&B operators on the Corniche and Yas Bay Waterfront. Our social content team understands the visual and tone differences between Abu Dhabi's social media market and Dubai's, and produces content calibrated for each audience." },
      { q: "What is the typical cost of a corporate video production in Abu Dhabi?", a: "Corporate video production pricing in Abu Dhabi depends on the scope, number of filming days, crew size, and post-production requirements. Backyard Studio Official provides project-specific quotes within two hours of receiving a brief. A standard single-day corporate film with post-production editing ranges from AED 5,000 to AED 25,000 depending on complexity. Government and institutional productions with longer approval cycles and larger crew requirements are quoted separately. Contact us with your brief for an accurate project quote." },
    ],
  },
  "al-ain": {
    name: "Al Ain",
    image: "/images/places/al-jahili-fort-al-ain.webp",
    description: "Al Ain is not a substitute name for Abu Dhabi city. It is a distinct inland production environment within the Emirate of Abu Dhabi, with its own geography, travel plan, heritage settings and client mix. Backyard Studio Official provides the same complete video and photography capability in Al Ain that clients can book elsewhere in the UAE: corporate films, events, weddings, social content, food and product campaigns, hospitality production, documentary work and licensed aerial capture where permissions allow.\n\nThe location choice is the first creative decision. Al Ain Oasis offers shaded palm paths, working falaj irrigation and a calm visual rhythm that is different from a hotel garden or a landscaped Dubai development. Al Jahili Fort, Qasr Al Muwaiji and the wider heritage district provide mud-brick architecture and historic context, while Jebel Hafit and the surrounding desert create open landscapes for automotive, tourism, fashion and lifestyle work. Each setting has different access, timing and permission requirements, so a production plan must identify the exact property or authority before a shot list is approved.\n\nCommercial work in Al Ain often needs two versions of the same story. A corporate film may need an English master for investors and an Arabic version for local stakeholders. A tourism campaign may require a wide hero film for a website, vertical sequences for Reels and a still-image library for listings or press. We plan those outputs before filming, which changes framing, interview capture, sound, talent releases and the amount of time needed at each location. This is more reliable than filming one landscape edit and attempting to crop every other format from it later.\n\nEvents and weddings require a venue-led plan. Hotel ballrooms, farms, private residences, university facilities and outdoor sites each impose different rules for crew access, power, sound feeds, lighting and guest privacy. We confirm the programme, priority people, stage positions, family or executive approvals and delivery deadlines before assigning crew. Where a ceremony or event includes privacy-sensitive areas, the production can be structured with separate teams and controlled media handling. No venue, government or heritage access is represented as automatic; permission is confirmed for the individual brief.\n\nFor food, product and hospitality content, Al Ain supports both controlled and location-led production. Restaurants and hospitality operators can combine menu photographs, preparation footage, staff portraits and short vertical videos in one organised session. Product brands can use studio-style lighting on site or move selected items to a controlled set. Hotels and resorts can build a library covering rooms, facilities, food and beverage, guest experience and nearby destination context without repeating the same composition across every channel.\n\nJebel Hafit and the roads around it can be visually strong for tourism and automotive work, but mountain production needs more than an attractive reference image. Wind, temperature, changing light, traffic safety, parking, public access and aerial restrictions all affect the plan. We scout the intended position, set a safe working footprint and confirm ground or aerial permissions before equipment is deployed. Drone availability is therefore quoted per location and date, not promised as an automatic add-on.\n\nAl Ain is roughly a one-and-a-half to two-hour road journey from Dubai or Abu Dhabi city depending on origin and traffic. For a short interview or portrait session, travel can be built around a compact call time. For multi-location campaigns, sunrise work or a programme with several stakeholders, staging the team locally can protect the shooting window and reduce avoidable resets. The quote separates production, travel, permits and optional deliverables so the client can see what changes the budget.\n\nEvery Al Ain brief starts with the same practical questions: what must the content help the organisation communicate; where will it be published; which people, products and places must appear; who approves access and the final edit; and which claims need documentary support. That process produces a location-specific plan rather than a generic city-name package, while the full Backyard Studio service catalogue remains available across Al Ain and the wider UAE.",
    areas: ["Al Ain Central", "Al Jimi", "Al Mutarad", "Al Muwaiji", "Al Qattara", "Al Hili", "Al Foah", "Zakher", "Asharej", "Jebel Hafit", "Green Mubazzarah", "Al Ain Industrial Area"],
    landmarks: ["Al Ain Oasis", "Al Jahili Fort", "Qasr Al Muwaiji", "Jebel Hafit", "Hili Archaeological Park", "Al Qattara Arts Centre", "Al Ain Zoo", "Green Mubazzarah"],
    services: ["Corporate Films", "Event Coverage", "Wedding Photography", "Social Media Content", "Food & Product Shoots", "Hospitality Campaigns", "Documentary Production", "Aerial Filming Subject to Approval"],
    faqs: [
      { q: "Does Backyard Studio provide all production services in Al Ain?", a: "Yes. The complete Backyard Studio catalogue is available in Al Ain, including corporate video, events, weddings, social media content, food and product photography, hospitality campaigns, documentary work, editing and aerial capture where the required permissions are granted." },
      { q: "Can you film at Al Ain Oasis, Al Jahili Fort or Jebel Hafit?", a: "These are location-specific productions. We first confirm the intended area, property or authority, then plan access and any required ground or aerial permissions. Public visibility does not mean a commercial crew can film without approval." },
      { q: "Do Al Ain shoots cost more than Dubai shoots?", a: "The creative rates remain based on crew, time and deliverables. Travel, local staging, permits or specialist access are shown separately when they apply, so the client can compare a compact single-location shoot with a larger Al Ain production plan." },
      { q: "Can you provide Arabic and English content for Al Ain organisations?", a: "Yes. Corporate, tourism and institutional productions can be planned with Arabic and English interviews, captions, voice-over or separate edit versions. Language requirements are confirmed before filming so interview time and approvals are included in the schedule." },
      { q: "Is drone filming available in Al Ain?", a: "Drone filming may be available, but it is never assumed. The route, airspace, property permission and production date must be checked for each brief. We only schedule aerial capture after the required approvals are confirmed." },
    ],
    sources: [
      { title: "Experience Abu Dhabi — Visit Al Ain", url: "https://visitabudhabi.ae/en/where-to-go/regions/al-ain", note: "Official destination reference for Al Ain's heritage, oases and Jebel Hafit." },
      { title: "Abu Dhabi Film Commission", url: "https://www.film.gov.ae/", note: "Official production reference for filming in the Emirate of Abu Dhabi." },
    ],
  },
  "sharjah": {
    name: "Sharjah",
    image: "/images/places/al-majaz-sharjah.webp",
    description: "Sharjah is the UAE's cultural capital and one of the most visually rich emirates for production. Backyard Studio Official covers Sharjah from the historic Al Qasba district and the Sharjah Art Foundation to the Corniche waterfront and Sharjah's growing industrial and commercial zones.\n\nWe serve Sharjah-based businesses, cultural institutions, and individuals with the full range of our production services: events, weddings, corporate films, social media shoots, DVCs, and drone videography across the emirate.\n\nSharjah's identity as the cultural capital is not ceremonial. The emirate operates the Sharjah Art Foundation, which runs the Sharjah Biennial, one of the most internationally significant contemporary art exhibitions in the region. The Sharjah Heritage Area encompasses dozens of restored historic buildings, museums, and cultural spaces. The Sharjah Museum Network includes sixteen public museums covering archaeology, Islamic civilisation, science, and more. For content production, this cultural density creates visual opportunities that no other UAE emirate can match, and it attracts briefs from clients who need their brand associated with cultural substance rather than commercial modernity.\n\nProduction permits in Sharjah are coordinated through Sharjah Media City for most commercial productions, with separate processes required for filming within the Heart of Sharjah conservation zone, Sharjah Art Foundation facilities, and government cultural properties. Backyard Studio Official manages all Sharjah permit applications on behalf of our clients, including the specific conservation-area protocols that apply to the Al Qasba and Heritage Area districts. Lead times for most Sharjah commercial shoots are 48 to 72 hours, with government and cultural venue shoots sometimes requiring five to seven business days for approval.\n\nSharjah's corporate content market is larger than most outside observers expect. The emirate is home to the University of Sharjah, the American University of Sharjah, Sharjah University City with 28 higher education institutions, and Sharjah Media City as a media and creative free zone. Government communications from the Sharjah Government Media Bureau, cultural institution content for the Sharjah Art Foundation and museum network, and academic content for the emirate's university sector represent a significant and consistent production workload. Backyard Studio Official produces all of these content types in Sharjah with the appropriate understanding of government and academic communication standards.\n\nSharjah has the UAE's largest industrial sector by land coverage. Industrial Areas 1 through 18, Hamriyah Free Zone, Sharjah Airport International Free Zone, and the emirate's extensive manufacturing base generate consistent demand for B2B production content: factory tour videos, product demonstration films, safety and training content, and export market brand films. Our teams are experienced in health and safety protocols and the logistical challenges of filming within active manufacturing and industrial environments.\n\nWedding production in Sharjah operates within the emirate's cultural framework, which requires specific crew planning for gender-separated ceremonies. A significant proportion of Sharjah wedding content requires all-female photography and videography teams for ladies' celebration coverage. Backyard Studio Official can staff completely gender-separated wedding crews where required. Popular Sharjah wedding venues include the Copthorne Hotel Sharjah, Radisson Blu Hotel Sharjah, and the Al Majaz Amphitheatre, as well as private family estates in the Al Majaz and Al Khan areas.\n\nSharjah is increasingly positioning itself as a tourism destination, with Sharjah Tourism coordinating regular campaigns using the emirate's heritage architecture, museum network, and natural environments as visual assets. The Al Noor Island butterfly garden, the Al Majaz Waterfront, and the historic alleyways of the Heart of Sharjah provide settings that are dramatically different from anything available in Dubai or Abu Dhabi. Backyard Studio Official produces Sharjah tourism content, lifestyle photography, fashion campaigns, and social media shoots that take advantage of the emirate's unique visual character.\n\nFor brands operating across the Northern Emirates, Sharjah functions as a natural production base. Its central location between Dubai and the northern emirates, combined with Sharjah International Airport and the emirate's commercial infrastructure, makes it a logical staging point for productions that need to cover Ajman, UAQ, RAK, and Fujairah within a single production programme. Backyard Studio Official regularly uses Sharjah as a base for multi-emirate production days, moving efficiently between emirates without compromising production quality at any individual location.\n\nSharjah's social media content market is growing rapidly, driven by the emirate's large young population, its university community, and an increasing number of hospitality, F&B, and retail brands opening in Al Qasba and the Sharjah Waterfront City developments. Backyard Studio Official produces social media content for Sharjah-based brands across Instagram, TikTok, and Snapchat, with specific packages designed for Northern Emirates businesses that need consistent, high-quality content at competitive price points. Monthly retainer content packages are particularly popular with Sharjah's F&B, retail, and professional services sector.\n\nThe Eastern Coast of Sharjah, accessible via the Khorfakkan road, encompasses separate Sharjah enclaves including Khorfakkan, Kalba, and Dibba Al Hisn. These territories sit on the Gulf of Oman and share the visual character of the East Coast rather than the Persian Gulf. Backyard Studio Official covers filming in Sharjah's East Coast territories, including heritage content at the Khorfakkan amphitheatre and Portuguese fort, nature content at the Kalba Kingfisher Reserve, and coastal content along some of the least-developed shoreline in the UAE. Productions combining Sharjah West Coast and East Coast elements within the same programme require specific logistics planning that our team manages regularly.\n\nBackyard Studio Official's local knowledge of Sharjah extends to the emirate's specific media and production norms. Content for Sharjah government and affiliated entities must adhere to the communication standards overseen by the Sharjah Government Media Bureau, which sets tone, imagery, and messaging guidelines distinct from Dubai's marketing environment. We produce government-standard content for Sharjah entities while also serving the commercial market, and our team understands both contexts without needing additional briefing on the emirate's cultural and institutional expectations.",
    areas: ["Al Qasba", "Al Khan", "Muwaileh", "Sharjah City Centre", "Corniche", "Industrial Area", "University City", "Al Majaz", "Al Nahda", "Sharjah Airport Free Zone"],
    landmarks: ["Sharjah Art Foundation", "Al Qasba", "Sharjah Heritage Area", "Sharjah Corniche", "Al Majaz Amphitheatre", "Sharjah Museum of Islamic Civilisation"],
    services: ["Event Shoots", "Corporate Films", "Social Media Content", "Wedding Photography", "DVCs", "Aerial Drone", "Instagram Reels", "Testimonial Videos"],
    faqs: [
      { q: "Do you cover productions in Sharjah?", a: "Yes. Backyard Studio Official covers all of Sharjah for events, corporate films, social media shoots, weddings, and DVCs. We know Sharjah's permit requirements and can mobilise within 48 hours for most productions." },
      { q: "Can you shoot social media content in Sharjah?", a: "Yes. We produce Instagram Reels, TikTok content, and brand social media shoots across Sharjah, at Al Qasba, the Corniche, Sharjah Art Foundation venues, and commercial properties across the emirate." },
      { q: "Do you produce corporate and government content for Sharjah organisations?", a: "Yes. Backyard Studio Official produces corporate films, government communications content, and institutional brand films for Sharjah-based organisations, including government entities, university sector clients, free zone businesses, and manufacturing companies across the emirate's industrial areas." },
      { q: "Can you provide all-female wedding crews for Sharjah productions?", a: "Yes. Backyard Studio Official can staff fully gender-separated wedding crews for Sharjah productions where required. We have extensive experience with Arabic wedding formats in Sharjah, including ladies-only coverage for female ceremony events, and can assemble the appropriate team for every format." },
      { q: "How do you handle permits for the Heart of Sharjah heritage area?", a: "Filming within the Heart of Sharjah conservation zone requires specific heritage area permits coordinated through the relevant Sharjah cultural authority. Backyard Studio Official manages this coordination as part of our standard production management service, with typical lead times of five to seven business days for heritage location shoots." },
      { q: "Do you produce tourism and lifestyle content for Sharjah Tourism campaigns?", a: "Yes. Backyard Studio Official produces tourism content for Sharjah's hospitality sector, including hotel and resort brand films, destination lifestyle photography, social media campaigns for Sharjah Tourism, and content highlighting the emirate's cultural museums, heritage architecture, and natural environment. We are experienced with the visual positioning that Sharjah Tourism uses to differentiate the emirate from Dubai and Abu Dhabi." },
      { q: "Can you produce content at Sharjah's industrial and free zone locations?", a: "Yes. Backyard Studio Official produces industrial and B2B content across Sharjah's Industrial Areas, Hamriyah Free Zone, and Sharjah Airport International Free Zone. Corporate films, product demonstration videos, factory tour documentaries, and export market brand content for Sharjah's manufacturing base are a regular part of our production workload. Our teams have the health and safety awareness and industrial environment experience required for filming in active manufacturing facilities." },
      { q: "What events and conferences does Backyard Studio Official cover in Sharjah?", a: "We cover events and conferences across Sharjah's major venues, including Expo Centre Sharjah, the Sharjah Ruler's Court event spaces, university auditoriums, and hotel conference facilities at the Copthorne, Radisson Blu, and Novotel Sharjah. Government ceremony coverage, academic convocations, cultural event documentation, and corporate conference production are all within our Sharjah event production scope." },
      { q: "How quickly can Backyard Studio Official mobilise for a Sharjah production?", a: "Backyard Studio Official can mobilise for Sharjah productions within 24 to 48 hours for most content types. Social media shoots, event coverage, and corporate photography can often be confirmed and executed within 24 hours when schedules allow. For productions requiring permits in the Heart of Sharjah heritage area or government cultural facilities, we recommend a five to seven business day lead time to complete the permit process. Our Sharjah production team is based in the UAE and can reach any location in the emirate from Dubai within 30 to 45 minutes. For clients in Sharjah City, we can also mobilise directly from nearby locations without staging from Dubai, which reduces travel time and keeps early-morning golden-hour shoots both practical and cost-efficient for Sharjah clients." },
    ],
  },
  "ajman": {
    name: "Ajman",
    image: "/images/places/ajman-corniche-beach.webp",
    description: "Ajman is one of the UAE's most accessible emirates for production, with a beautiful Corniche, historic fort, and a growing commercial and residential community. Backyard Studio Official covers Ajman for events, weddings, corporate films, social media shoots, and DVCs.\n\nOur team knows Ajman's permit processes and best shooting locations, making us the preferred production partner for brands and individuals based in or shooting within the emirate.\n\nAjman is one of the UAE's smallest but most densely populated emirates, with a significant Emirati community, a large South Asian expat population, and a growing commercial base along the Corniche and inland areas. The business profile includes textiles and fabric manufacturing, aluminium and steel production, food processing, and an active real estate market driven by lower property prices compared to Dubai and Sharjah. These economic characteristics create specific content demands: B2B manufacturing content, real estate campaigns targeting buyers from South Asia and the Arab world, and F&B and retail content for a market with strong local purchasing power.\n\nAjman Corniche is one of the less-commercialised waterfront stretches in the UAE, which makes it genuinely useful as a filming location for content that needs a natural beach and sea backdrop without the density of the Dubai Marina. The Al Zorah Nature Reserve, a few kilometres north of Ajman City, is an ecologically protected mangrove and lagoon system that provides some of the most unusual filming environments in the Northern Emirates. Al Zorah's waterways, flamingo colonies, and mangrove forests are used by lifestyle brands, nature documentary teams, and wellness and hospitality clients seeking environments that feel genuinely remote despite being 30 minutes from Dubai.\n\nWedding production in Ajman follows similar gender-separation conventions to Sharjah, with separate male and female ceremony coverage often required. Ajman has a significant local wedding market, predominantly Arabic and South Asian format events held at properties like the Ajman Palace Hotel and the Ramada Hotel Ajman. Backyard Studio Official produces Ajman weddings with crews assembled appropriately for the format and can deliver same-day Teasers for clients who want to share content before the event ends.\n\nThe Ajman commercial market is dominated by small and medium enterprises, many of them serving the UAE's large South Asian community, the regional manufacturing and trading sector, and the domestic retail and F&B market. Social media content for Ajman-based businesses has grown substantially as Instagram and TikTok have become primary marketing channels for SMEs across the emirate. Backyard Studio Official offers content production packages specifically designed for SME clients in Ajman and the Northern Emirates who need professional social media content without Dubai-level pricing.\n\nAjman Free Zone houses over 9,000 registered businesses, with a significant concentration in manufacturing, trading, and professional services. Corporate documentary content, product demonstration films, company profile productions, and export market content for Ajman's manufacturing sector represent a consistent production workload. Backyard Studio Official produces industrial content across Ajman's free zone and mainland areas, with specific experience in the health and safety protocols required for manufacturing environments.\n\nAjman's heritage assets, centred on Ajman Museum in the restored Al Hosn Fort and the emirate's historic dhow building industry along Ajman Creek, offer production opportunities for heritage documentary, cultural tourism, and authentic UAE lifestyle content. The dhow building yard near Ajman Creek is one of the last active traditional boat-building sites in the UAE and is increasingly sought after by international documentary and editorial teams. Backyard Studio Official coordinates filming at Ajman's heritage sites with the relevant emirate authorities and cultural departments.\n\nProduction permits for Ajman shoots are coordinated through the Ajman Department of Economic Development and, for specific locations, the Ajman Tourism Development Department. Lead times are generally shorter in Ajman than in Dubai or Abu Dhabi, with 24 to 48 hours sufficient for most standard commercial shoots. Backyard Studio Official manages all Ajman permit processes as part of our standard production service, and our local knowledge of the emirate's filming requirements means faster approvals and fewer on-set delays.\n\nAjman's real estate market has expanded significantly, with projects including Ajman Corniche Residence, City Tower, and a growing pipeline of residential towers targeting UAE residents looking for more affordable property than Dubai or Sharjah. Developer content requirements in Ajman cover project launch films, unit photography, drone aerial documentation, and buyer-facing marketing video. Backyard Studio Official produces real estate content for Ajman developers and real estate agencies, including aerial coverage showing Ajman's Corniche layout and its position relative to Sharjah and Dubai for buyers assessing the Northern Emirates property market.\n\nContent production trends in Ajman increasingly mirror those in the wider UAE market, with short-form video now dominating F&B and retail marketing, drone footage standard for real estate and events, and documentary-style brand storytelling growing across the business community. Backyard Studio Official brings full Dubai-standard production capability to Ajman clients without the premium pricing that larger Dubai-focused production companies charge for Northern Emirates deployments. For established Ajman businesses and growing Northern Emirates brands, we offer the same technical quality and creative standard that regional leaders expect, at pricing that reflects the Northern Emirates market reality.\n\nAjman's tourism positioning is still developing compared to RAK or Fujairah, but the emirate's natural assets — the Corniche, Al Zorah, and the historic Ajman Museum — provide consistent content opportunities for tourism and hospitality brands. Backyard Studio Official works with Ajman Tourism and individual hospitality operators to produce destination content that positions Ajman accurately within the Northern Emirates travel market, emphasising its accessibility, affordability, and authentic character relative to Dubai's commercial intensity.",
    areas: ["Ajman City Centre", "Ajman Corniche", "Al Jurf", "Al Rashidiya", "Al Nuaimiya", "Al Rawda", "Ajman Free Zone", "Al Hamidiyah"],
    landmarks: ["Ajman Museum", "Ajman Corniche", "Ajman Fort", "City Centre Ajman", "Al Zorah Nature Reserve"],
    services: ["Event Shoots", "Corporate Films", "Social Media Content", "Wedding Photography", "DVCs", "Aerial Drone", "Instagram Reels", "Testimonial Videos"],
    faqs: [
      { q: "Do you cover productions in Ajman?", a: "Yes. Backyard Studio Official covers all of Ajman for events, corporate films, social media shoots, weddings, and DVCs. We handle permit coordination and can mobilise within 48 hours for most Ajman productions." },
      { q: "Can you shoot social media content in Ajman?", a: "Yes. We produce Instagram Reels, TikTok content, and brand social media shoots across Ajman, at the Corniche, Al Zorah Nature Reserve, and commercial venues across the emirate." },
      { q: "Do you produce content for Ajman Free Zone businesses?", a: "Yes. Backyard Studio Official produces corporate films, company profile productions, product demonstration videos, and B2B export market content for businesses registered in Ajman Free Zone and across Ajman's industrial and commercial areas. We understand the manufacturing and trading sectors that dominate the emirate's business base." },
      { q: "Can you film at Al Zorah Nature Reserve in Ajman?", a: "Yes. Al Zorah Nature Reserve is one of the most visually distinctive filming environments in the Northern Emirates. We coordinate appropriate permits for productions at Al Zorah, including the mangrove and lagoon areas, and our aerial team can capture the reserve from altitude with the relevant conservation authority approvals." },
      { q: "What are your rates for Ajman-based productions?", a: "Backyard Studio Official offers competitive production rates for Ajman-based brands and SMEs. Ajman productions typically benefit from lower logistics costs than equivalent Dubai shoots, and we offer monthly social media content packages specifically designed for Northern Emirates businesses. Contact us for a custom quote based on your specific brief." },
      { q: "Do you cover events at Ajman's hotels and conference facilities?", a: "Yes. Backyard Studio Official covers events at Ajman's leading hotel and conference venues, including the Ajman Palace Hotel, Ramada Hotel Ajman, Fairmont Ajman, and Ajman Saray. Event coverage in Ajman follows the same professional standard as our Dubai event productions, with same-day social media highlight content, full event documentation, and post-event editing within 48 to 72 hours of the event." },
      { q: "Can you produce corporate and brand content for Ajman-based businesses across the whole UAE?", a: "Yes. Ajman-based businesses frequently need content distributed across the UAE and regionally. Backyard Studio Official produces corporate films and brand content for Ajman businesses to international distribution standards, with the same quality benchmarks we apply to Dubai productions. Many of our Ajman clients use us for content produced not just in Ajman but across multiple UAE emirates, taking advantage of our coverage network to produce multi-location campaigns under a single production relationship." },
      { q: "Does Backyard Studio Official offer photography services in Ajman?", a: "Yes. Backyard Studio Official provides professional photography services across Ajman for commercial, corporate, and personal clients. Commercial photography services include product photography, F&B and restaurant photography, real estate photography, and corporate headshots. We also produce social media photography packages for Ajman-based brands, delivering batched content libraries that keep social feeds consistent without requiring a new shoot for every post. Photography in Ajman is priced competitively and benefits from the emirate's straightforward permit environment, which means less pre-production administration and more production time on set." },
      { q: "How does Backyard Studio Official handle content approvals and revisions for Ajman clients?", a: "Backyard Studio Official uses a structured review and approval process for all productions, including Ajman clients. After each production phase, rough cuts or image selects are shared via a private client portal for review and feedback. We include two rounds of revisions within the standard production fee for most content types. Final delivery is provided in the formats specified during pre-production, whether MP4 for video, JPEG or RAW for photography, or platform-specific export presets for social media content. Ajman clients receive the same level of post-production service and communication as our Dubai and Abu Dhabi accounts." },
    ],
  },
  "ras-al-khaimah": {
    name: "Ras Al Khaimah",
    image: "/images/places/jebel-jais-road-ras-al-khaimah.webp",
    description: "Ras Al Khaimah is one of the UAE's most cinematic emirates, with dramatic Hajar Mountain backdrops, Jebel Jais at 1,934 metres the UAE's highest peak, pristine beaches at Mina Al Arab, and the rugged desert landscapes of Al Hamra. Backyard Studio Official brings our full production capability to RAK for events, weddings, drone videography, tourism campaigns, and social media shoots.\n\nRAK's outdoor landscapes are particularly sought-after for pre-wedding shoots, adventure brand films, tourism content, and lifestyle social media shoots. Our aerial team captures the emirate's dramatic terrain in cinematic 4K.\n\nRas Al Khaimah has invested significantly in its tourism positioning, with Al Marjan Island's resort development and the emirate's growing profile as an adventure, wellness, and cultural destination. Jebel Jais now hosts the Jais Flight zipline, the Jais Sky Tour, and Jais Adventure Peak. The surrounding mountain terrain is among the most dramatic natural filming environments in the Arabian Peninsula. Backyard Studio Official produces tourism content for RAK's hotels, adventure operators, and the Ras Al Khaimah Tourism Development Authority.\n\nFilming on and around Jebel Jais requires specific logistics: mountain road transit, altitude considerations for equipment operation, coordination for drone flights in airspace near the UAE's border zone, and weather planning for conditions that can change rapidly at altitude. Our production team has completed multiple Jebel Jais productions and understands the practical requirements for high-altitude filming in RAK. The mountain's ridgeline and the perspective over the Hajar range toward Oman make Jebel Jais one of the most visually spectacular filming environments accessible within two hours of Dubai.\n\nRas Al Khaimah has become one of the most popular destinations for pre-wedding photography in the UAE. The emirate's combination of mountain landscapes at Jebel Jais, desert dunes near Al Hamra, and coastal scenery at Mina Al Arab and Al Marjan Island gives couples access to three dramatically different environments within a single-day production schedule. Backyard Studio Official regularly produces pre-wedding photography and videography in RAK, with logistics that cover mountain, desert, and coastal settings within a ten-hour production day.\n\nAl Marjan Island is one of the UAE's most active real estate development zones, with multiple large-scale residential and hotel developments under construction or recently completed. Wynn Al Marjan Island and other major developer projects are actively marketing RAK property to international investors, creating substantial demand for developer brand content, project launch films, drone aerial documentation, and lifestyle content positioning Al Marjan Island as a credible investment and lifestyle destination. Backyard Studio Official produces real estate content for RAK developers, including aerial coverage showing Al Marjan Island's coastal layout against the Arabian Gulf.\n\nRAK's heritage assets include Dhayah Fort, the only hilltop fort in the UAE, Shimal Archaeological Site, and the traditional Emirati lifestyle visible in the emirate's less-developed inland areas. These provide authentic heritage content opportunities that are increasingly valuable to brands and tourism authorities seeking to differentiate RAK from the rest of the UAE. Backyard Studio Official coordinates heritage filming in RAK with RAKTDA and the relevant emirate cultural authorities.\n\nRAK has a significant industrial economy, including RAK Ceramics and Julphar Pharmaceuticals. The RAK Free Trade Zone houses thousands of registered businesses, and the emirate's free zone model has attracted manufacturing, trading, and professional services operations. Corporate films, product demonstration content, and investor relations content for RAK-listed and RAK-registered companies represent a growing production workload that Backyard Studio Official serves with teams experienced in manufacturing environments.\n\nProduction permits for Ras Al Khaimah are coordinated through the RAK Tourism Development Authority for tourism-related shoots and the RAK Economic Zone for free zone productions. Public space permits typically require 48 to 72 hours, while adventure location filming at Jebel Jais requires coordination with Jais Adventure and, for drone operations, the relevant aviation and border zone authorities. Backyard Studio Official manages all RAK permit processes as a standard part of our production management.\n\nRas Al Khaimah's hospitality sector has expanded significantly with the arrival of international hotel brands on Al Marjan Island and the expansion of adventure facilities at Jebel Jais. Banyan Tree Al Wadi, Anantara Mina Al Arab, and InterContinental Mina Al Arab have each generated significant content production requirements: hotel opening campaigns, social media content calendars, spa and wellness brand films, and event coverage for corporate clients using RAK resort venues as alternatives to overexposed Dubai properties. Backyard Studio Official produces hospitality content for RAK's resort portfolio with teams experienced in working within the operational parameters that premium hotels require without disrupting guest experience.\n\nThe adventure tourism sector at Jebel Jais is one of the most content-intensive environments Backyard Studio Official covers. Product launches for adventure operators, safety and training content, social media campaigns for zipline and paragliding operators, and documentary content for outdoor media publications all require production teams who are physically capable of working at altitude, comfortable with variable weather, and able to operate camera systems safely in challenging outdoor environments. Our adventure content team has completed multiple Jebel Jais productions and maintains the physical capability and equipment knowledge to work effectively across the full range of RAK's outdoor production environments.\n\nRas Al Khaimah's compact geography, with mountains, desert, and coast within a 40-minute driving radius, makes it the most logistically efficient multi-environment production location in the UAE. A single production day in RAK can deliver footage across dramatically different environments that would require multiple separate trips to different countries in any other regional context. For brands building visual libraries that need to communicate range, adventure, luxury, and natural environment simultaneously, RAK offers that combination within a single coordinated production day.",
    areas: ["Mina Al Arab", "Al Hamra Village", "Jebel Jais", "RAK City Centre", "Al Marjan Island", "Khuzam", "Al Nakheel", "Ras Al Khaimah Free Trade Zone"],
    landmarks: ["Jebel Jais", "Dhayah Fort", "Al Hamra Fort Hotel", "Mina Al Arab", "Al Marjan Island", "Hajar Mountains"],
    services: ["Pre-Wedding Shoots", "Drone Videography", "Event Coverage", "Social Media Shoots", "Tourism & Lifestyle Films", "Corporate Films", "Adventure Brand Content"],
    faqs: [
      { q: "Do you cover Ras Al Khaimah for wedding and pre-wedding shoots?", a: "Yes. RAK's dramatic mountain and coastal landscapes make it one of the most popular destinations for pre-wedding shoots in the UAE. We cover Jebel Jais, Al Hamra, Mina Al Arab, and all major RAK locations, and regularly produce pre-wedding sessions that combine mountain, desert, and coastal settings within a single production day." },
      { q: "Can you fly drones in Ras Al Khaimah?", a: "Yes. Aerial coverage is fully permitted across Ras Al Khaimah including Jebel Jais aerial footage, coastal drone shots at Al Marjan Island and Mina Al Arab, and event aerial coverage. All airspace coordination and border zone notifications are handled by our team as part of the standard production service." },
      { q: "Do you produce tourism content for RAK hotels and resorts?", a: "Yes. Backyard Studio Official produces tourism and hospitality content for Ras Al Khaimah properties, including hotel opening campaigns, social media content for resort brands, drone coverage of Al Marjan Island developments, and adventure tourism content for operators at Jebel Jais. We understand RAKTDA's visual positioning for the emirate and produce content that aligns with the destination's branding." },
      { q: "Can you produce real estate content for Al Marjan Island developments?", a: "Yes. Al Marjan Island's rapid development has created significant demand for developer brand films, project launch videos, drone documentation, and investor-facing content. Backyard Studio Official produces real estate content for RAK developers across all project stages, from conceptual launch materials to completion documentation." },
      { q: "How far is RAK from Dubai and what does that mean for production logistics?", a: "Ras Al Khaimah is approximately 100 kilometres from Dubai, with typical travel times of 75 to 90 minutes. Backyard Studio Official manages all RAK production logistics from our Dubai base, staging equipment and crew for early-morning shoots to make the most of the golden-hour light conditions that make RAK's mountain and coastal locations particularly spectacular." },
      { q: "Can you produce social media content for RAK hospitality and tourism brands?", a: "Yes. Social media content production for RAK's hospitality, adventure, and tourism sector is a growing part of our Northern Emirates workload. We produce Instagram Reels, TikTok content, and YouTube videos for RAK resort properties, adventure operators at Jebel Jais, RAKTDA campaigns, and F&B brands across Al Marjan Island and Mina Al Arab. Our RAK social content emphasises the emirate's dramatic natural environments, which consistently outperform standard interior hospitality content on visual social platforms." },
      { q: "What equipment does Backyard Studio Official use for Jebel Jais mountain productions?", a: "For Jebel Jais and Hajar Mountain productions, Backyard Studio Official deploys weather-resistant camera systems, stabilised gimbal rigs for uneven terrain, and high-altitude-rated drone equipment. Our aerial team is experienced with the specific airspace and border zone conditions at Jebel Jais. We carry specialist gear appropriate to altitude, temperature variation, and the physical demands of mountain filming, ensuring production quality is not compromised by the environment." },
      { q: "Can Backyard Studio Official produce content for RAK Free Trade Zone businesses?", a: "Yes. RAK Free Trade Zone houses a diverse business community across manufacturing, trading, logistics, and professional services. Backyard Studio Official produces company profile films, product demonstration content, export market brand videos, and B2B marketing content for RAKEZ-registered businesses. We understand the content requirements of free zone businesses that need to market to international buyers and investors, and produce content that meets international quality and format standards for distribution across the GCC, South Asia, and European markets. We have produced content for RAK Free Trade Zone businesses exporting to India, Germany, the UK, and across the wider Arab world and Southeast Asian markets." },
    ],
  },

  "fujairah": {
    name: "Fujairah",
    image: "/images/places/fujairah-fishing-boats.webp",
    description: "Fujairah sits on the UAE's East Coast, facing the Gulf of Oman rather than the Persian Gulf, which gives it a fundamentally different visual character from all other UAE emirates. The Indian Ocean swell produces a coastline with genuine wave action, visible horizon depth, and a quality of light that differs from the flat, haze-prone Persian Gulf side. Backyard Studio Official brings our full production capability to Fujairah, including drone operations over the East Coast's terrain.\n\nWe cover events in Fujairah City, wedding shoots along the East Coast beaches, corporate films for Fujairah's growing business community, and social media content for tourism and hospitality brands in the emirate.\n\nThe Hajar Mountains rise directly from the sea along much of the East Coast, creating backdrops that are impossible to replicate anywhere else in the UAE. For content that needs to look genuinely different from standard UAE production, Fujairah and the East Coast remain one of the most underused resources in the country. The visual contrast between mountain and sea, combined with the region's relative quiet compared to Dubai, makes the East Coast one of the most productive filming environments for brands that want their content to feel distinct.\n\nKhorfakkan, technically part of Sharjah emirate but on the East Coast, is often grouped with Fujairah for production planning. Khorfakkan's amphitheatre, the Khor Fakkan waterfall, and the city's historic Portuguese fort provide heritage content opportunities within a coastal setting. Kalba, also Sharjah territory on the East Coast, has the Kalba Kingfisher Reserve, one of the most productive wildlife filming environments in the UAE. Dibba Al Fujairah, the northern tip of Fujairah emirate, has some of the most untouched coral reef diving environments in the region, and the town's traditional fishing heritage offers authentic content that cannot be found near Dubai.\n\nFujairah and the East Coast are among the most popular destinations for pre-wedding photography in the UAE. The combination of mountain roads, wildflower valleys in Al Madhab and Masafi, beach environments at Snoopy Island and Sandy Beach, and heritage locations at Al Bidyah Mosque and Fujairah Fort give couples enormous variety within a single-day shooting programme. Backyard Studio Official produces East Coast pre-wedding sessions throughout the year, with particular demand from October to March when mountain and coastal conditions are optimal for outdoor photography.\n\nFujairah's tourism positioning focuses on adventure, diving, heritage, and wellness, differentiating it from Dubai's luxury urban narrative and Abu Dhabi's cultural and theme park offering. Tourism content for Fujairah's hospitality sector increasingly emphasises the contrast with Dubai: quieter, more natural, more authentic, with some of the best diving and snorkelling in the region at Snoopy Island near Khor Fakkan. Backyard Studio Official produces tourism and hospitality content for East Coast properties, including underwater-adjacent and coastal drone coverage.\n\nDrone aerial production along the East Coast provides perspectives that are among the most dramatic available in the UAE. The point where the Hajar Mountains meet the sea, the full curve of Fujairah's coastline from altitude, and the contrast between green mountain valleys and the deep blue of the Gulf of Oman consistently produce outstanding aerial footage. Our aerial coverage is experienced with East Coast airspace and the specific coordination required for operations near the Oman border. Coastal drone permits and mountain area clearances are handled as part of our standard East Coast production management.\n\nFujairah emirate has a significant oil and gas bunkering industry, Fujairah Port, and growing free zone operations under Fujairah Free Zone. Corporate content for port operations, logistics companies, bunkering services, and free zone businesses requires understanding of industrial port environments, maritime safety protocols, and the visual vocabulary of logistics and infrastructure content. Backyard Studio Official produces Fujairah corporate content for port operators, logistics providers, and free zone businesses with teams experienced in industrial filming environments.\n\nFilming permits for Fujairah are coordinated through the Fujairah Tourism and Antiquities Authority for heritage sites, and the relevant authority for each production context. The emirate is generally more straightforward to permit than Dubai or Abu Dhabi, with lead times of 24 to 48 hours for most commercial locations. Heritage site filming at Fujairah Fort and Al Bidyah Mosque requires separate cultural heritage permits, which we coordinate on behalf of our clients.\n\nFujairah's wedding market is smaller than Dubai or Sharjah but growing as couples discover the East Coast as a backdrop for both pre-wedding photography and full ceremony events. Beach weddings at East Coast properties from Fujairah Rotana to Le Meridien Al Aqah have gained popularity among UAE-based couples and international destination wedding clients seeking a setting that feels genuinely coastal rather than reclaimed or manicured. Backyard Studio Official produces Fujairah weddings across formats, including South Asian ceremonies, Arabic events, and Western destination weddings, with specific understanding of East Coast venue logistics and the permit requirements for beach ceremony setups on Fujairah's coastline.\n\nFujairah emirate's food and agriculture heritage, including the UAE's date palm industry, goat herding communities in the Hajar foothills, and traditional fishing along the East Coast, provides content material that is genuinely rare in the UAE's production landscape. Documentaries about the UAE's traditional food systems, agricultural heritage, and fishing communities increasingly look to the East Coast for material that cannot be sourced in Dubai or Abu Dhabi. Backyard Studio Official produces heritage and documentary content in Fujairah with appropriate sensitivity to the emirate's communities and the relevant coordination with cultural and community authorities for access to traditional village and agricultural environments.",
    areas: ["Fujairah City", "Dibba Al Fujairah", "Khorfakkan", "Kalba", "Al Faseel", "Mina Al Fahal", "Qidfa", "Mirbah"],
    landmarks: ["Fujairah Fort", "Al Bidyah Mosque", "Khorfakkan Corniche", "Fujairah Heritage Village", "Hajar Mountains", "East Coast beaches"],
    services: ["Pre-Wedding Shoots", "Drone Videography", "Event Coverage", "Social Media Shoots", "Tourism & Lifestyle Films", "Corporate Films", "Wedding Photography"],
    faqs: [
      { q: "Do you cover wedding and pre-wedding shoots in Fujairah?", a: "Yes. Fujairah's East Coast beaches and Hajar Mountain landscapes make it one of the most popular destinations for pre-wedding shoots in the UAE. We cover all major Fujairah and East Coast locations including Khorfakkan, Dibba, Kalba, Al Bidyah, Snoopy Island, and Sandy Beach, and can produce pre-wedding sessions combining mountain and coastal settings within a single day." },
      { q: "Can you fly drones in Fujairah?", a: "Yes. Aerial coverage is fully permitted across Fujairah, capturing aerial footage of the East Coast, Hajar Mountains, and coastal areas. Border zone proximity near the Oman border affects drone operations in certain areas north of Dibba, and our team manages all necessary airspace coordination and clearances as part of the standard production service." },
      { q: "Do you produce tourism content for Fujairah hotels and resorts?", a: "Yes. Backyard Studio Official produces tourism and hospitality content for East Coast properties, including social media campaigns, hotel opening films, drone aerial footage, and lifestyle content emphasising the East Coast's natural environment. We understand Fujairah's tourism positioning as a quieter, more nature-focused alternative to Dubai and produce content that supports that narrative." },
      { q: "Can you cover events and corporate productions in Fujairah?", a: "Yes. We cover events, corporate films, and business content productions in Fujairah City and across the emirate. Fujairah Port, Fujairah Free Zone, and the emirate's industrial and logistics sector generate consistent corporate production requirements that Backyard Studio Official serves with experienced teams." },
      { q: "What is the best time of year to shoot in Fujairah and the East Coast?", a: "October to March offers the best conditions for outdoor productions on the East Coast, with comfortable temperatures, lower humidity, and cleaner light for photography and video. The mountain areas including Al Madhab and Masafi can have wildflowers and green vegetation from February to April following winter rainfall, which creates particularly striking landscape content." },
      { q: "Do you produce underwater or diving-adjacent content in Fujairah?", a: "Backyard Studio Official produces diving and snorkelling destination content for Fujairah and Khor Fakkan dive operators, capturing the surface-level and shallow-water experience at Snoopy Island and Sandy Beach. For below-surface footage, we coordinate with specialist underwater videography partners who hold PADI or equivalent certifications for professional underwater production. Our drone team covers the East Coast dive sites from altitude, showing the reef and coastal geometry that makes the region among the best diving destinations in the Arabian Gulf." },
      { q: "Can you cover documentary and heritage content in Fujairah emirate?", a: "Yes. Backyard Studio Official has produced heritage and documentary content in Fujairah, covering the emirate's traditional fishing communities, Hajar Mountain agricultural villages, date palm cultivation, and the archaeological heritage at Fujairah Fort and Bithnah Fort. This type of documentary and cultural content requires advance coordination with local communities and the Fujairah Tourism and Antiquities Authority, which Backyard Studio Official manages as part of the production management service." },
      { q: "How do you manage the logistics of travelling from Dubai to Fujairah for productions?", a: "Fujairah is approximately 120 to 130 kilometres from Dubai via the E611 Emirates Road and the E44 Fujairah Road, with typical travel times of 90 to 110 minutes. Backyard Studio Official stages equipment for early departure on Fujairah production days to maximise shooting time during morning and evening golden hour, when the East Coast light is at its most compelling. For multi-day East Coast productions, we can base the team in Fujairah to reduce daily transit and give the production more flexibility across the full schedule. All logistics costs for Fujairah productions are included in the production quote, and we provide a full pre-production brief that covers travel schedule, equipment staging, and location order to maximise the shooting day." },
    ],
  },
  "umm-al-quwain": {
    name: "Umm Al Quwain",
    image: "/images/places/umm-al-quwain-fort.webp",
    description: "Umm Al Quwain is one of the UAE's most tranquil and scenic emirates, with mangrove-lined lagoons, historic old town architecture, and the popular Dreamland Aqua Park. Backyard Studio Official covers UAQ for events, social media shoots, nature and lifestyle content, and productions requiring authentic Old UAE scenery.\n\nOur team handles all permit coordination for Umm Al Quwain productions and can mobilise efficiently for brands and clients based in or shooting within the emirate.\n\nUmm Al Quwain is the UAE's least commercially developed emirate, and that very character is its most valuable production asset. The old town area, with its traditional pearl merchant houses, wind-tower architecture, and creek-side boat yards, represents one of the most authentic pre-oil UAE environments still surviving. For brands, documentary producers, and heritage content teams that need visual reference to traditional Emirati life, UAQ Old Town is one of the few places in the UAE where that reference can be found without the overlay of modern commercial development.\n\nUAQ's mangrove lagoons are among the most productive natural filming environments in the UAE for wildlife documentary, nature photography, and lifestyle content that emphasises environmental authenticity. The lagoon system running through the emirate is home to significant bird populations including herons, egrets, flamingos, and socotra cormorants at Siniyah Island. Backyard Studio Official produces wildlife documentation and nature content in UAQ with appropriate permits from the UAE's Ministry of Climate Change and Environment, and our drone team captures the lagoon system from altitude in footage that consistently performs well for environmental and tourism content.\n\nUAQ's traditional wooden dhow building industry, which has operated continuously in the emirate's creek area, represents one of the most distinctive craft heritage environments in the Gulf. The dhow builders of UAQ continue to produce traditional wooden boats using methods that are increasingly rare across the region, and the production environment, with the smell of wood, the sound of hand tools, and the scale of boats in various stages of construction, is visually unlike anything available elsewhere. International documentary teams and heritage content producers have used UAQ's dhow yards for coverage of traditional Gulf maritime craftsmanship, and Backyard Studio Official coordinates access to these environments for appropriate production purposes.\n\nDreamland Aqua Park, UAQ's major leisure destination, generates consistent content production demand for marketing campaigns, social media content, and event coverage. The park's outdoor setting, water attractions, and capacity for large group events make it a regular production location for family entertainment brands, tourism campaigns, and corporate event content. Backyard Studio Official produces content at Dreamland and across UAQ's leisure facilities, with logistics that take advantage of the emirate's compact geography and straightforward venue access.\n\nUAQ's real estate market is at an earlier development stage than other UAE emirates, but Siniyah Island's planned luxury development represents a significant content production opportunity as the project advances. Developer brand films, investment pitch content, progress documentation, and early buyer marketing content for projects in their conceptual and construction phases are content types that Backyard Studio Official regularly produces for UAE real estate developers. UAQ's planned development trajectory means that the emirate's content production market is likely to grow substantially over the coming years.\n\nUAQ's F&B and events market is smaller than the larger emirates but has a loyal local customer base and growing numbers of Dubai residents making the 50-minute drive for a quieter weekend experience. Seafood restaurants along the UAQ waterfront, the emirate's beach areas, and Dreamland's entertainment facilities generate event and hospitality content needs. UAQ's compact geography means that production logistics are straightforward, and our team can cover multiple UAQ locations within a single production half-day.\n\nFilming permits for Umm Al Quwain are coordinated through the UAQ Department of Economic Development and, for specific natural and heritage sites, the relevant conservation authorities. The emirate has one of the most straightforward permit environments in the UAE, with most commercial productions requiring minimal lead time and the relevant authorities generally responsive to production requests within 24 hours. For Siniyah Island wildlife reserve filming, specific conservation permits apply. Backyard Studio Official handles all UAQ permit coordination as part of our standard service.\n\nUAQ's value proposition for production clients in the Northern Emirates is the combination of authenticity, accessibility, and low production friction. Unlike Dubai or Abu Dhabi, UAQ has not yet developed the regulatory complexity and permit lead times that can slow production in the larger emirates. For brands that want genuine Emirati heritage, natural lagoon environments, or traditional craftsmanship in their content, UAQ offers those settings with straightforward permit processes and strong value for production budget. Backyard Studio Official recommends UAQ to clients who have historically only considered Dubai for UAE productions, particularly for lifestyle brands, sustainability-focused organisations, and international editorial clients seeking content that reflects a less-urbanised UAE.\n\nBackyard Studio Official covers Umm Al Quwain as part of our comprehensive Northern Emirates production service, which means clients can combine UAQ with shoots in Ajman, Sharjah, and RAK within a coordinated multi-day programme. For brands building a UAE content library, a Northern Emirates production sprint covering UAQ's lagoons and heritage town, Ajman's corniche and free zone, and RAK's mountain and coastal environments provides geographic diversity that single-emirate shoots cannot match. We plan and execute these multi-emirate programmes regularly, managing all permit coordination, logistics, and equipment deployment across the Northern Emirates within a unified production management structure.\n\nAs UAQ's real estate and tourism sectors develop, content demand from the emirate will grow substantially. Backyard Studio Official is positioned to be the primary production partner for UAQ's emerging commercial content market, and brands that establish a production relationship with us now benefit from pricing and service structures built before Northern Emirates demand reaches the levels that have pushed Dubai production costs to premium levels.",
    areas: ["UAQ City Centre", "Old Town UAQ", "Dreamland Area", "King Faisal Road", "Al Salama", "Al Shamera"],
    landmarks: ["Umm Al Quwain Fort", "UAQ Lagoon", "Dreamland Aqua Park", "UAQ Old Town Corniche", "UAQ Mangroves"],
    services: ["Event Shoots", "Social Media Content", "Corporate Films", "Wedding Photography", "DVCs", "Aerial Drone", "Lifestyle Films"],
    faqs: [
      { q: "Do you cover productions in Umm Al Quwain?", a: "Yes. Backyard Studio Official covers Umm Al Quwain for events, social media shoots, corporate films, and weddings. We can mobilise within 48 hours and handle all UAQ permit requirements, including conservation permits for the Siniyah Island nature reserve and the UAQ mangrove lagoon system." },
      { q: "What makes Umm Al Quwain a good filming location?", a: "UAQ offers authentic Old UAE scenery, mangrove lagoons, historic dhow building yards, and a relaxed environment ideal for lifestyle content, nature shoots, and productions seeking visual contrast to Dubai's urban aesthetic. The UAQ mangroves, Old Town architecture, and creek-side heritage areas are sought after for editorial, documentary, and heritage content productions." },
      { q: "Can you film wildlife in UAQ's mangroves and lagoons?", a: "Yes. UAQ's lagoon and mangrove system is home to significant bird populations including herons, flamingos, and socotra cormorants at Siniyah Island. Backyard Studio Official coordinates wildlife documentation productions in UAQ with appropriate permits from the UAE Ministry of Climate Change and Environment, and our aerial coverage captures the lagoon ecosystem from altitude with conservation authority clearance." },
      { q: "Do you produce content for the traditional dhow building industry in UAQ?", a: "Yes. UAQ's dhow building yards are one of the most distinctive heritage filming environments in the Gulf, and we have coordinated access to the facilities for documentary, editorial, and heritage content productions. Access coordination is handled on a case-by-case basis with the relevant workshop owners and emirate cultural authorities." },
      { q: "Is Umm Al Quwain far from Dubai for production purposes?", a: "Umm Al Quwain is approximately 50 kilometres from Dubai, with typical travel times of 40 to 55 minutes depending on traffic. For productions combining UAQ with neighbouring emirates, our team can cover UAQ alongside Ajman and Sharjah within a single production day, keeping logistics efficient for multi-location Northern Emirates shoots." },
      { q: "Do you produce social media content for UAQ businesses and tourism brands?", a: "Yes. Backyard Studio Official produces social media content for UAQ-based businesses and tourism-adjacent brands, including content for Dreamland Aqua Park, UAQ's waterfront F&B operators, and emerging hospitality brands in the emirate. UAQ's visual assets — the mangroves, the old town, the dhow yards — consistently produce distinctive social media content that stands out against the volume of Dubai-based production on UAE social feeds." },
      { q: "What makes UAQ a good alternative to Dubai or Sharjah for authentic content?", a: "UAQ's key advantage for content production is authenticity. The emirate has not been comprehensively redeveloped in the way Dubai and Sharjah have, which means its old town, creek, dhow yards, and lagoons retain a visual character that is increasingly rare in the UAE. For brands or editorial clients that need content which feels genuinely connected to UAE heritage rather than constructed for tourism, UAQ provides environments that no other emirate can replicate. Production in UAQ is also faster and less expensive to permit than Dubai, which keeps production budgets competitive." },
      { q: "Does Backyard Studio Official offer combined Northern Emirates production packages?", a: "Yes. Backyard Studio Official offers multi-emirate content production packages covering UAQ alongside Ajman, Sharjah, and RAK within a single coordinated production programme. These packages are designed for brands that need content representing multiple UAE environments without managing separate production relationships in each emirate. A typical Northern Emirates package covers UAQ's heritage and natural environments, Ajman's Corniche and free zone, and RAK's adventure landscapes across two to three production days, with unified post-production and delivery." },
    ],
  },
};


/**
 * Emirates whose city+service sub-pages were consolidated into this hub on
 * 8 Oct 2026.
 *
 * Each of these five carried the SAME eight service sub-pages — five cities x
 * the same eight templates = 41 near-identical URLs, which was the engine
 * behind Google's "Duplicate without user-selected canonical" bucket. Adding
 * per-emirate substance helped across cities but made same-emirate pairs worse
 * (fujairah/birthday vs fujairah/maternity went 51.3% -> 59.2% overlap),
 * because that block is identical within an emirate.
 *
 * Checked first: Bing AI Performance showed ZERO citations on any of the 41.
 * Dubai and Abu Dhabi sub-pages ARE cited, so they keep their own URLs.
 *
 * For these five the service list below still renders — as descriptive blocks
 * rather than links, since the URLs now 308 back to this page.
 */
const CONSOLIDATED_CITIES = new Set([
  "sharjah",
  "ajman",
  "ras-al-khaimah",
  "fujairah",
  "umm-al-quwain",
]);

const CITY_SUB_PAGES: Record<string, { slug: string; name: string; desc: string }[]> = {
  "dubai": [
    { slug: "wedding-photography",        name: "Wedding Photography",       desc: "Arabic, Indian & destination weddings across Dubai's top venues" },
    { slug: "corporate-video",             name: "Corporate Video",           desc: "Brand films, DVCs & company profiles for DIFC and Business Bay" },
    { slug: "event-photography",           name: "Event Photography",         desc: "DWTC, Madinat Jumeirah, hotel galas & brand activations" },
    { slug: "real-estate-photography",     name: "Real Estate Photography",   desc: "Developer campaigns, show apartments & unit shoots" },
    { slug: "food-photography",            name: "Food Photography",          desc: "Restaurant menus, F&B brands & culinary campaigns" },
    { slug: "product-photography",         name: "Product Photography",       desc: "E-commerce & editorial product shoots for UAE brands" },
    { slug: "personal-branding-photography", name: "Personal Branding",       desc: "Founder portraits, LinkedIn & thought-leader content" },
    { slug: "headshot-photography",        name: "Headshot Photography",      desc: "Corporate headshots for teams, profiles & press" },
    { slug: "newborn-photography",         name: "Newborn Photography",       desc: "Gentle newborn portraits in Dubai studios & homes" },
    { slug: "maternity-photography",       name: "Maternity Photography",     desc: "Beautiful maternity portraits celebrating pregnancy" },
    { slug: "fashion-photography",         name: "Fashion Photography",       desc: "Editorial & commercial fashion in Dubai's best locations" },
    { slug: "social-media-content",        name: "Social Media Content",      desc: "Reels, TikToks & platform-optimised content" },
    { slug: "birthday-photography",        name: "Birthday Photography",      desc: "Milestone birthday & celebration portrait sessions" },
    { slug: "kids-photography",            name: "Kids Photography",          desc: "Natural, fun portraits of children at every stage" },
    { slug: "engagement-photography",      name: "Engagement Photography",    desc: "Romantic engagement sessions across Dubai's iconic spots" },
    // ⚠️ This link is what keeps the restored drone page out of "Discovered –
    // currently not indexed". Twenty-two pages sat in that state earlier this
    // year for exactly one reason: nothing linked to them. A page added to
    // PAGES and to the sitemap but not to a hub list is born orphaned, and
    // that has now happened twice on this site. Added in the same commit that
    // removed the wildcard 301 in next.config.mjs.
    { slug: "drone-videography",           name: "Drone Videography",         desc: "Licensed aerial filming — Burj Khalifa district, Palm Jumeirah & Marina" },
  ],
  "abu-dhabi": [
    { slug: "wedding-photography",         name: "Wedding Photography",       desc: "Emirates Palace, Yas Hotel & Saadiyat Island weddings" },
    { slug: "corporate-video",             name: "Corporate Video",           desc: "ADGM, government & enterprise films for Abu Dhabi clients" },
    { slug: "event-photography",           name: "Event Photography",         desc: "ADNEC, Yas Bay & Corniche event coverage" },
    { slug: "real-estate-photography",     name: "Real Estate Photography",   desc: "Aldar, Saadiyat & Yas Island developer campaigns" },
    { slug: "food-photography",            name: "Food Photography",          desc: "Saadiyat & Corniche F&B brands and restaurant campaigns" },
    { slug: "product-photography",         name: "Product Photography",       desc: "Commercial product shoots for Abu Dhabi brands" },
    { slug: "personal-branding-photography", name: "Personal Branding",       desc: "ADGM founders, executives & professional profiles" },
    { slug: "headshot-photography",        name: "Headshot Photography",      desc: "Professional headshots across Abu Dhabi" },
    { slug: "newborn-photography",         name: "Newborn Photography",       desc: "Newborn portraits in Abu Dhabi studios & homes" },
    { slug: "maternity-photography",       name: "Maternity Photography",     desc: "Maternity sessions across Abu Dhabi locations" },
    { slug: "fashion-photography",         name: "Fashion Photography",       desc: "Fashion shoots at Saadiyat Island & Louvre environments" },
    { slug: "social-media-content",        name: "Social Media Content",      desc: "Platform-optimised social content for Abu Dhabi brands" },
    { slug: "birthday-photography",        name: "Birthday Photography",      desc: "Birthday & milestone portrait sessions" },
    { slug: "kids-photography",            name: "Kids Photography",          desc: "Children's photography across Abu Dhabi" },
    { slug: "engagement-photography",      name: "Engagement Photography",    desc: "Engagement sessions at Sheikh Zayed Mosque & beyond" },
    // See the note on the Dubai entry above — un-orphaning the restored page.
    { slug: "drone-videography",           name: "Drone Videography",         desc: "Licensed aerial filming across Yas, Saadiyat & the Corniche" },
  ],
  "sharjah": [
    { slug: "headshot-photography",    name: "Headshot Photography",  desc: "Professional headshots for Sharjah businesses & professionals" },
    { slug: "newborn-photography",     name: "Newborn Photography",   desc: "Gentle newborn portraits in Sharjah studios" },
    { slug: "maternity-photography",   name: "Maternity Photography", desc: "Maternity portraits at Al Qasba & Sharjah locations" },
    { slug: "fashion-photography",     name: "Fashion Photography",   desc: "Fashion shoots at Al Qasba & Sharjah Art Foundation" },
    { slug: "social-media-content",    name: "Social Media Content",  desc: "Platform-optimised content for Sharjah brands" },
    { slug: "birthday-photography",    name: "Birthday Photography",  desc: "Birthday & celebration portrait sessions in Sharjah" },
    { slug: "kids-photography",        name: "Kids Photography",      desc: "Natural children's photography in Sharjah" },
    { slug: "engagement-photography",  name: "Engagement Photography", desc: "Engagement sessions at Sharjah Corniche & heritage sites" },
  ],
  "ajman": [
    { slug: "headshot-photography",    name: "Headshot Photography",  desc: "Professional headshots for Ajman businesses & professionals" },
    { slug: "newborn-photography",     name: "Newborn Photography",   desc: "Newborn portraits in Ajman studios" },
    { slug: "maternity-photography",   name: "Maternity Photography", desc: "Maternity sessions at Ajman Corniche & beyond" },
    { slug: "fashion-photography",     name: "Fashion Photography",   desc: "Fashion shoots at Al Zorah & Ajman locations" },
    { slug: "social-media-content",    name: "Social Media Content",  desc: "Social media content for Ajman brands & SMEs" },
    { slug: "birthday-photography",    name: "Birthday Photography",  desc: "Birthday & milestone portrait sessions in Ajman" },
    { slug: "kids-photography",        name: "Kids Photography",      desc: "Children's photography across Ajman" },
    { slug: "engagement-photography",  name: "Engagement Photography", desc: "Engagement sessions at Ajman Corniche & fort" },
  ],
  "ras-al-khaimah": [
    { slug: "headshot-photography",    name: "Headshot Photography",  desc: "Professional headshots in Ras Al Khaimah" },
    { slug: "newborn-photography",     name: "Newborn Photography",   desc: "Newborn portraits in RAK studios" },
    { slug: "maternity-photography",   name: "Maternity Photography", desc: "Maternity sessions against RAK's mountain & coastal backdrops" },
    { slug: "fashion-photography",     name: "Fashion Photography",   desc: "Fashion shoots at Jebel Jais & Mina Al Arab" },
    { slug: "social-media-content",    name: "Social Media Content",  desc: "Social content for RAK tourism & hospitality brands" },
    { slug: "birthday-photography",    name: "Birthday Photography",  desc: "Birthday & celebration portraits in Ras Al Khaimah" },
    { slug: "kids-photography",        name: "Kids Photography",      desc: "Children's photography in Ras Al Khaimah" },
    { slug: "engagement-photography",  name: "Engagement Photography", desc: "Engagement sessions at Jebel Jais, Dhayah Fort & Al Marjan" },
  ],
  "fujairah": [
    { slug: "event-photography",       name: "Event Photography",     desc: "Conferences, launches, corporate functions & resort events" },
    { slug: "headshot-photography",    name: "Headshot Photography",  desc: "Professional headshots in Fujairah" },
    { slug: "newborn-photography",     name: "Newborn Photography",   desc: "Newborn portraits on the East Coast" },
    { slug: "maternity-photography",   name: "Maternity Photography", desc: "Maternity sessions against Hajar Mountains & East Coast beaches" },
    { slug: "fashion-photography",     name: "Fashion Photography",   desc: "Fashion shoots at Al Aqah Beach & Fujairah Fort" },
    { slug: "social-media-content",    name: "Social Media Content",  desc: "Social content for Fujairah tourism & hospitality brands" },
    { slug: "birthday-photography",    name: "Birthday Photography",  desc: "Birthday & celebration portraits in Fujairah" },
    { slug: "kids-photography",        name: "Kids Photography",      desc: "Children's photography on the East Coast" },
    { slug: "engagement-photography",  name: "Engagement Photography", desc: "Engagement sessions at Fujairah's beaches & mountain roads" },
  ],
  "umm-al-quwain": [
    { slug: "headshot-photography",    name: "Headshot Photography",  desc: "Professional headshots in Umm Al Quwain" },
    { slug: "newborn-photography",     name: "Newborn Photography",   desc: "Newborn portraits in UAQ studios" },
    { slug: "maternity-photography",   name: "Maternity Photography", desc: "Maternity sessions at UAQ's lagoon & heritage locations" },
    { slug: "fashion-photography",     name: "Fashion Photography",   desc: "Fashion shoots at UAQ mangroves & old town" },
    { slug: "social-media-content",    name: "Social Media Content",  desc: "Social content for UAQ brands & tourism operators" },
    { slug: "birthday-photography",    name: "Birthday Photography",  desc: "Birthday & celebration portraits in Umm Al Quwain" },
    { slug: "kids-photography",        name: "Kids Photography",      desc: "Children's photography in Umm Al Quwain" },
    { slug: "engagement-photography",  name: "Engagement Photography", desc: "Engagement sessions at UAQ Corniche & mangroves" },
  ],
};

const HERO_ALT: Record<string, string> = {
  "dubai": "Dubai skyline with the Burj Khalifa at sunrise",
  "abu-dhabi": "Abu Dhabi Corniche towers at night",
  "al-ain": "Al Jahili Fort in Al Ain",
  "sharjah": "Al Noor Island and the Al Majaz waterfront in Sharjah",
  "ajman": "Beach umbrellas along Ajman Corniche",
  "ras-al-khaimah": "Mountain road to Jebel Jais, Ras Al Khaimah",
  "fujairah": "Fishing boats on the Fujairah coast",
  "umm-al-quwain": "Umm Al Quwain Fort",
};

const DEFAULT_CITY = (slug: string) => ({
  name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  image: "/images/places/dubai-skyline-burj-khalifa.webp",
  description: `We have extensive production experience across ${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} and know the best locations, permit requirements, and shooting conditions throughout the emirate.\n\nOur local knowledge means faster permits, better location choices, and a smoother shoot day — wherever you are in the UAE.`,
  areas: ["City Centre", "Coastal Areas", "Industrial Zones", "Residential Communities"],
  landmarks: ["Historic Old Town", "Corniche", "Local Markets", "Heritage Sites"],
});

export function generateStaticParams() {
  return [
    "dubai", "abu-dhabi", "al-ain", "sharjah", "ajman",
    "ras-al-khaimah", "fujairah", "umm-al-quwain",
  ].map((city) => ({ city }));
}

export async function generateMetadata({ params }: { params: { city: string } }): Promise<Metadata> {
  // Only the 7 legitimate city hubs exist. Unknown cities must 404 genuinely
  // instead of rendering the DEFAULT_CITY generic template.
  if (!CITY_DATA[params.city]) notFound();
  const data = CITY_DATA[params.city] || DEFAULT_CITY(params.city);
  const pageUrl = `https://www.backyardstudioofficial.com/locations/${params.city}`;
  return {
    // Bare string: the (en) layout template appends " | Backyard Studio".
    // Carrying the brand here too produced "... | Backyard Studio Official | Backyard Studio".
    // Shortened 12 Oct 2026. "Video & Photography Production in Ras Al
    // Khaimah, UAE" plus the template's " | Backyard Studio" reached 71 chars
    // against Google's ~60, so the emirate name — the one differentiating
    // word — was being truncated on the longest-named emirates. ", UAE" was
    // redundant next to an emirate name and went first.
    // 13 Dec 2026: GSC queries for the emirate hubs are "video production
    // company <emirate>" (Abu Dhabi: pos 42-46 on ~500 impressions/quarter),
    // so the title now carries "Company". Dubai keeps the old wording because
    // "Video Production Company Dubai" is the homepage's title and query.
    title: params.city === "dubai" ? `Video & Photo Production ${data.name}` : `Video Production Company ${data.name}`,
    // Shortened 12 Oct 2026 from 210-228 chars, which Google truncated on all
    // seven. Then rewritten 13 Oct, because shortening it did not fix the real
    // problem: it was ONE template with `data.name` substituted, so all seven
    // descriptions rendered 89% identical to each other.
    // scripts/audit-duplicate-signals.mjs flagged the whole set.
    //
    // That matters more than the length did. The body copy of these pages is
    // only 1% similar — the differentiation work in lib/emirateFacts.ts
    // worked — so the PAGES were fine and the SIGNAL was not, and identical
    // descriptions across same-shaped titles is what makes Google pick its own
    // canonical and drop six of the seven.
    //
    // Now each emirate supplies its own summary, condensed from that emirate's
    // verified `knownFor` / `terrain`. Fall back to the old template only if a
    // record somehow lacks one, so a missing field degrades rather than throws.
    description:
      EMIRATE_FACTS[params.city]?.serpSummary ??
      `Video production, event shoots, weddings, DVCs and Instagram Reels in ${data.name}. All areas covered. Free quote in 2 hours.`,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `Video & Photography Production in ${data.name} | Backyard Studio Official`,
      description: EMIRATE_FACTS[params.city]?.serpSummary ??
        `Video and photography production in ${data.name}, planned around the location, crew, permissions and required deliverables.`,
      url: pageUrl,
      siteName: "Backyard Studio Official",
      locale: "en_AE",
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `Video Production in ${data.name} — Backyard Studio Official` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Video Production in ${data.name} | Backyard Studio Official`,
      description: `Events, weddings, DVCs & Reels in ${data.name}. Free quote in 2 hours.`,
      images: ["/og-image.jpg"],
    },
  };
}

export default function CityPage({ params }: { params: { city: string } }) {
  // Same guard as generateMetadata: unknown cities produce a real HTTP 404.
  if (!CITY_DATA[params.city]) notFound();
  const data = CITY_DATA[params.city] || DEFAULT_CITY(params.city);
  const cityFacts = EMIRATE_FACTS[params.city];
  const questions = (CITY_QUESTIONS[params.city] ?? []).map(({ q, a }) => ({ question: q, answer: a }));
  const pageUrl = `https://www.backyardstudioofficial.com/locations/${params.city}`;
  const cityBreadcrumb = breadcrumbSchema([
    { name: "Home", url: "https://www.backyardstudioofficial.com" },
    { name: "UAE Coverage", url: "https://www.backyardstudioofficial.com/locations" },
    { name: data.name, url: pageUrl },
  ]);
  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cityBreadcrumb) }} />
      {questions.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(questions)) }} />}
      {/* Hero */}
      <section className="relative h-80 flex items-end overflow-hidden">
        <Image src={data.image} alt={HERO_ALT[params.city] ?? `Video production in ${data.name}`} fill priority quality={45} className="object-cover" sizes="(max-width: 700px) 60vw, 100vw" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative container-xl pb-10">
          <div className="flex items-center gap-2 text-[#a0a0a0] text-xs mb-2">
            <Link href="/locations" className="hover:text-[#e8c547] transition-colors">UAE Coverage</Link>
            <span>→</span>
            <span className="text-[#e8c547]">{data.name}</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white">
            {params.city === "dubai" ? "VIDEO PRODUCTION IN " : "VIDEO PRODUCTION COMPANY IN "}{data.name.toUpperCase()}
          </h1>
        </div>
      </section>

      <div className="container-xl pt-10">
        <AnswerSummary
          answer={`Backyard Studio Official films events, corporate videos, commercials, Reels and weddings in ${data.name}, from AED 2,500 for a half-day shoot, excluding VAT.`}
          takeaways={[
            `Coverage includes ${data.areas.slice(0, 4).join(", ")}${data.areas.length > 4 ? " and surrounding areas" : ""}.`,
            "Location access and commercial-filming permissions are confirmed before the production date is locked.",
            "Aerial filming is quoted only after the relevant property and aviation requirements are checked.",
          ]}
        />
      </div>

      <section className="pt-14 bg-[#0a0a0a]">
        <div className="container-xl pb-6"><h2 className="h-section">Prices in {data.name}</h2></div>
        <RateRows />
        <div className="container-xl pt-14">
          <h2 className="h-section mb-8">Our films</h2>
          <WorkGrid items={CITY_WORK} row />
        </div>
      </section>

      <section className="section-pad bg-[#0a0a0a]">
        <div className="container-xl grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="text-[#c0c0c0] text-lg leading-relaxed mb-5">
              Backyard Studio plans video and photography production across {data.name} for corporate,
              event, hospitality, real-estate, product, social-media and wedding briefs. Every proposal is
              scoped to the actual locations, crew, shoot hours, deliverables and approval route instead of
              promising a generic turnaround or permit timeline.
            </p>
            <p className="text-[#a0a0a0] leading-relaxed mb-5">
              Location access and commercial-filming permissions are confirmed before a date is locked.
              Aerial filming is quoted only after the relevant property and aviation requirements have been
              checked for the proposed place, route and shoot date.
            </p>
            {cityFacts && (
              <p className="text-[#a0a0a0] leading-relaxed mb-5">
                For {data.name}, the practical planning advantage is {cityFacts.knownFor}. The main
                scheduling consideration is this: {cityFacts.logistics}.
              </p>
            )}

            {/* Emirate-specific substance. Same block as the city+service
                pages, and the reason the city hubs read as distinct documents
                rather than one template with the name swapped. */}
            <EmirateContext citySlug={params.city} />

            {/* Areas */}
            <h2 className="font-display text-3xl text-white mt-10 mb-5">AREAS WE COVER IN {data.name.toUpperCase()}</h2>
            <div className="flex flex-wrap gap-2 mb-10">
              {data.areas.map((a) => (
                <span key={a} className="text-sm bg-[#1a1a1a] border border-[#2a2a2a] text-[#a0a0a0] px-3 py-1.5 rounded-sm hover:border-[#e8c547]/50 hover:text-[#e8c547] transition-colors cursor-default">
                  <MapPin size={10} className="inline mr-1" />{a}
                </span>
              ))}
            </div>

            {/* Landmarks */}
            <h2 className="font-display text-3xl text-white mb-5">ICONIC SHOOT LOCATIONS</h2>
            <div className="grid grid-cols-2 gap-3">
              {data.landmarks.map((l) => (
                <div key={l} className="flex items-center gap-2 p-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-sm text-sm text-[#a0a0a0]">
                  <Camera size={14} className="text-[#e8c547] shrink-0" /> {l}
                </div>
              ))}
            </div>

            {/* Services */}
            <h2 className="font-display text-3xl text-white mt-10 mb-3">ALL PRODUCTION SERVICES IN {data.name.toUpperCase()}</h2>
            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-8">
              Every service below is available in {data.name}. The linked service page explains the production scope and deliverables; the {data.name} plan then confirms the venue, access, crew, permits and schedule for the specific brief.
            </p>
            <div className="space-y-9">
              {COVERAGE_SERVICE_GROUPS.map((group) => (
                <div key={group}>
                  <h3 className="text-[#e8c547] text-xs font-semibold uppercase tracking-[0.22em] mb-4">{group}</h3>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {COVERAGE_SERVICES.filter((service) => service.group === group).map((service) => (
                      <li key={service.name}>
                        <Link prefetch={false} href={service.href} className="block border-b border-[#2a2a2a] py-3 text-base text-[#e8e8e8] hover:text-[#e8c547] transition-colors">{service.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {data.sources && data.sources.length > 0 && (
              <div className="mt-12 border-t border-[#2a2a2a] pt-8">
                <h2 className="font-display text-2xl text-white mb-4">OFFICIAL PLANNING REFERENCES</h2>
                <div className="space-y-3">
                  {data.sources.map((source) => (
                    <p key={source.url} className="text-[#9a9a9a] text-sm leading-relaxed">
                      <a href={source.url} target="_blank" rel="noreferrer" className="text-[#e8c547] hover:underline">{source.title}</a>
                      {" — "}{source.note}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-4">
            <div className="p-6 bg-[#1a1a1a] border border-[#e8c547]/30 rounded-sm">
              <h3 className="font-display text-2xl text-white mb-2">SHOOT IN {data.name.toUpperCase()}</h3>
              <p className="text-[#a0a0a0] text-sm mb-5">Get a custom quote for your {data.name} production.</p>
              <Link href="/contact" className="btn-gold w-full justify-center block text-center">Get a Quote →</Link>
              <a href="https://wa.me/971585882685" target="_blank" rel="noreferrer"
                 className="btn-outline w-full justify-center block text-center mt-3">WhatsApp Us</a>
            </div>
            <div className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-sm">
              <p className="text-xs text-[#9a9a9a] uppercase tracking-widest mb-3">Other Emirates</p>
              {([{ label: "Dubai", slug: "dubai" }, { label: "Abu Dhabi", slug: "abu-dhabi" }, { label: "Al Ain", slug: "al-ain" }, { label: "Sharjah", slug: "sharjah" }, { label: "Ajman", slug: "ajman" }, { label: "Ras Al Khaimah", slug: "ras-al-khaimah" }, { label: "Fujairah", slug: "fujairah" }, { label: "Umm Al Quwain", slug: "umm-al-quwain" }] as const).map((c) => (
                <Link key={c.slug} href={`/locations/${c.slug}`}
                  className="flex items-center justify-between py-1.5 text-[#a0a0a0] text-sm hover:text-[#e8c547] transition-colors border-b border-[#2a2a2a] last:border-0">
                  <span>{c.label}</span><ArrowRight size={12} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Photography Sub-Services */}
      {(CITY_SUB_PAGES[params.city]?.length ?? 0) > 0 && (
        <section className="section-pad bg-[#080808] border-t border-[#1a1a1a]">
          <div className="container-xl">
            <h2 className="font-display text-3xl text-white mb-2">
              PHOTOGRAPHY SERVICES IN {data.name.toUpperCase()}
            </h2>
            <p className="text-[#a0a0a0] text-sm mb-8">
              Specialist photography and content services available across {data.name}.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CITY_SUB_PAGES[params.city]?.map(({ slug, name, desc }) =>
                CONSOLIDATED_CITIES.has(params.city) ? (
                  // Consolidated emirate: the service had its own URL until
                  // 8 Oct 2026, when five northern emirates were collapsed into
                  // their hubs. The CONTENT stays here; only the separate URL
                  // went. Rendering a link would point at a 308 back to this
                  // same page.
                  <div
                    key={slug}
                    className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-sm"
                  >
                    <div className="text-[#e8c547] text-xs font-semibold tracking-wide mb-2">{name}</div>
                    <p className="text-[#9a9a9a] text-xs leading-relaxed">{desc}</p>
                  </div>
                ) : (
                  <Link key={slug} href={`/locations/${params.city}/${slug}`}
                    className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-sm hover:border-[#e8c547]/50 hover:bg-[#111] transition-all group block">
                    <div className="text-[#e8c547] text-xs font-semibold tracking-wide mb-2">{name}</div>
                    <p className="text-[#9a9a9a] text-xs leading-relaxed">{desc}</p>
                    <div className="text-[#9a9a9a] text-xs mt-3 group-hover:text-[#e8c547] transition-colors">Learn more →</div>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {questions.length > 0 && (
        <section className="section-pad bg-[#0a0a0a] border-t border-[#1a1a1a]">
          <div className="container-xl">
            <h2 className="font-display text-4xl text-white mb-8">Questions about filming in {data.name}</h2>
            <FaqList items={questions} />
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-16 bg-[#111111] text-center border-t border-[#2a2a2a]">
        <h2 className="font-display text-4xl text-white mb-4">READY TO SHOOT IN {data.name.toUpperCase()}?</h2>
        <p className="text-[#a0a0a0] mb-8 max-w-md mx-auto text-sm">Send us your brief and we&apos;ll respond within 2 hours with a custom production plan.</p>
        <Link href="/contact" className="btn-gold">Start Your Project →</Link>
      </section>
    </div>
  );
}
