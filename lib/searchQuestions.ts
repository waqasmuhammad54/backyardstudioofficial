/**
 * Questions and onward links added from three months of Search Console queries
 * (read 28 Dec 2026). Each one answers a search the site was already shown for
 * but had no direct answer to. Prices must match /pricing.
 */
type Question = { q: string; a: string };
type LinkItem = { label: string; href: string };

const INDUSTRY = "/industries";

export const SERVICE_QUESTIONS: Record<string, Question[]> = {
  "same-day-reels": [
    { q: "What is an instant Reel creator and what does one cost in Dubai?", a: "An instant Reel creator films vertically at your event and edits on location, so the clip can be posted while guests are still there. With us it starts at AED 2,500 for a half day, which covers four hours and 3 to 4 finished Reels. A second editor or a second location is quoted separately." },
    { q: "How do I book an urgent Reel creator near me?", a: "Send the venue, start time, running order and the one clip you need first on WhatsApp. We tell you first whether a crew is free. Dubai venues are easiest at short notice because our base is in Al Barsha; Abu Dhabi and Ras Al Khaimah need travel time." },
    { q: "Can you make a same-day edit for a product launch?", a: "Yes. We build the title card, music and logo animation the day before, film the reveal and first reactions, and send the edit to one named approver. The approval step is what usually decides how fast it goes live." },
  ],
  "reels": [
    { q: "Who makes Instagram Reels and TikTok videos for businesses in Dubai?", a: "Production studios, freelance videographers and social media agencies all do. A studio suits a business that wants ideas, filming, sound and editing handled together in one consistent style. Backyard Studio does this from AED 2,500 for a half-day shoot with 3 to 4 finished Reels." },
    { q: "Can you make Reels on the same day as our event?", a: "Yes, with an editor on location. Same-day delivery has its own page with timings, because it needs a different crew plan from a scripted content day." },
  ],
  "podcast": [
    { q: "How do I start a podcast in Dubai?", a: "Pick one audience and one repeatable format, list six topics, then record two episodes in one session so you launch with a reserve. Decide early whether it is a hobby or a business activity, because that affects which licence and media rules apply. We can supply the cameras, sound, edit and clips from AED 4,000 per episode." },
    { q: "Can you record a video podcast in Sharjah or Abu Dhabi?", a: "Yes. We bring cameras, lights and microphones to your office, a hotel suite or a rented studio. The room matters more than the city: carpet, curtains and no air-conditioning hum give a better result than an expensive empty office." },
    { q: "Do you edit podcasts that are already recorded?", a: "Yes. Send a separate audio track for each microphone and the original camera files. We sync, clean the sound, cut the episode and pull vertical clips. The price depends on length and the number of cameras." },
    { q: "Should we rent podcast equipment or hire a crew?", a: "Rent if someone on your team can set levels, light faces and edit every week. Hire a crew if the presenter should only have to talk. Compare the full cost, including editing hours, not just the day rate for microphones." },
  ],
  "pre-post-production": [
    { q: "What does a post-production studio in Dubai do?", a: "It turns raw footage into finished films: assembly, colour, sound cleaning and mixing, graphics, subtitles, voice-over and the export for each platform. We take footage from any crew. A single edit starts at AED 800." },
    { q: "Do you scout locations for overseas productions?", a: "Yes, across the UAE. You receive photos, a phone walkthrough, sun direction, power and parking notes, owner contacts and hire terms. We also prepare the permit request, since international companies film in Dubai through a local production company." },
    { q: "How do you build a video production budget for a Gulf shoot?", a: "List shoot days first, then crew, talent, locations and permits, equipment, travel, post-production and usage rights, and keep a contingency for weather and approvals. The most common mistake is budgeting for one country and then asking for versions for several." },
  ],
  "product-shoots": [
    { q: "What do ecommerce product photos need in the UAE?", a: "A clean white main image for Amazon.ae and Noon, then angles, a detail, a size reference and the box contents. Keep the same crop and shadow across the range. We deliver from AED 150 per finished image with files named by SKU." },
    { q: "Can you photograph products in SAIF Zone or Hamriyah?", a: "Yes. We bring a portable white set and lights to warehouses in Sharjah's free zones, Jebel Ali and Al Quoz, which avoids moving heavy or high-value stock. You arrange gate passes and a clear area of about four by four metres." },
  ],
  "event-videography": [
    { q: "How much does event videography cost in Dubai?", a: "A half day with one videographer or photographer is AED 2,500. A full day with one of each, 300+ photos, a five-minute film and a same-day teaser is AED 7,500. Large multi-camera events start at AED 20,000. VAT is extra." },
    { q: "Can I hire a videographer in Dubai at the last minute?", a: "Often, if a crew is free. Send the venue pin, start and finish time, running order and dress code. Ask the venue about contractor passes straight away, because that is what usually blocks a late booking." },
    { q: "What is a multi-camera production?", a: "Two or more cameras recorded or switched together, so you see the speaker, the slides and the audience without stopping the event. It suits conferences, panels, awards and live streams. Live multi-camera streaming starts at AED 20,000." },
    { q: "Do you photograph graduations in Dubai?", a: "Yes. One photographer stays on the stage for the certificate and a second covers groups and families outside. Tell us the number of graduates, because it sets the time available for each person." },
  ],
  "car-commercials": [
    { q: "Is there a car studio in Dubai for filming?", a: "Yes, there are stages with vehicle access and a curved white wall, called a cyc or infinity wall. We hire the right size for the car, because the ceiling height and light grid decide whether reflections can be controlled." },
    { q: "What does a car commercial cost in Dubai?", a: "A dealership film starts at AED 8,000 and a full scripted commercial at AED 25,000. Road closures, a precision driver, a tracking vehicle and visual effects are the main additions." },
  ],
  "real-estate": [
    { q: "How much does real estate photography cost in Dubai?", a: "From AED 800 per property. Size, twilight photos and video change the price. Agencies with regular listings can ask for a monthly arrangement." },
    { q: "Do you film construction progress and timelapse?", a: "Yes. We return to the same marked positions each month, or fix a camera with owner approval, then cut the material into a progress film. Site inductions, helmets and passes need to be arranged before the first visit." },
    { q: "Do you photograph holiday homes and Airbnb apartments?", a: "Yes. Guests look for the bed, the view, the kitchen, the workspace and the walk to the beach. The Marina holiday home and styled apartment films on this page were made for short-stay brands." },
  ],
  "photo-shoots": [
    { q: "How much does a photoshoot cost in Dubai?", a: "Sessions start at AED 1,500. A second photographer, extra locations, video, make-up or a paid venue add to it. A professional headshot starts at AED 500." },
    { q: "Do I need a permit for a photoshoot in Dubai?", a: "The Dubai Films and Games Commission lists personal use as exempt from its permit. DIFC, malls, hotels and private beaches still set their own rules, and a commercial shoot needs the permit route. Our filming permit guide explains the steps." },
    { q: "Do you shoot model portfolios?", a: "Yes. Agencies normally ask for plain digitals, a portrait, a full length and one or two styled looks on a simple background. Send us the agency's list and we follow it, with light retouching." },
    { q: "What is a cyc wall and can we hire one?", a: "A cyc wall is a studio wall that curves into the floor, so the background has no visible corner. It suits fashion, products and cars. We book one in Dubai as part of your shoot and show the hire cost as its own line." },
  ],
  "corporate-videography": [
    { q: "Do you film recruitment and employer branding videos?", a: "Yes. Three or four employees describe a normal week, and we film them doing the work. One day in the office usually gives a careers-page film and several LinkedIn clips." },
    { q: "Do you take photos for annual reports?", a: "Yes. We photograph the board, sites and people at work, mostly in landscape with space for text. Ask your designer for the page grid first, because it tells us which crops are needed." },
    { q: "Can you photograph factories and industrial sites?", a: "Yes, in Dubai Industrial City, Mussafah, KIZAD, Sharjah and Ras Al Khaimah. We need the safety induction, a site escort and a list of equipment that must not be shown." },
  ],
  "corporate-films": [
    { q: "How much does a corporate video cost in the UAE?", a: "Ours start at AED 5,000 for a film at one location. A directed brand film starts at AED 15,000. More shoot days, animation, actors and extra languages raise the budget." },
    { q: "Do you make explainer and training videos?", a: "Yes. Explainers combine filmed scenes with simple graphics, usually in 60 to 90 seconds. Training is better as a series of two to four minute lessons with subtitles, so staff can find the step they need." },
    { q: "Can you produce healthcare videos?", a: "Yes, for clinics, hospitals and medical companies. We film with written patient consent and avoid promising results, and your compliance team should check the script against current health advertising rules before release." },
  ],
  "live-streaming": [
    { q: "Do you offer 360 video or 360 live streaming?", a: "We quote 360 video as a special request, because the camera, stitching and platform have to be tested for the venue. For most conferences a normal multi-camera stream is easier to watch. Tell us the headset or player you plan to use." },
  ],
  "engagement-photography": [
    { q: "Do you photograph proposals in Abu Dhabi?", a: "Yes. Saadiyat beaches, the Corniche, hotel terraces on Yas Island and the area outside Louvre Abu Dhabi all work well. Museums and hotels must agree to photography first, so choose the exact spot early." },
  ],
  "hotel-photography": [
    { q: "How much does hotel photography cost in Dubai?", a: "From AED 8,000 per property. The number of room types, restaurants, shoot days and models sets the final figure. A small holiday home can be booked at the property rate from AED 800." },
  ],
  "food": [
    { q: "How much does food photography cost in Dubai?", a: "A session starts at AED 1,500. A half day that combines dish photos with 3 to 4 Reels is AED 2,500 and suits a new menu. Food styling is quoted separately when you need it." },
    { q: "Do you cover restaurants in Abu Dhabi?", a: "Yes, including Yas Island, Al Maryah and Khalidiyah, at the same starting price. Book the hours between lunch and dinner, when the kitchen can send dishes on a schedule." },
  ],
  "wedding-photography": [
    { q: "Do you photograph Nigerian weddings in Dubai?", a: "Yes. Tell us which ceremonies you are holding, because the traditional engagement, the white wedding and the reception need different plans. Aso ebi groups, the couple's entrance and the money spray move fast, so we ask for the order of events and a family contact who can gather each group." },
    { q: "How much does a pre-wedding shoot cost in Dubai?", a: "Photo sessions start at AED 1,500. A car, yacht, rented gown, make-up artist or paid location is added at cost." },
  ],
  "documentary": [
    { q: "Do I need a licence to film a documentary in Dubai?", a: "You need approvals. The Dubai Films and Games Commission asks for script clearance before the filming application for documentaries, and an international company applies through a local production company. Allow for owner consent at every location as well." },
  ],
};

export const CITY_QUESTIONS: Record<string, Question[]> = {
  "dubai": [
    { q: "Can I book a videographer in Motor City, Dubai?", a: "Yes. Motor City is a short drive from our Al Barsha base. We film apartments, gyms, cafes and family events there, and Dubai Autodrome when the organiser gives accreditation. A half day starts at AED 2,500." },
    { q: "Do I need a permit for a photoshoot in DIFC?", a: "DIFC controls photography on its property, so ask its management before a professional shoot, even a small one. A commercial shoot also follows the Dubai Films and Games Commission permit route. Filming inside your own DIFC office needs your landlord's consent and equipment access." },
    { q: "Which areas of Dubai are quickest to film in?", a: "Al Barsha, Al Quoz, Marina, JLT, Motor City and Dubai Hills are closest to us. Business Bay and Downtown need more time for parking and building access. For Deira, Mirdif and Dubai South we plan around traffic rather than distance." },
    { q: "How much is a freelance videographer in Dubai compared with a studio?", a: "Freelance rates vary widely and often exclude editing, sound or a backup person. Our AED 2,500 half day includes four hours and the edited result. Compare finished files, revisions and usage rights instead of the hourly rate." },
  ],
  "abu-dhabi": [
    { q: "How much does video production cost in Abu Dhabi?", a: "Our starting prices are the same as in Dubai: events and content from AED 2,500 for a half day, corporate films from AED 5,000 and commercials from AED 15,000, excluding VAT." },
    { q: "Do you film industrial sites in Abu Dhabi?", a: "Yes, in Mussafah, KIZAD, Khalifa Port and energy facilities when access is approved. We need the gate pass list, safety induction and restricted-equipment notes several days ahead." },
    { q: "Do you provide timelapse video in Abu Dhabi?", a: "Yes, for construction, exhibition builds and city views. Long projects use repeat visits from marked positions or a fixed camera with the owner's approval; a single event build can be captured in one day." },
    { q: "Who approves filming in Abu Dhabi?", a: "The Abu Dhabi Film Commission handles filming permits, and the applicant company needs a suitable media licence. Museums, mosques, hotels and government buildings give their own consent as well." },
    { q: "Can you record a podcast in Abu Dhabi?", a: "Yes. We bring a multi-camera set-up to your office or a hired studio from AED 4,000 per episode. A quiet carpeted room and two power sockets are enough." },
    { q: "Do you offer live production for Abu Dhabi events?", a: "Yes. Multi-camera live streaming starts at AED 20,000. We test the venue's internet and carry a backup connection before going live." },
  ],
  "sharjah": [
    { q: "Do you have a photographer for SAIF Zone companies?", a: "Yes. We photograph products, machinery, warehouses and staff on site. Send the unit number and gate pass requirements, and we bring the lights and white background." },
    { q: "Can you photograph factories in Sharjah and Hamriyah Free Zone?", a: "Yes. We cover production lines, quality control, storage and shipping. Agree in advance what must stay out of frame, and allow time for the safety briefing." },
    { q: "Is there a photo or podcast studio in Sharjah I can use with you?", a: "We work on location or hire a suitable studio for the date. For many headshots, products and podcasts, a portable set in your own office costs less than moving everyone to a studio." },
    { q: "Do you do drone filming in Sharjah?", a: "Yes, when the location and authorities approve the flight. Parts of the emirate are close to Sharjah International Airport, so we check the exact coordinates before promising an aerial shot." },
  ],
  "ajman": [
    { q: "Is there a photo studio in Ajman for family or birthday photos?", a: "We can bring a portable studio to your home or venue in Ajman, with a backdrop and lights, from AED 1,500 per session. The Corniche and Al Zorah are good outdoor options in the cooler months." },
    { q: "Do you photograph shops and wholesalers in Ajman?", a: "Yes. We photograph products and interiors in Ajman Free Zone, China Mall and Al Jurf. Finished product images start at AED 150 each." },
  ],
  "ras-al-khaimah": [
    { q: "Do you offer videography in Ras Al Khaimah?", a: "Yes, for resorts, weddings, property, factories and car films. Half-day coverage starts at AED 2,500. We agree the call time around the drive from Dubai." },
    { q: "Do you photograph factories in Ras Al Khaimah?", a: "Yes, in RAKEZ zones including Al Ghail and Al Hamra. Ceramic, building-material and packaging plants need early access before the first shift or during a planned stop." },
  ],
  "umm-al-quwain": [
    { q: "Is there a photo studio in Umm Al Quwain?", a: "We bring a portable studio to homes and offices in Umm Al Quwain from AED 1,500 per session. For natural light, the lagoon and old boats near the historic town are quiet early in the morning." },
  ],
  "fujairah": [
    { q: "Do you cover hotels and events in Fujairah?", a: "Yes. Beach hotels in Al Aqah and Dibba look best in the morning because the sun rises over the sea. There is no travel fee; we agree the call time early so the crew arrives before sunrise." },
  ],
  "al-ain": [
    { q: "How much does a photographer cost in Al Ain?", a: "The starting prices are the same as in Dubai: AED 1,500 for a photo session and AED 2,500 for a half-day event. Al Jahili Fort, the oasis and museum sites need permission for professional photography." },
  ],
};

/** Links to pages that visitors of each service ask about next. */
export const SERVICE_LINKS: Record<string, LinkItem[]> = {
  "corporate-films": [{ label: "Company profile videos", href: `${INDUSTRY}/corporate/company-profile` }, { label: "Investor pitch videos", href: `${INDUSTRY}/corporate/investor-pitch` }, { label: "Manufacturing videos", href: `${INDUSTRY}/corporate/manufacturing-video` }, { label: "Dental clinic videos", href: `${INDUSTRY}/healthcare/dental` }],
  "corporate-videography": [{ label: "Annual report photography", href: `${INDUSTRY}/corporate/annual-report` }, { label: "Manufacturing videos", href: `${INDUSTRY}/corporate/manufacturing-video` }, { label: "Company profile videos", href: `${INDUSTRY}/corporate/company-profile` }, { label: "Client reviews", href: "/testimonials" }],
  "corporate-brand-films": [{ label: "Hotel brand film case study", href: "/case-studies/hotel-brand-film-dubai" }, { label: "Startup videos", href: `${INDUSTRY}/tech/startup` }, { label: "Investor pitch videos", href: `${INDUSTRY}/corporate/investor-pitch` }],
  "event-videography": [{ label: "Sports photography and video", href: `${INDUSTRY}/sports` }, { label: "GITEX coverage", href: `${INDUSTRY}/tech/gitex` }, { label: "Football coverage", href: `${INDUSTRY}/sports/football` }, { label: "Marathon photography guide", href: "/blog/marathon-photographer-dubai-2026" }, { label: "Client reviews", href: "/testimonials" }],
  "live-streaming": [{ label: "Cricket match coverage", href: `${INDUSTRY}/sports/cricket` }, { label: "Basketball coverage", href: `${INDUSTRY}/sports/basketball` }, { label: "Combat sports coverage", href: `${INDUSTRY}/sports/combat-sports` }, { label: "Badminton coverage", href: `${INDUSTRY}/sports/badminton` }, { label: "Padel coverage", href: `${INDUSTRY}/sports/padel` }],
  "automotive": [{ label: "Dealership videos", href: `${INDUSTRY}/automotive/dealership` }, { label: "Motorsport coverage", href: `${INDUSTRY}/sports/motorsport` }, { label: "Motorsport photography guide", href: "/blog/motorsport-photographer-dubai-2026" }],
  "car-commercials": [{ label: "Dealership videos", href: `${INDUSTRY}/automotive/dealership` }, { label: "Motorsport coverage", href: `${INDUSTRY}/sports/motorsport` }],
  "real-estate": [{ label: "Luxury villa films", href: `${INDUSTRY}/real-estate/luxury-villa` }, { label: "Off-plan project videos", href: `${INDUSTRY}/real-estate/off-plan` }, { label: "Commercial property", href: `${INDUSTRY}/real-estate/commercial-property` }],
  "hotel-photography": [{ label: "Hotel video and photography", href: `${INDUSTRY}/hospitality/hotels` }, { label: "Resort films", href: `${INDUSTRY}/hospitality/resorts` }, { label: "Hotel brand film case study", href: "/case-studies/hotel-brand-film-dubai" }],
  "food": [{ label: "Restaurant content", href: `${INDUSTRY}/food-beverage/restaurants` }, { label: "Food brand content", href: `${INDUSTRY}/food-beverage/food-brand-content` }],
  "fashion-shoots": [{ label: "Model portfolios", href: `${INDUSTRY}/fashion/model-portfolio` }, { label: "Fashion Reels", href: `${INDUSTRY}/fashion/fashion-reels` }, { label: "Modest fashion", href: `${INDUSTRY}/fashion/modest-fashion` }, { label: "Fashion campaign case study", href: "/case-studies/fashion-campaign-production-dubai" }],
  "photo-shoots": [{ label: "Model portfolios", href: `${INDUSTRY}/fashion/model-portfolio` }, { label: "Golf photography guide", href: "/blog/golf-photographer-dubai-2026" }, { label: "Tennis photography guide", href: "/blog/tennis-photographer-dubai-2026" }],
  "social-media-content": [{ label: "Aesthetic clinic content", href: `${INDUSTRY}/healthcare/aesthetic-clinics` }, { label: "Fitness and wellness content", href: `${INDUSTRY}/fitness-wellness` }, { label: "Social media photography guide", href: "/blog/social-media-photographer-dubai-2026" }, { label: "TikTok videography guide", href: "/blog/tiktok-videographer-dubai-2026" }],
  "social-media-shoots": [{ label: "Social media photography guide", href: "/blog/social-media-photographer-dubai-2026" }, { label: "Fitness content", href: `${INDUSTRY}/sports/fitness` }, { label: "Music and entertainment", href: `${INDUSTRY}/music-entertainment` }],
  "reels": [{ label: "TikTok videography guide", href: "/blog/tiktok-videographer-dubai-2026" }, { label: "Fashion Reels", href: `${INDUSTRY}/fashion/fashion-reels` }, { label: "Restaurant content", href: `${INDUSTRY}/food-beverage/restaurants` }],
  "product-shoots": [{ label: "Ecommerce and retail", href: `${INDUSTRY}/ecommerce-retail` }, { label: "Food brand content", href: `${INDUSTRY}/food-beverage/food-brand-content` }, { label: "Modest fashion", href: `${INDUSTRY}/fashion/modest-fashion` }],
  "dvcs": [{ label: "SaaS and app videos", href: `${INDUSTRY}/tech/saas` }, { label: "Fintech videos", href: `${INDUSTRY}/tech/fintech` }, { label: "Fashion campaign case study", href: "/case-studies/fashion-campaign-production-dubai" }],
  "ads-shooting": [{ label: "Ecommerce and retail", href: `${INDUSTRY}/ecommerce-retail` }, { label: "SaaS and app videos", href: `${INDUSTRY}/tech/saas` }, { label: "Dental clinic videos", href: `${INDUSTRY}/healthcare/dental` }],
  "testimonial-videos": [{ label: "Medical tourism videos", href: `${INDUSTRY}/healthcare/medical-tourism` }, { label: "Our own client reviews", href: "/testimonials" }, { label: "Startup videos", href: `${INDUSTRY}/tech/startup` }],
  "wedding-photography": [{ label: "Weddings in Ajman", href: "/services/wedding-photography-ajman" }, { label: "Weddings in Fujairah", href: "/services/wedding-photography-fujairah" }, { label: "Weddings in Umm Al Quwain", href: "/services/wedding-photography-umm-al-quwain" }, { label: "Wedding videographer guide", href: "/blog/wedding-videographer-dubai-2026" }],
  "wedding-videography": [{ label: "Wedding videographer guide", href: "/blog/wedding-videographer-dubai-2026" }, { label: "Weddings in Ajman", href: "/services/wedding-photography-ajman" }, { label: "Weddings in Fujairah", href: "/services/wedding-photography-fujairah" }],
  "engagement-photography": [{ label: "Weddings in Ajman", href: "/services/wedding-photography-ajman" }, { label: "Weddings in Fujairah", href: "/services/wedding-photography-fujairah" }, { label: "Weddings in Umm Al Quwain", href: "/services/wedding-photography-umm-al-quwain" }, { label: "Wedding videographer guide", href: "/blog/wedding-videographer-dubai-2026" }],
};

export const SPORT_GUIDES: Record<string, LinkItem> = {
  running: { label: "Marathon photography guide", href: "/blog/marathon-photographer-dubai-2026" },
  motorsport: { label: "Motorsport photography guide", href: "/blog/motorsport-photographer-dubai-2026" },
  fitness: { label: "Social media photography guide", href: "/blog/social-media-photographer-dubai-2026" },
};
