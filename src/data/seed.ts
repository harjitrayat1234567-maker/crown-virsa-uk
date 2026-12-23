import { SiteStore } from "@/types";
import { UK_LOCATIONS } from "@/data/ukLocations";
import { BLOG_ARTICLES } from "@/data/blogArticles";

export const INITIAL_STORE: SiteStore = {
  settings: {
    brandName: "Punjab Bhangra Crew",
    tagline: "Authentic Punjabi Entertainment • United Kingdom",
    founderName: "Harjit Singh",
    phone: "+44-7411496767",
    whatsappNumber: "+44-7411496767",
    email: "contact@punjabbhangracrew.com",
    corporateEmail: "contact@punjabbhangracrew.com",
    officeAddress:
      "28 Chelleston Road, DE24 9AE, Derby, Derbyshire, England, United Kingdom",
    googleMapsUrl: "https://maps.app.goo.gl/TU35cLSbDCaHLckX9",
    companyRegistrationNote:
      "Punjab Bhangra Crew — Official UK website: punjabbhangracrew.com. Established in Derby since 2011.",
    insuranceNote:
      "Performance requirements, venue acoustic guidelines, and event logistics are confirmed directly with organisers during booking.",
    heroHeadline:
      "UK Bhangra Dancers, Punjabi Dhol Players & Wedding Entertainment.",
    heroSubheadline:
      "Est. 2011 in Derby and rated 5.0 ★ across 42 Google Reviews. Book authentic Bhangra dance troupes, live acoustic Dhol players, traditional Band Baja, Punjabi & Sufi singers, weekly Tuesday Derby Bhangra classes, and interactive corporate workshops across 50+ UK cities.",
    brandIntroTitle:
      "A UK Crew Built Around Punjabi Rhythm, Colour and Collective Presence Since 2011",
    brandIntroBody:
      "Punjab Bhangra Crew is the 5.0★ rated UK Punjabi entertainment collective led by Harjit Singh from 28 Chelleston Road, Derby (DE24 9AE), active in the community since 2011 and touring nationwide across Britain. Built on disciplined formations, traditional Punjabi wardis, live Dhol timing, and warm crowd rapport, we bring authentic Bhangra dancers, Dhol drummers, Band Baja processions, Jaggo & Boliyan vocals, weekly Tuesday Derby classes, and corporate cultural workshops to every stage.",
    instagramUrl:
      "https://www.instagram.com/punjab_bhangra_crew?avpt=MTJvYzJwN2ptOXNtbw%3D%3D&utm_source=qr",
    facebookUrl: "",
    youtubeUrl: "",
    linkedinUrl: "",
  },
  services: [
    {
      slug: "dhol-players",
      title: "Professional Dhol Players",
      shortTitle: "Dhol Players",
      tagline:
        "Commanding acoustic percussion for wedding entrances, Baraats, receptions and cultural events",
      heroImage: "/images/drive/dhol-crew-drums.jpg",
      heroAlt:
        "Punjab Bhangra Crew Dhol players in traditional Punjabi turbans with Dhol drums",
      intro:
        "The dhol is the heartbeat of Punjabi celebration. Our percussionists bring authentic rhythmic authority, theatrical timing, and warm crowd rapport to wedding entrances, corporate galas, and cultural gatherings across the UK.",
      description: [
        "A memorable dhol appearance is defined by musicality as much as volume. Whether welcoming a couple into a candlelit reception ballroom or building anticipation ahead of a morning Baraat, our dhol players read the room and lock into the exact tempo of your occasion.",
        "We coordinate closely with your DJ, toastmaster, or event producer so every cue lands cleanly. Performances can be delivered as a focused grand entrance, a high-energy dancefloor fusion alongside Bhangra, Bollywood, or contemporary UK club tracks, or an outdoor processional welcome.",
        "Presentation matters at refined venues. Performers arrive impeccably dressed in traditional Punjabi attire coordinated to complement your event palette, with acoustic control suited to both grand hotel ballrooms and historic country estates.",
      ],
      suitableEvents: [
        "Bride and Groom Grand Entrances",
        "Morning Baraat and Milni Welcomes",
        "Wedding Receptions and Sangeet Nights",
        "Corporate Awards and Gala Openings",
        "Cultural Festivals and Community Parades",
        "Private Milestone Celebrations",
      ],
      performanceOptions: [
        {
          title: "Solo Dhol Performer",
          detail:
            "Focused rhythmic presence for intimate receptions, surprise entrances, and live DJ collaboration sets.",
        },
        {
          title: "Synchronised Duo or Ensemble",
          detail:
            "Coordinated multi-drummer formations delivering call-and-response rhythms for larger ballrooms and outdoor arrivals.",
        },
        {
          title: "Dhol with Bhangra Dancers",
          detail:
            "Combine live dhol percussion with choreographed Bhangra performers for an unforgettable entrance or stage showcase.",
        },
      ],
      whatToExpect: [
        "Traditional Punjabi attire tailored and coordinated to your celebration",
        "Pre-event coordination with your DJ, toastmaster, or venue team",
        "Balanced acoustic delivery respectful of venue guidelines",
        "Direct confirmation of timings, cast size, and bespoke requirements",
      ],
      packages: [
        {
          id: "dhol-solo",
          name: "Solo Dhol Appearance",
          priceFromGbp: 250,
          duration: "Confirmed to your schedule",
          summary:
            "Guide option for a grand entrance and dancefloor percussion set.",
          includes: [
            "1 Professional Dhol Player",
            "Traditional Punjabi attire",
            "DJ & toastmaster cue coordination",
          ],
        },
        {
          id: "dhol-duo",
          name: "Synchronised Dhol Duo",
          priceFromGbp: 450,
          duration: "Confirmed to your schedule",
          summary:
            "Two coordinated dhol players for wedding receptions and corporate openings.",
          includes: [
            "2 Synchronised Dhol Players",
            "Entrance fanfare & dancefloor sets",
            "Coordinated wardrobe palette",
          ],
          popular: true,
        },
        {
          id: "dhol-ensemble",
          name: "Full Dhol Ensemble",
          priceFromGbp: 850,
          duration: "Full-event coverage",
          summary:
            "Multi-drummer formation for grand Baraats and large-scale galas.",
          includes: [
            "4 Dhol Players",
            "Processional & reception coverage",
            "Dedicated on-site lead coordination",
          ],
        },
      ],
      faqs: [
        {
          question: "Can your dhol players perform alongside our wedding DJ?",
          answer:
            "Yes. Our drummers regularly perform live fusion sets with wedding and club DJs across Bhangra, Bollywood, UK garage, house, and R&B.",
        },
        {
          question:
            "Are dhol performances suitable for UK hotels with sound limiters?",
          answer:
            "Yes. We adapt drum placement and playing dynamics to respect venue decibel policies while preserving full visual and rhythmic impact.",
        },
        {
          question:
            "How many Dhol players should we hire for 150 to 300 wedding guests?",
          answer:
            "1 Dhol player suits intimate gatherings of 50–120 guests (starting from £250), 2 synchronised Dhol players create symmetrical impact for 120–280 guests (from £450), and 4 Dhol players deliver full ceremonial power for 280–500+ guest Baraats and banquets (from £850).",
        },
        {
          question:
            "Do your Dhol players perform for Punjabi Jaggo nights, Baraat & Milni ceremonies?",
          answer:
            "Yes. Since 2011 we have performed at hundreds of UK pre-wedding Jaggo and Boliyan nights, morning Baraat processions, Gurdwara/Mandir Milni welcomes, and evening couple entrances.",
        },
        {
          question:
            "What happens if it rains during our outdoor UK Baraat entrance?",
          answer:
            "Because our Dhol players are 100% acoustic with zero power cables, we relocate instantaneously under hotel porte-cochères, marquees, or indoor reception foyers without missing a beat.",
        },
      ],
      seoTitle:
        "Dhol Players UK & Near Me — Cost From £250 | 5.0★ Wedding, Baraat & DJ Fusion",
      seoDescription:
        "Book 5.0★ Punjabi Dhol players near you across Birmingham, Manchester, Glasgow, Coventry, Wolverhampton & London from £250. Sikh & Punjabi wedding DJ fusion, Baraats & Jaggo. Call +44-7411496767.",
      keywords: [
        "dhol players",
        "dhol player",
        "dhol player cost",
        "dhol players near me",
        "dhol players birmingham",
        "dhol players glasgow",
        "dhol players manchester",
        "dhol players wolverhampton",
        "dhol players coventry",
        "dhol players london",
        "dhol players leeds",
        "dhol players slough",
        "sikh wedding dj",
        "punjabi wedding dj",
        "bhangra dj coventry",
        "bhangra dj birmingham",
        "Dhol Players UK",
      ],
    },
    {
      slug: "bhangra-classes",
      title: "Bhangra Dance Classes",
      shortTitle: "Bhangra Classes",
      tagline:
        "Welcoming, technique-led Bhangra tuition for beginners, wedding parties, and community groups",
      heroImage: "/images/drive/class-studio-action.jpg",
      heroAlt:
        "Adults and children learning Bhangra dance steps together in a bright Derby studio",
      intro:
        "Bhangra is at its best when everyone feels invited into the rhythm. Join our weekly Tuesday Derby studio classes (adults, beginners & children) OR book private, home, wedding Sangeet & live online Zoom Bhangra, Giddha and Dhol classes anywhere in the UK — including Birmingham, Coventry, Wolverhampton, Slough, Southall, East London & nationwide (from £250).",
      description: [
        "Whether you are stepping onto a dancefloor for the first time or preparing a celebratory family routine for an upcoming Sangeet, our classes break down traditional folk steps into clear, approachable sequences.",
        "Sessions focus on posture, rhythmic timing with the dhol beat, and expressive upper-body energy so participants build genuine confidence rather than simply memorising counts. We cater to complete beginners, couples preparing a first dance, bridal parties, and community groups.",
        "Private wedding choreography sessions can be tailored around your chosen soundtrack, with guidance on spacing, stage entrances, and group formations so your performance feels natural and celebratory on the night.",
      ],
      suitableEvents: [
        "Beginner-Friendly Community Classes",
        "Couple First-Dance Choreography",
        "Family & Bridal Party Sangeet Prep",
        "Private Group Celebrations",
        "Cultural Fitness & Movement Sessions",
        "One-to-One Technique Coaching",
      ],
      performanceOptions: [
        {
          title: "Private Wedding Choreography",
          detail:
            "Custom routines designed around your chosen songs, group size, and experience level.",
        },
        {
          title: "Group Studio Sessions",
          detail:
            "Structured classes covering warm-up, folk footwork, and uplifting group choreography.",
        },
        {
          title: "Online & Hybrid Rehearsals",
          detail:
            "Remote coaching options for family members joining UK celebrations from abroad.",
        },
      ],
      whatToExpect: [
        "Clear, encouraging instruction suitable for complete beginners",
        "Authentic folk foundations paired with contemporary Bhangra energy",
        "Practical blocking and timing tips for wedding or community stages",
        "Flexible scheduling confirmed directly with our choreography lead",
      ],
      packages: [
        {
          id: "class-private",
          name: "Private Coaching Session",
          priceFromGbp: 250,
          duration: "Per tailored session",
          summary: "Focused one-to-one or couple choreography tuition.",
          includes: [
            "Dedicated instructor",
            "Customised step breakdown",
            "Music timing guidance",
          ],
        },
        {
          id: "class-wedding-pack",
          name: "Sangeet Choreography Series",
          priceFromGbp: 490,
          duration: "Multi-session block",
          summary:
            "Complete routine preparation for couples, families, or bridal groups.",
          includes: [
            "Full routine choreography",
            "Formation & entrance blocking",
            "Practice reference notes",
          ],
          popular: true,
        },
        {
          id: "class-group-series",
          name: "Community Group Block",
          priceFromGbp: 320,
          duration: "4-session series",
          summary:
            "Structured group classes for community organisations and clubs.",
          includes: [
            "Beginner-friendly syllabus",
            "Cultural rhythm introduction",
            "Optional live dhol session add-on",
          ],
        },
      ],
      faqs: [
        {
          question: "When and where do your weekly Bhangra classes in Derby take place?",
          answer:
            "Our flagship community Bhangra sessions run weekly on Tuesdays in Derby, led by founder Harjit Singh. Message +44-7411496767 on WhatsApp for this week's timetable and newcomer booking.",
        },
        {
          question: "Do adults or children need previous dance experience to join?",
          answer:
            "Zero prior dance experience is needed. As praised across our 42 five-star Google Reviews, adults, complete beginners, and younger children learn traditional moves like Dhamal and Baithkan step by step with individual form guidance.",
        },
        {
          question: "Can you choreograph a family or couple surprise for a UK wedding Sangeet?",
          answer:
            "Yes. Private choreography packages start from £250 and multi-session Sangeet Choreography Blocks start from £490, including custom song timing, stage formations, and practice video notes.",
        },
        {
          question: "Do you offer hybrid or Zoom rehearsals for relatives living outside the Midlands?",
          answer:
            "Yes. We combine in-person Midlands studio rehearsals with recorded reference videos or Zoom check-ins so out-of-town bridesmaids and family members can learn the exact same routine.",
        },
        {
          question: "Do you offer Bhangra, Giddha, and Punjabi Dhol classes near me for beginners?",
          answer:
            "Yes. Our Derby HQ weekly Tuesday sessions and UK-wide private group classes cover foundational Bhangra, Giddha folk rhythm, and beginner Punjabi Dhol timing (learn Dhol basics) for adults, kids, and families across Derby, Birmingham, Coventry, Slough, Southall, East London, and Wolverhampton.",
        },
      ],
      seoTitle:
        "Bhangra, Giddha & Dhol Classes Near Me UK (From £250) | 5.0★ Derby & UK",
      seoDescription:
        "Join 5.0★ Bhangra classes near you, Punjabi dance & Giddha classes, and learn Dhol lessons across Derby, Birmingham, Coventry, Slough, Southall, East London & Wolverhampton. Call +44-7411496767.",
      keywords: [
        "bhangra classes near me",
        "bhangra class near me",
        "bhangra dance classes",
        "bhangra dance classes near me",
        "bhangra dancing classes near me",
        "punjabi dance classes near me",
        "giddha classes near me",
        "bhangra giddha classes near me",
        "punjabi dhol classes near me",
        "learn dhol near me",
        "dhol classes near me",
        "dhol lessons near me",
        "dhol training near me",
        "punjabi clubs near me",
        "bhangra club near me",
        "bhangra base",
        "bhangra place",
        "bhangra classes birmingham",
        "bhangra classes slough",
        "coventry bhangra classes",
        "bhangra classes southall",
        "bhangra classes wolverhampton",
        "bhangra classes coventry",
        "bhangra classes in east london",
      ],
    },
    {
      slug: "live-singing",
      title: "Live Singing & Musical Entertainment",
      shortTitle: "Live Singing",
      tagline:
        "Soulful Punjabi, Sufi, folk, and celebratory vocals tailored to your event atmosphere",
      heroImage: "/images/drive/live-singing-portrait.jpg",
      heroAlt:
        "Punjabi vocalist in traditional embroidered vest and turban performing live",
      heroObjectPosition: "50% 8%",
      intro:
        "Live vocal performance brings unmistakable warmth and emotional depth to an occasion. Whether you are looking to hire Punjabi singers in London, Southall, Wembley, Harrow, Hounslow, or Ilford, or need a Bollywood & Hindi wedding singer and live concert artist management across the UK, our vocalists bridge Punjabi folk, Sufi, and celebratory wedding anthems.",
      description: [
        "From atmospheric acoustic sets during welcome drinks and dinner service to vibrant evening vocal showcases, live music shapes the mood of your gathering in a way recorded tracks rarely match.",
        "We work closely with hosts in advance to understand the tone of each chapter of your event — whether you envision soulful folk storytelling for an intimate Mehndi or high-spirited Punjabi anthems to lift a reception room onto its feet.",
        "Performances can be arranged as an intimate vocal-and-acoustic pairing, a vocalist integrated with live dhol percussion, or a full live musical ensemble depending on your venue and audience size.",
      ],
      suitableEvents: [
        "Drinks Receptions and Cocktail Hours",
        "Mehndi and Sangeet Evenings",
        "Wedding Receptions",
        "Black-Tie Gala Dinners",
        "Private Dining and Milestone Birthdays",
        "Cultural Concerts and Community Evenings",
      ],
      performanceOptions: [
        {
          title: "Acoustic Folk & Sufi Duo",
          detail:
            "Warm, understated live vocals with acoustic instrumentation for dining and cocktail receptions.",
        },
        {
          title: "Vocalist & Live Dhol Showcase",
          detail:
            "High-energy live singing paired with dhol percussion to transition smoothly into dancing.",
        },
        {
          title: "Full Live Band Arrangement",
          detail:
            "Multi-musician ensemble delivering concert-style Punjabi and Bollywood entertainment.",
        },
      ],
      whatToExpect: [
        "Pre-event setlist consultation tailored to your guests and occasion",
        "Smooth coordination with your venue sound team or production crew",
        "Punctual setup and soundcheck ahead of guest arrival",
        "Refined stage presentation aligned with your dress code",
      ],
      packages: [
        {
          id: "singing-acoustic",
          name: "Intimate Acoustic Duo",
          priceFromGbp: 250,
          duration: "Confirmed to your schedule",
          summary:
            "Refined live vocals and acoustic backing for receptions and dinners.",
          includes: [
            "Lead Punjabi Vocalist + Accompanist",
            "Curated dinner & reception setlist",
            "Compact sound setup option",
          ],
        },
        {
          id: "singing-showcase",
          name: "Headline Vocal & Dhol Set",
          priceFromGbp: 750,
          duration: "Confirmed to your schedule",
          summary:
            "Upbeat live vocal performance integrated with live dhol rhythm.",
          includes: [
            "Lead Vocalist + Live Dhol",
            "Custom entrance or first-dance song",
            "DJ handover coordination",
          ],
          popular: true,
        },
        {
          id: "singing-band",
          name: "Full Live Ensemble",
          priceFromGbp: 1450,
          duration: "Full evening programme",
          summary:
            "Complete live band experience for large receptions and galas.",
          includes: [
            "Lead Vocalist + Live Musicians",
            "Bespoke setlist planning",
            "Full stage sound coordination",
          ],
        },
      ],
      faqs: [
        {
          question: "Can we request specific Punjabi folk, Boliyan, Sufi, or Bollywood songs?",
          answer:
            "Yes. We consult with you beforehand to build a bespoke setlist covering couple dedications, traditional Jaggo & Boliyan folk songs, Sufi classics, and celebratory Punjabi hits.",
        },
        {
          question: "Can live singing be paired with live Dhol and a wedding DJ?",
          answer:
            "Yes. Our most popular option (Headline Vocal & Live Dhol Set, from £1,450) bridges dinner and open dancing before handing smoothly to your wedding DJ.",
        },
        {
          question: "What sound equipment is required for live Punjabi singers?",
          answer:
            "For intimate drinks or Mehndi duos (from £750), compact acoustic amplification can be arranged; for large ballroom receptions, we liaise directly with your DJ or in-house AV production team.",
        },
        {
          question: "Do you perform at pre-wedding Jaggo, Mehndi, and Ladies Sangeet nights?",
          answer:
            "Yes. Live folk vocals and traditional Boliyan call-outs with live Dhol accompaniment are a signature choice for weekday and weekend pre-wedding nights across the UK.",
        },
      ],
      seoTitle:
        "Hire Punjabi & Bollywood Wedding Singers UK & London (From £250) | 5.0★",
      seoDescription:
        "Book 5.0★ Punjabi singers for weddings in London, Southall, Wembley, Harrow, Hounslow & Ilford from £250. Punjabi, Bollywood & Hindi live show singers, concert management & Jaggo vocals. Call +44-7411496767.",
      keywords: [
        "hire punjabi singer",
        "punjabi singers for weddings london",
        "hire punjabi singers london",
        "punjabi singer provider london",
        "top punjabi singer provider in southall",
        "punjabi singer provider southall",
        "punjabi singer provider near southall",
        "punjabi singers for events southall",
        "punjabi singers for weddings wembley",
        "punjabi singer provider ilford",
        "punjabi singers for live shows hounslow",
        "punjabi singer for wedding",
        "bollywood wedding singers southall",
        "hindi singers for live shows southall",
        "indian singer for weddings in harrow",
        "hire indian singers harrow",
        "bollywood performers for weddings",
        "hire bollywood singers london",
        "punjabi concert management in wembley",
        "punjabi concert organizer southall",
        "bollywood event organizer in southall",
        "indian artist management southall",
        "Live Punjabi Singers UK",
        "Sufi Singers UK Wedding",
        "Jaggo and Boliyan Singers UK",
        "Asian Wedding Singers UK",
        "punjabi wedding entertainment",
      ],
    },
    {
      slug: "bhangra-performances",
      title: "Professional Bhangra Dance Performances",
      shortTitle: "Bhangra Performances",
      tagline:
        "Disciplined formations, traditional costumes, and joyful Punjabi energy on every stage",
      heroImage: "/images/drive/perf-diwali-saaps.jpg",
      heroAlt:
        "Punjab Bhangra Crew dancers performing live on stage in purple and mint wardis with saaps",
      intro:
        "At the core of Punjab Bhangra Crew is collective Bhangra performance — vibrant traditional attire, synchronised footwork, and infectious energy that brings entire rooms together.",
      description: [
        "Led by Harjit Singh, our Bhangra performances honour authentic Punjabi folk movement while delivering the timing, spacing, and visual discipline expected on British wedding and corporate stages.",
        "A memorable set is not only about speed; it is about control, shared rhythm, and knowing how to lift an audience. Whether opening a cultural festival, framing a couple's reception entrance, or headlining a corporate awards dinner, every formation is rehearsed to fit your stage and running order.",
        "Performances can be accompanied by recorded custom mixes or live dhol percussion, and can conclude with an inviting guest participation moment that fills the dancefloor naturally.",
      ],
      suitableEvents: [
        "Wedding Receptions and Sangeets",
        "Cultural and Community Festivals",
        "Corporate Galas and Awards Dinners",
        "Event Openings and Grand Entrances",
        "University Balls and Charity Showcases",
        "Private Celebrations",
      ],
      performanceOptions: [
        {
          title: "Live Bhangra Stage Showcase",
          detail:
            "Synchronised group choreography in traditional Punjabi wardis with custom music or live dhol.",
        },
        {
          title: "Event Opening & Grand Entrance",
          detail:
            "High-impact opening sequence to welcome VIPs, keynote speakers, or the newlywed couple.",
        },
        {
          title: "Interactive Dancefloor Finale",
          detail:
            "Seamless transition from stage showcase into inviting guests onto the dancefloor.",
        },
      ],
      whatToExpect: [
        "Authentic colourful Punjabi costumes and traditional presentation",
        "Rehearsed formations tailored to your venue floor space",
        "Optional live dhol accompaniment for added acoustic power",
        "Direct coordination with your event organiser on timing and cast size",
      ],
      packages: [
        {
          id: "perf-quartet",
          name: "Crew Quartet Showcase",
          priceFromGbp: 250,
          duration: "Confirmed to your schedule",
          summary:
            "Bhangra performers delivering a crisp, high-energy showcase.",
          includes: [
            "Bhangra Performers (scaled to venue)",
            "Traditional Punjabi costumes",
            "Optional guest dancefloor invite",
          ],
        },
        {
          id: "perf-sextet",
          name: "Featured Crew & Live Dhol",
          priceFromGbp: 950,
          duration: "Confirmed to your schedule",
          summary:
            "Six performers paired with live dhol percussion for maximum impact.",
          includes: [
            "6 Bhangra Performers + Live Dhol",
            "Grand Entrance + Stage Showcase",
            "Custom music & cue coordination",
          ],
          popular: true,
        },
        {
          id: "perf-gala",
          name: "Full Festival & Gala Cast",
          priceFromGbp: 1450,
          duration: "Confirmed to your schedule",
          summary:
            "Expanded cast for large stages, festivals, and multi-moment programmes.",
          includes: [
            "8+ Performers + Live Dhol",
            "Multiple appearance options",
            "On-site formation coordination",
          ],
        },
      ],
      faqs: [
        {
          question: "How much space do Bhangra dancers need to perform?",
          answer:
            "A clear floor area of roughly 4m x 4m suits a 4-dancer quartet (from £950), while 6m x 5m+ is ideal for 6–8+ Bhangra dancers with live Dhol players (from £1,450–£2,200). Formations adapt to any ballroom or stage.",
        },
        {
          question: "Can we combine a Bhangra dance performance with live Dhol players?",
          answer:
            "Yes. Our flagship Featured Crew & Live Dhol package pairs 6 costumed Bhangra performers with live acoustic Dhol percussion for couple entrances, stage showcases, and interactive dancefloor finales.",
        },
        {
          question: "How long does a live Bhangra stage performance last?",
          answer:
            "A choreographed showcase typically delivers 10–15 minutes of high-intensity synchronised formations in traditional Punjabi wardis, followed by a 5–10 minute guest participation finale that packs the dancefloor.",
        },
        {
          question: "Do your dancers perform across the whole UK?",
          answer:
            "Yes. Dispatched from our Derby (DE24) headquarters, our troupe performs nationwide across Nottingham, Leicester, Birmingham, Wolverhampton, London, Southall, Wembley, Slough, Manchester, Leeds, Bristol, and Scotland.",
        },
      ],
      seoTitle:
        "Bhangra Dancers for Hire UK (From £250) | 5.0★ Leeds, Bradford, Birmingham & London",
      seoDescription:
        "Hire 5.0★ Bhangra dancers for weddings, receptions & events from £250 across Leeds, Bradford, Coventry, Birmingham, Glasgow, Wolverhampton, Slough, Leicester, Luton & London. Call +44-7411496767.",
      keywords: [
        "bhangra dancers for hire",
        "bhangra dancers for hire near me",
        "bhangra dance near me",
        "bhangra dancers london",
        "bhangra dancers leeds",
        "bhangra dancers bradford",
        "bhangra dancers coventry",
        "bhangra dancers glasgow",
        "bhangra dancers wolverhampton",
        "bhangra dancers slough",
        "bhangra dancers leicester",
        "bhangra dancers luton",
        "bhangra dance london",
        "bhangra dancers birmingham",
        "bhangra dancers manchester",
        "bhangra group near me",
        "desi event company wembley",
        "indian entertainment company near harrow",
      ],
    },
    {
      slug: "bhangra-workshops",
      title: "Bhangra Workshops",
      shortTitle: "Bhangra Workshops",
      tagline:
        "Interactive team-building, cultural awareness, and educational Bhangra workshops",
      heroImage: "/images/drive/workshop-london-ballroom.jpg",
      heroAlt:
        "Punjab Bhangra Crew team and workshop hosts in a grand UK ballroom",
      intro:
        "Our Bhangra Workshops turn passive audiences into active participants. Designed for UK workplaces, universities, schools, and cultural programmes, every session blends accessible movement with genuine Punjabi cultural storytelling.",
      description: [
        "In corporate and educational settings, shared physical rhythm breaks down social barriers faster than almost any other team activity. Within minutes, colleagues who have never danced before are moving together in time to the beat.",
        "Each workshop begins with a warm introduction to Punjabi culture and the roots of Bhangra, followed by step-by-step instruction that accommodates all fitness levels and abilities. By the end of the session, the entire room performs a joyful group routine together.",
        "Whether you are planning a Diwali or Vaisakhi workplace celebration, a Diversity & Inclusion (DEI) programme, a conference energiser, or a university enrichment day, we tailor the pace, tone, and group size to your brief.",
      ],
      suitableEvents: [
        "Corporate Team-Building and Away Days",
        "Indian Drumming Workshops for Schools & Colleges",
        "Workplace Diwali and Cultural Awareness Events",
        "Diversity, Equity and Inclusion (DEI) Programmes",
        "Bollywood & Bhangra Dance Workshops (Wolverhampton, Midlands & UK)",
        "University Societies and Freshers Weeks",
      ],
      performanceOptions: [
        {
          title: "Corporate Team-Building Session",
          detail:
            "Energising interactive workshop tailored for office teams, away days, and conferences.",
        },
        {
          title: "Cultural Immersion with Live Dhol",
          detail:
            "Combine workshop facilitation with a live dhol demonstration and celebratory group finale.",
        },
        {
          title: "Educational & Youth Workshop",
          detail:
            "Age-appropriate cultural movement sessions for schools, colleges, and community groups.",
        },
      ],
      whatToExpect: [
        "Inclusive pacing suitable for all ages, abilities, and fitness levels",
        "Brief cultural context celebrating Punjabi music and harvest traditions",
        "Smooth audio setup and clear step-by-step group instruction",
        "Optional live dhol accompaniment to elevate the finale",
      ],
      packages: [
        {
          id: "work-energiser",
          name: "Workplace Icebreaker",
          priceFromGbp: 250,
          duration: "Confirmed to your brief",
          summary:
            "Interactive corporate or university workshop for team engagement.",
          includes: [
            "Lead Facilitator + Assistant",
            "Cultural introduction + group routine",
            "Audio coordination",
          ],
        },
        {
          id: "work-immersion",
          name: "Corporate & Live Dhol Immersion",
          priceFromGbp: 890,
          duration: "Confirmed to your brief",
          summary:
            "Our flagship B2B cultural workshop with live dhol percussion.",
          includes: [
            "Workshop Facilitators + Live Dhol Player",
            "Interactive rhythm demonstration",
            "Full group finale performance",
          ],
          popular: true,
        },
        {
          id: "work-education",
          name: "Education & Community Day",
          priceFromGbp: 450,
          duration: "Multi-session day",
          summary:
            "Sequential workshops for schools, colleges, and community centres.",
          includes: [
            "Tailored age-group sessions",
            "Cultural storytelling & movement",
            "Flexible timetable support",
          ],
        },
      ],
      faqs: [
        {
          question: "Do participants need sportswear, dance shoes, or previous experience?",
          answer:
            "No — zero dance experience is needed, and every session is paced so colleagues can participate comfortably in normal smart-casual or office attire.",
        },
        {
          question: "Can we host a corporate Bhangra workshop inside our office or conference hotel?",
          answer:
            "Yes. We regularly deliver 15–90 minute sessions in office atriums, meeting suites, conference auditoriums, school sports halls, and country-house away-day venues across the UK.",
        },
        {
          question: "What corporate occasions are Bhangra workshops booked for?",
          answer:
            "UK HR and DEI teams book our workshops for Diwali (Oct–Nov), Vaisakhi (April), South Asian Heritage Month (18 Jul – 17 Aug), Wellbeing Weeks, team away days, and conference keynote energisers.",
        },
        {
          question: "How much does a corporate or school Bhangra workshop cost in the UK?",
          answer:
            "Workplace Icebreaker workshops start from £250, multi-session School/Education days from £450, and Corporate Workshop + Live Punjabi Dhol Immersion sessions from £890.",
        },
      ],
      seoTitle:
        "Corporate Bhangra & Indian Drumming Workshops for Schools UK (From £250)",
      seoDescription:
        "Book 5.0★ Bhangra workshops, Indian drumming workshops for schools, and Bollywood/Bhangra corporate team building across Wolverhampton, Birmingham, London & UK from £250. Call +44-7411496767.",
      keywords: [
        "indian drumming workshops for schools",
        "indian workshops",
        "bollywood dance workshops wolverhampton",
        "Corporate Bhangra Workshops UK",
        "Diwali Corporate Workshop UK",
        "South Asian Heritage Month Workshop",
        "School Bhangra Workshops UK",
      ],
    },
    {
      slug: "band-baja",
      title: "Traditional Band Baja & Wedding Processions",
      shortTitle: "Band Baja",
      tagline:
        "Festive brass, ceremonial dhol, and joyous Baraat processions across the United Kingdom",
      heroImage: "/images/drive/band-baja-baraat-horse.jpg",
      heroAlt:
        "Traditional Band Baja brass musicians and dhol players leading a wedding Baraat with a white horse in the UK",
      intro:
        "The morning Baraat sets the emotional tone for an entire wedding day. Our Band Baja ensembles bring ceremonial brass, live dhol percussion, and celebratory warmth to British country estates, Gurdwaras, and city hotel forecourts.",
      description: [
        "Honouring the beloved tradition of the Indian wedding procession, our Band Baja musicians perform classic celebratory melodies and vibrant folk rhythms while leading the groom's party towards the Milni greeting.",
        "Because the ensemble is fully acoustic and mobile, there are no trailing power cables or static speakers — musicians move naturally along manor driveways, hotel courtyards, and outdoor pathways.",
        "We coordinate closely with your wedding planner, horse or car suppliers, and venue estate team to ensure smooth timing, respectful acoustic management, and an unforgettable transition from Baraat arrival into the ceremony.",
      ],
      suitableEvents: [
        "Groom Baraat and Jaan Processions",
        "Milni and Gurdwara / Mandir Arrivals",
        "Country House and Manor Weddings",
        "London Hotel Forecourt Entrances",
        "Cultural Parades and Festive Processions",
      ],
      performanceOptions: [
        {
          title: "Classic Band Baja Sextet",
          detail:
            "Ceremonial brass and dhol players in matching traditional uniforms for intimate-to-medium processions.",
        },
        {
          title: "Grand Royal Procession",
          detail:
            "Expanded brass and percussion ensemble delivering rich, full-bodied acoustic fanfare.",
        },
        {
          title: "Band Baja with Bhangra Dancers",
          detail:
            "Pair ceremonial musicians with Bhangra performers dancing ahead of the groom's arrival.",
        },
      ],
      whatToExpect: [
        "Immaculate traditional ceremonial uniforms",
        "100% mobile acoustic performance with no external power needed",
        "Close coordination with wedding planners and venue estate staff",
        "Seamless flow from Baraat procession into the Milni welcome",
      ],
      packages: [
        {
          id: "band-classic",
          name: "Heritage Band Baja",
          priceFromGbp: 250,
          duration: "Confirmed to your schedule",
          summary: "Ceremonial brass and dhol ensemble for the morning Baraat.",
          includes: [
            "Brass Musicians + Dhol Players",
            "Matching ceremonial uniforms",
            "Baraat & Milni coordination",
          ],
        },
        {
          id: "band-royal",
          name: "Grand Procession Ensemble",
          priceFromGbp: 1350,
          duration: "Confirmed to your schedule",
          summary:
            "Expanded Band Baja and dhol section for grand estate weddings.",
          includes: [
            "Expanded Brass & Dhol Section",
            "Full processional route coverage",
            "Dedicated procession coordination",
          ],
          popular: true,
        },
        {
          id: "band-ultimate",
          name: "Band Baja & Bhangra Crew",
          priceFromGbp: 2100,
          duration: "Morning & reception options",
          summary:
            "Ceremonial Band Baja paired with live Bhangra dancers.",
          includes: [
            "Band Baja Ensemble + Bhangra Dancers",
            "Coordinated Baraat arrival",
            "Tailored wedding schedule support",
          ],
        },
      ],
      faqs: [
        {
          question: "Can Band Baja perform outdoors at British country venues and London hotels?",
          answer:
            "Yes. Our brass and Dhol ensembles are 100% mobile and acoustic with zero power cables needed, making them ideal for manor driveways, hotel forecourts, Gurdwaras, and Mandirs.",
        },
        {
          question: "What happens if it rains during our morning Baraat procession?",
          answer:
            "Because no mains power or PA speakers are involved, the ensemble pivots immediately under covered hotel porte-cochères, marquees, or grand reception lobbies.",
        },
        {
          question: "How much does Wedding Band Baja hire cost in the UK?",
          answer:
            "Band Baja & Baraat bookings start from £250 (scaled to musician count and duration), Heritage ensembles from £1,350, and Band Baja + costumed Bhangra Dancers from £2,100.",
        },
        {
          question: "How early should we enquire for summer UK wedding dates?",
          answer:
            "May–September weekend Baraat slots book early across the Midlands, London, and Yorkshire, so we recommend checking date availability via our 5-step WhatsApp brief as soon as your venue is confirmed.",
        },
      ],
      seoTitle:
        "Punjabi Wedding Entertainment & Bhangra Band Baja UK (From £250) | 5.0★",
      seoDescription:
        "Hire a 5.0★ Bhangra band near you & mobile acoustic Band Baja for Sikh, Hindu & Punjabi wedding Baraats and Milni across the UK from £250. Call +44-7411496767 for instant quote.",
      keywords: [
        "bhangra band near me",
        "punjabi wedding entertainment",
        "Band Baja UK",
        "Wedding Band Baja UK",
        "Indian Wedding Brass Band UK",
        "Punjabi Baraat Band UK",
      ],
    },
  ],
  locations: UK_LOCATIONS,
  gallery: [
    {
      id: "gal-auth-1",
      title: "Crew Portrait — Collective Identity",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
      alt: "Punjab Bhangra Crew members in colourful traditional Punjabi costumes",
      location: "United Kingdom",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-2",
      title: "Stage Energy — Post-Performance Moment",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
      alt: "Punjab Bhangra Crew dancers gathered on stage in vibrant traditional attire",
      location: "United Kingdom",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-3",
      title: "Celebration in Traditional Dress",
      category: "Weddings",
      mediaType: "image",
      src: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
      alt: "Punjab Bhangra Crew formal group celebration in Punjabi wardis",
      location: "United Kingdom",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-4",
      title: "Punjab Meets Derby — Outdoor Showcase",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg",
      alt: "Punjab Bhangra Crew performing outdoors at a UK community celebration in Derby",
      location: "Derby, UK",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-5",
      title: "Community Stage Performance",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
      alt: "Punjab Bhangra Crew performing for a live community audience in the UK",
      location: "United Kingdom",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-6",
      title: "Outdoor Rhythm & Motion",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/8c3ff814-2a68-4d2f-894d-fcd3ce2a06d4.jpg",
      alt: "Bhangra dancers in motion at an outdoor UK community event",
      location: "United Kingdom",
      aspect: "wide",
      featured: true,
      isAuthentic: true,
    },
    {
      id: "gal-auth-7",
      title: "Night Performance Chemistry",
      category: "Weddings",
      mediaType: "image",
      src: "/images/authentic/a96c02ae-8081-45d9-8038-67eb6b7f2400.jpg",
      alt: "Punjab Bhangra Crew performing at a lively indoor evening celebration",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-auth-8",
      title: "Outdoor Formation",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/authentic/b7d99482-af83-4936-a7da-74b760fa5236.jpg",
      alt: "Coordinated outdoor Bhangra formation by Punjab Bhangra Crew",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-1",
      title: "Punjabi Dhol Crew with Drums",
      category: "Dhol Performances",
      mediaType: "image",
      src: "/images/drive/dhol-crew-drums.jpg",
      alt: "Punjab Bhangra Crew Dhol players in traditional Punjabi turbans with Dhol drums",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-1b",
      title: "Four Punjabi Performers in Traditional Vests",
      category: "Dhol Performances",
      mediaType: "image",
      src: "/images/drive/dhol-four-performers.jpg",
      alt: "Four Punjab Bhangra Crew performers in maroon vests and traditional turbans",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-2",
      title: "Interactive London Ballroom Workshop & Show",
      category: "Workshops",
      mediaType: "image",
      src: "/images/drive/workshop-london-ballroom.jpg",
      alt: "Punjab Bhangra Crew and Dhol players in a grand London ballroom",
      location: "London, UK",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-2b",
      title: "Corporate Cultural Event & Live Dhol",
      category: "Workshops",
      mediaType: "image",
      src: "/images/drive/workshop-corporate-dhol-1.jpg",
      alt: "Corporate cultural celebration and interactive Dhol session with UK staff",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-2c",
      title: "Corporate Team Engagement with Dhol",
      category: "Workshops",
      mediaType: "image",
      src: "/images/drive/workshop-corporate-dhol-2.jpg",
      alt: "Corporate employees celebrating with Punjab Bhangra Crew Dhol players",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-class-1",
      title: "Weekly Bhangra Class Studio Session",
      category: "Bhangra Classes",
      mediaType: "image",
      src: "/images/drive/class-studio-action.jpg",
      alt: "Adults and children dancing Bhangra together in our Derby studio class",
      location: "Derby, UK",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-class-2",
      title: "Derby Bhangra Class Students & Instructors",
      category: "Bhangra Classes",
      mediaType: "image",
      src: "/images/drive/class-studio-group.jpg",
      alt: "Group photo of Bhangra class students and instructors in Derby studio",
      location: "Derby, UK",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-3",
      title: "Live Punjabi Vocalist Performance",
      category: "Live Singing",
      mediaType: "image",
      src: "/images/drive/live-singing-portrait.jpg",
      alt: "Punjab Bhangra Crew live Punjabi vocalist in traditional embroidered vest and turban",
      location: "United Kingdom",
      aspect: "tall",
      objectPosition: "50% 8%",
      isAuthentic: true,
    },
    {
      id: "gal-supp-3b",
      title: "Traditional Vocal & Ceremonial Trio",
      category: "Live Singing",
      mediaType: "image",
      src: "/images/drive/perf-turban-trio.jpg",
      alt: "Three Punjab Bhangra Crew performers in gold and teal attire at a UK wedding",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-4",
      title: "Traditional Band Baja & Baraat Horse Procession",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/drive/band-baja-baraat-horse.jpg",
      alt: "Traditional Band Baja brass musicians and Dhol players leading a UK wedding Baraat horse",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-4b",
      title: "Ceremonial Brass & Dhol Band Baja Crew",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/drive/band-baja-blue.jpg",
      alt: "Band Baja brass musicians and Dhol players in light blue ceremonial uniforms",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-4c",
      title: "Maroon Vest Band Baja Procession",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/drive/band-baja-maroon.jpg",
      alt: "Band Baja brass and Dhol musicians marching outdoors in maroon vests",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-4d",
      title: "Navy & Gold Band Baja Ensemble",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/drive/band-baja-navy.jpg",
      alt: "Band Baja musicians in navy and gold vests with trumpets and Dhols",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-perf-1",
      title: "Diwali Festival Stage Show with Saaps",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/drive/perf-diwali-saaps.jpg",
      alt: "Four Punjab Bhangra Crew dancers holding saaps at a UK Diwali festival",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-perf-2",
      title: "High-Energy Stage Jump at Diwali",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/drive/perf-diwali-jump.jpg",
      alt: "Punjab Bhangra Crew dancers jumping on stage in traditional purple wardis",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
    {
      id: "gal-supp-perf-3",
      title: "Full Festival Stage Bhangra Formation",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/drive/perf-diwali-stage-wide.jpg",
      alt: "Wide stage shot of Punjab Bhangra Crew performing at a UK festival",
      location: "United Kingdom",
      aspect: "wide",
      isAuthentic: true,
    },
  ],
  testimonials: [
    {
      id: "gmb-1",
      clientName: "Harman Bhullar",
      roleOrEvent: "5.0★ Google Review • 4 months ago",
      location: "United Kingdom",
      quote:
        "We had an amazing experience with Punjab Bhangra Crew. Their performance was full of energy, professionalism, and authentic Punjabi culture. Boys were incredibly talented, arrived on time, and got everyone involved with their performance making the event unforgettable. Highly recommended Punjab Bhangra crew.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-2",
      clientName: "Karan Kalsi",
      roleOrEvent: "5.0★ Google Review • 2 weeks ago",
      location: "United Kingdom",
      quote:
        "Punjab Bhangra Crew delivered an amazing performance from start to finish! Their energy, talent, and passion for Bhangra were incredible, and they kept the crowd entertained throughout. Professional, vibrant, and full of enthusiasm – I would highly recommend them for any event. A truly unforgettable experience!",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-3",
      clientName: "The Jashan Beats",
      roleOrEvent: "5.0★ Google Review • 4 months ago",
      location: "United Kingdom",
      quote:
        "An amazing Bhangra group with incredible energy, talent, and professionalism! Their performances are full of passion and perfectly capture the true spirit of Punjabi culture. Whether it's a wedding, college event, or cultural festival, they create an unforgettable atmosphere.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-4",
      clientName: "Rahul Saini",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "United Kingdom",
      quote:
        "If you want to take your wedding or event to the next level, punjab bhangra crew is the one! Incredible dancers, amazing stage presence, and nonstop energy throughout the performance.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-5",
      clientName: "Amardeep Kalsi",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "Derby, UK",
      quote:
        "Punjab Bhangra Crew is the best kind of weekly Bhangra session with full of high-energy. I've been going for nearly three years, and every class has that proper family-waali vibe. They also smash performances — from weddings to corporate events.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-6",
      clientName: "Bhinder Randhawa",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "United Kingdom",
      quote:
        "A fantastic set up to enable all communities to come together and enjoy weekly bhangra classes! Great to hire for corporate/special events. Will definitely bring the vibes and energy.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-7",
      clientName: "Manmeet Kaur",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "Derby, UK",
      quote:
        "Amazing group my son joined about 6 years ago. He can not wait for Tuesday to go and do Bhangra with the team. You doing amazing job Punjab Bhangra crew.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-8",
      clientName: "Sarbjit Kumar",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "Derby, UK",
      quote:
        "Best Bhangra classes I ever come across. Great to see even younger children pick up as it is perfectly explained in each move and corrected if they are not doing it right. Highly recommend.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-9",
      clientName: "Simran Rayat",
      roleOrEvent: "5.0★ Google Review • 6 months ago",
      location: "United Kingdom",
      quote:
        "Established since 2011, they are doing really good work and running bhangra class. We really enjoy while they are performing. Highly recommend for wedding events, jaggo, bolliyan.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
    {
      id: "gmb-10",
      clientName: "Rubal Singh",
      roleOrEvent: "5.0★ Google Review • 4 months ago",
      location: "United Kingdom",
      quote:
        "Excellent Bhangra lessons and performances as well. I am glad I came across your team. Keep up the good work.",
      serviceTag: "Google Review",
      verifiedLabel: "Verified 5.0★ Google Review",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      category: "Booking",
      question: "How do I enquire and book Punjab Bhangra Crew in the UK?",
      answer:
        "Submit your event brief in under 60 seconds using our 5-step booking form at punjabbhangracrew.com/book (which opens directly in WhatsApp), or call +44-7411496767 / email contact@punjabbhangracrew.com. Availability, cast size, and fixed GBP pricing are confirmed directly with founder Harjit Singh—with zero third-party agency markup.",
    },
    {
      id: "faq-2",
      category: "General",
      question: "How much does it cost to hire Dhol players or Bhangra dancers in the UK?",
      answer:
        "All Punjab Bhangra Crew services start from £250 in the UK — including solo Punjabi Dhol players, private Bhangra choreography, corporate workshops, live Punjabi singers, Bhangra dance troupes, and Band Baja bookings, with larger ensembles scaling to your guest count and running order.",
    },
    {
      id: "faq-3",
      category: "General",
      question: "Where is Punjab Bhangra Crew based and which UK cities do you cover?",
      answer:
        "Established in 2011 and headquartered at 28 Chelleston Road, DE24 9AE, Derby, Derbyshire, England, we perform across 59+ UK hubs including Derby, Nottingham, Leicester, Loughborough, Burton upon Trent, Stoke-on-Trent, Birmingham, Wolverhampton, Solihull, Coventry, London, Southall, Wembley, Ilford, Harrow, Slough, Windsor, Milton Keynes, Manchester, Liverpool, Leeds, Bradford, Sheffield, Bristol, Cardiff, Glasgow, and Edinburgh.",
    },
    {
      id: "faq-4",
      category: "dhol-players",
      question: "Can we hire Dhol Players for both wedding entrances and live DJ dancefloor sets?",
      answer:
        "Yes. Our professional Dhol players perform at morning Baraats, Gurdwara and Mandir Milni welcomes, pre-wedding Jaggo & Boliyan nights, couple reception entrances, and peak-time live DJ x Dhol fusion sets across Bhangra, Bollywood, UK garage, and house.",
    },
    {
      id: "faq-5",
      category: "Corporate",
      question: "Do you run Corporate Bhangra Workshops for Diwali, Vaisakhi, SAHM & away days?",
      answer:
        "Yes. Our 30–90 minute interactive Bhangra workshops (and optional 10–15 minute costumed troupe showcases) require zero dance experience or sportswear, making them ideal for UK workplace Diwali celebrations, Vaisakhi, South Asian Heritage Month (18 July – 17 August), conference energisers, schools, and universities.",
    },
    {
      id: "faq-6",
      category: "bhangra-classes",
      question: "When are your weekly Bhangra classes in Derby and are beginners and children welcome?",
      answer:
        "Our 5.0-star rated community Bhangra classes run weekly on Tuesdays in Derby, welcoming adults, complete beginners, and younger children with step-by-step coaching in traditional Punjabi folk moves like Dhamal and Baithkan, alongside private UK wedding Sangeet choreography.",
    },
    {
      id: "faq-7",
      category: "Weddings",
      question: "Do you perform for Sikh, Punjabi, Hindu, Muslim, and multicultural fusion weddings?",
      answer:
        "Yes. Since 2011 we have tailored ceremonial music and dance for Sikh Anand Karaj Baraats & Milnis, Punjabi Jaggo & Boliyan nights, Hindu Jaan & Mandap arrivals, Muslim Nikah & Walima entrances, and mixed-heritage British fusion receptions.",
    },
    {
      id: "faq-8",
      category: "Weddings",
      question: "Can we combine Band Baja, Dhol Players, Live Singing, and Bhangra Dancers in one package?",
      answer:
        "Yes. Bundling morning Band Baja, evening Dhol entrance, and a 4-to-8 dancer Bhangra troupe or live vocalist under one Punjab Bhangra Crew booking keeps traditional wardrobe cohesive and reduces duplicate travel costs.",
    },
    {
      id: "faq-9",
      category: "dhol-players",
      question: "Are Dhol Players and Band Baja suitable for UK venues with sound limiters or rain?",
      answer:
        "Yes. Because our Dhol drums and Band Baja brass instruments are 100% mobile and acoustic with zero mains cables, we adapt playing dynamics to respect hotel decibel limiters and can pivot indoors or under porte-cochères instantly if British weather turns.",
    },
    {
      id: "faq-10",
      category: "Booking",
      question: "How far in advance should we book for summer weddings or autumn Diwali events?",
      answer:
        "Peak summer wedding weekends (May to September) and corporate Diwali dates (October to November) fill early across the UK, so we recommend checking availability as soon as your date is confirmed—though we also accommodate short-notice midweek and weekend enquiries whenever possible.",
    },
  ],
  articles: BLOG_ARTICLES,
  enquiries: [],
};
