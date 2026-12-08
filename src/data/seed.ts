import { SiteStore } from "@/types";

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
      "Punjab Bhangra Crew — Official UK website: punjabbhangracrew.com. Business registration details configurable in Admin.",
    insuranceNote:
      "Performance requirements, venue logistics, and compliance documentation are confirmed directly with event organisers during booking.",
    heroHeadline: "Tradition. Energy. Extraordinary Experiences.",
    heroSubheadline:
      "Discover authentic Punjabi entertainment for weddings, corporate events, cultural celebrations and unforgettable experiences across the United Kingdom.",
    brandIntroTitle:
      "A Crew Built Around Punjabi Rhythm, Colour and Collective Presence",
    brandIntroBody:
      "Punjab Bhangra Crew is the UK performance collective led by Harjit Singh, rooted in Punjab and performing across Britain. Built on disciplined formations, traditional dhol-led energy, and warm crowd connection, we bring authentic Punjabi music, dance, and ceremonial presence to weddings, corporate gatherings, community festivals, and private celebrations.",
    instagramUrl:
      "https://www.instagram.com/punjab_bhangra_crew?avpt=MTJvYzJwN2ptOXNtbw%3D%3D&utm_source=qr",
    facebookUrl: "https://www.facebook.com/",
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
      heroImage: "/images/authentic/8c3ff814-2a68-4d2f-894d-fcd3ce2a06d4.jpg",
      heroAlt:
        "Punjabi dhol player performing in tailored traditional attire at a UK evening celebration",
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
          priceFromGbp: 350,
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
          priceFromGbp: 650,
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
          priceFromGbp: 1200,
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
            "Yes. Our drummers regularly perform live fusion sets with wedding and club DJs across Bhangra, Bollywood, garage, house, and R&B.",
        },
        {
          question:
            "Are dhol performances suitable for UK hotels with sound limiters?",
          answer:
            "Yes. We adapt drum placement and playing dynamics to respect venue acoustic policies while preserving full visual and rhythmic impact.",
        },
      ],
      seoTitle: "Professional Dhol Players UK | Punjab Bhangra Crew",
      seoDescription:
        "Book authentic Punjabi dhol players across the UK with Punjab Bhangra Crew. Grand wedding entrances, Baraats, receptions, and corporate events.",
      keywords: [
        "Dhol Players UK",
        "Punjab Bhangra Crew Dhol",
        "Wedding Dhol Players UK",
      ],
    },
    {
      slug: "bhangra-classes",
      title: "Bhangra Dance Classes",
      shortTitle: "Bhangra Classes",
      tagline:
        "Welcoming, technique-led Bhangra tuition for beginners, wedding parties, and community groups",
      heroImage: "/images/authentic/29a81c23-c42d-45e5-ba87-f78731b8832f.jpg",
      heroAlt:
        "Participants learning Bhangra dance steps in a sunlit contemporary UK dance studio",
      intro:
        "Bhangra is at its best when everyone feels invited into the rhythm. Our Bhangra Dance Classes offer structured, joyful tuition across foundational footwork, shoulder movement, and authentic Punjabi musicality.",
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
          priceFromGbp: 140,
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
          question: "Do we need previous dance experience to join?",
          answer:
            "No prior experience is needed. Every class starts with foundational rhythm and steps tailored to the group.",
        },
        {
          question: "Can you choreograph a family surprise for a Sangeet?",
          answer:
            "Yes. We regularly work with couples, siblings, and parents to create joyful, manageable routines.",
        },
      ],
      seoTitle: "Bhangra Dance Classes UK | Punjab Bhangra Crew",
      seoDescription:
        "Join welcoming Bhangra dance classes and private wedding choreography sessions across the UK with Punjab Bhangra Crew.",
      keywords: [
        "Bhangra Classes UK",
        "Bhangra Dance Classes",
        "Wedding Bhangra Choreography UK",
      ],
    },
    {
      slug: "live-singing",
      title: "Live Singing & Musical Entertainment",
      shortTitle: "Live Singing",
      tagline:
        "Soulful Punjabi, Sufi, folk, and celebratory vocals tailored to your event atmosphere",
      heroImage: "/images/authentic/a96c02ae-8081-45d9-8038-67eb6b7f2400.jpg",
      heroAlt:
        "Punjabi vocalist singing on an intimate warmly lit stage with live acoustic accompaniment",
      intro:
        "Live vocal performance brings unmistakable warmth and emotional depth to an occasion. Our singers bridge timeless Punjabi folk and Sufi melodies with upbeat celebratory favourites.",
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
          priceFromGbp: 750,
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
          priceFromGbp: 1450,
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
          priceFromGbp: 2800,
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
          question: "Can we request specific Punjabi or Bollywood songs?",
          answer:
            "Yes. We consult with you beforehand to build a setlist that reflects your family favourites and event mood.",
        },
        {
          question: "Can live singing be paired with a DJ for the rest of the night?",
          answer:
            "Yes, many clients book a live vocal showcase between dinner and the main DJ dancefloor set.",
        },
      ],
      seoTitle: "Live Punjabi Singers UK | Punjab Bhangra Crew",
      seoDescription:
        "Book live Punjabi singers, Sufi acoustic duos, and musical entertainment across the UK with Punjab Bhangra Crew.",
      keywords: [
        "Live Punjabi Singers UK",
        "Punjabi Live Music UK",
        "Asian Wedding Singers UK",
      ],
    },
    {
      slug: "bhangra-performances",
      title: "Professional Bhangra Dance Performances",
      shortTitle: "Bhangra Performances",
      tagline:
        "Disciplined formations, traditional costumes, and joyful Punjabi energy on every stage",
      heroImage: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
      heroAlt:
        "Punjab Bhangra Crew dancers gathered together in colourful traditional Punjabi costumes after a live stage performance",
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
          priceFromGbp: 950,
          duration: "Confirmed to your schedule",
          summary:
            "Four Bhangra performers delivering a crisp, high-energy showcase.",
          includes: [
            "4 Bhangra Performers",
            "Traditional Punjabi costumes",
            "Optional guest dancefloor invite",
          ],
        },
        {
          id: "perf-sextet",
          name: "Featured Crew & Live Dhol",
          priceFromGbp: 1450,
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
          priceFromGbp: 2200,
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
            "We adapt our formations to your venue dimensions, from intimate hotel dancefloors to large festival stages.",
        },
        {
          question: "Can we combine a Bhangra performance with live dhol players?",
          answer:
            "Yes, pairing our dancers with live dhol players is one of our most popular options for weddings and corporate galas.",
        },
      ],
      seoTitle: "Professional Bhangra Dance Performances UK | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew for authentic Bhangra dance performances at UK weddings, cultural festivals, and corporate celebrations.",
      keywords: [
        "Bhangra Entertainment UK",
        "Punjab Bhangra Crew Performances",
        "Hire Bhangra Dancers UK",
      ],
    },
    {
      slug: "bhangra-workshops",
      title: "Bhangra Workshops",
      shortTitle: "Bhangra Workshops",
      tagline:
        "Interactive team-building, cultural awareness, and educational Bhangra workshops",
      heroImage: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
      heroAlt:
        "Diverse corporate team participating joyfully in an interactive Bhangra workshop",
      intro:
        "Our Bhangra Workshops turn passive audiences into active participants. Designed for UK workplaces, universities, schools, and cultural programmes, every session blends accessible movement with genuine Punjabi cultural storytelling.",
      description: [
        "In corporate and educational settings, shared physical rhythm breaks down social barriers faster than almost any other team activity. Within minutes, colleagues who have never danced before are moving together in time to the beat.",
        "Each workshop begins with a warm introduction to Punjabi culture and the roots of Bhangra, followed by step-by-step instruction that accommodates all fitness levels and abilities. By the end of the session, the entire room performs a joyful group routine together.",
        "Whether you are planning a Diwali or Vaisakhi workplace celebration, a Diversity & Inclusion (DEI) programme, a conference energiser, or a university enrichment day, we tailor the pace, tone, and group size to your brief.",
      ],
      suitableEvents: [
        "Corporate Team-Building and Away Days",
        "Workplace Diwali and Cultural Awareness Events",
        "Diversity, Equity and Inclusion (DEI) Programmes",
        "Conference Icebreakers and Energisers",
        "University Societies and Freshers Weeks",
        "Schools and Community Enrichment Days",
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
          priceFromGbp: 550,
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
          priceFromGbp: 680,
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
          question: "Do participants need sportswear or dance shoes?",
          answer:
            "No — workshops are designed so colleagues can participate comfortably in smart-casual or office attire.",
        },
        {
          question: "Can we host a workshop inside our office or conference hotel?",
          answer:
            "Yes. We regularly adapt sessions for office atriums, boardrooms, conference halls, and outdoor lawns.",
        },
      ],
      seoTitle: "Corporate Bhangra Workshops UK | Punjab Bhangra Crew",
      seoDescription:
        "Book interactive Bhangra workshops for UK corporate team building, workplace Diwali celebrations, DEI events, schools, and universities.",
      keywords: [
        "Bhangra Workshops UK",
        "Corporate Bhangra Workshops",
        "Cultural Team Building UK",
      ],
    },
    {
      slug: "band-baja",
      title: "Traditional Band Baja & Wedding Processions",
      shortTitle: "Band Baja",
      tagline:
        "Festive brass, ceremonial dhol, and joyous Baraat processions across the United Kingdom",
      heroImage: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
      heroAlt:
        "Traditional Band Baja brass musicians and dhol players leading a wedding Baraat outside a British manor house",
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
          priceFromGbp: 1350,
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
          priceFromGbp: 2100,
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
          priceFromGbp: 2950,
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
          question: "Can Band Baja perform outdoors at British country venues?",
          answer:
            "Yes. Our ensembles are fully mobile and acoustic, making them ideal for manor driveways, hotel courtyards, and outdoor wedding lawns.",
        },
        {
          question: "How early should we enquire for summer wedding dates?",
          answer:
            "Peak summer weekends book well in advance, so we recommend reaching out as soon as your wedding date and venue are confirmed.",
        },
      ],
      seoTitle: "Wedding Band Baja UK | Punjab Bhangra Crew",
      seoDescription:
        "Hire traditional Band Baja and dhol players for UK wedding Baraats, Milni ceremonies, and festive processions with Punjab Bhangra Crew.",
      keywords: [
        "Band Baja UK",
        "Wedding Band Baja UK",
        "Punjabi Baraat Entertainment UK",
      ],
    },
  ],
  locations: [
    {
      slug: "stoke-on-trent",
      city: "Stoke-on-Trent",
      region: "Staffordshire",
      active: true,
      headline: "Punjab Bhangra Crew in Stoke-on-Trent",
      description:
        "Delivering vibrant Bhangra performances, dhol players, live singing, and wedding entertainment across Stoke-on-Trent and Staffordshire.",
      highlights: [
        "Weddings, Baraats, and evening reception showcases",
        "Corporate team-building and cultural workshops",
        "Quick travel from our Derby base",
      ],
      travelNote: "Direct Midlands & Staffordshire coverage from Derby.",
      seoTitle: "Bhangra & Dhol Players Stoke-on-Trent | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Stoke-on-Trent for dhol players, Bhangra performances, weddings, and corporate events.",
    },
    {
      slug: "burton-upon-trent",
      city: "Burton upon Trent",
      region: "Staffordshire",
      active: true,
      headline: "Punjab Bhangra Crew in Burton upon Trent",
      description:
        "Serving Burton upon Trent and East Staffordshire with authentic Punjabi dhol players, Bhangra performances, and Band Baja processions.",
      highlights: [
        "Local wedding Baraats and Milni welcomes",
        "Reception dancefloor showcases and Sangeet nights",
        "Community and private celebrations",
      ],
      travelNote: "Minutes from our Derby base.",
      seoTitle: "Dhol Players & Bhangra Burton upon Trent | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Burton upon Trent for authentic dhol players, Bhangra dances, and wedding entertainment.",
    },
    {
      slug: "mansfield",
      city: "Mansfield",
      region: "Nottinghamshire",
      active: true,
      headline: "Punjab Bhangra Crew in Mansfield",
      description:
        "Bringing authentic Punjabi rhythm, dhol percussion, and Bhangra showcases to weddings, corporate events, and celebrations in Mansfield.",
      highlights: [
        "Weddings, receptions, and family celebrations",
        "Interactive Bhangra workshops for groups and schools",
        "Direct coverage across Nottinghamshire",
      ],
      travelNote: "Direct East Midlands coverage from Derby.",
      seoTitle: "Bhangra & Dhol Players Mansfield | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Mansfield for dhol players, Bhangra performances, and cultural workshops.",
    },
    {
      slug: "london",
      city: "London",
      region: "Greater London",
      active: true,
      headline: "Punjab Bhangra Crew in London",
      description:
        "Delivering authentic Bhangra performances, dhol players, live music, and corporate workshops across Central London, Mayfair, Canary Wharf, and Greater London.",
      highlights: [
        "Experienced with London hotel and venue event schedules",
        "Corporate Diwali, DEI, and team-building Bhangra workshops",
        "Wedding Baraats, Sangeets, and evening receptions",
      ],
      travelNote: "Nationwide UK bookings — travel confirmed in your quote.",
      seoTitle: "Dhol Players & Bhangra Entertainment London | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in London for authentic Bhangra performances, dhol players, live singing, and corporate workshops.",
    },
    {
      slug: "birmingham",
      city: "Birmingham",
      region: "West Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Birmingham & West Midlands",
      description:
        "Bringing traditional Punjabi rhythm, Bhangra showcases, dhol percussion, and Band Baja processions to Birmingham, Solihull, and the West Midlands.",
      highlights: [
        "Weddings, receptions, and community festivals across the Midlands",
        "Corporate celebrations and university cultural events",
        "Synchronised Bhangra formations and live dhol sets",
      ],
      travelNote: "Direct Midlands coverage.",
      seoTitle: "Bhangra & Dhol Players Birmingham | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Birmingham and the West Midlands for weddings, corporate events, and cultural celebrations.",
    },
    {
      slug: "derby",
      city: "Derby",
      region: "East Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Derby",
      description:
        "Celebrating Punjabi culture across Derby and Derbyshire with authentic Bhangra performances, community showcases, and wedding entertainment.",
      highlights: [
        "Community festivals and outdoor celebrations in Derby",
        "Wedding entrances, Sangeets, and family events",
        "Tailored group Bhangra performances",
      ],
      travelNote: "Direct East Midlands coverage.",
      seoTitle: "Bhangra Entertainment Derby | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Derby for authentic Bhangra performances, dhol players, and cultural celebrations.",
    },
    {
      slug: "manchester",
      city: "Manchester",
      region: "North West England",
      active: true,
      headline: "Punjab Bhangra Crew in Manchester",
      description:
        "High-energy Punjabi Bhangra performances, dhol players, and interactive corporate workshops for Manchester and North West venues.",
      highlights: [
        "Corporate team-building and cultural diversity workshops",
        "Luxury weddings and receptions across Greater Manchester",
        "Live vocalists and traditional Band Baja",
      ],
      travelNote: "North West England coverage.",
      seoTitle: "Bhangra & Dhol Players Manchester | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Manchester for wedding entertainment, dhol players, and corporate Bhangra workshops.",
    },
    {
      slug: "leicester",
      city: "Leicester",
      region: "East Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Leicester",
      description:
        "Supporting Leicester weddings, Sangeet nights, and cultural festivals with traditional Bhangra choreography, dhol percussion, and Band Baja.",
      highlights: [
        "Asian and Punjabi wedding entertainment specialists",
        "Morning Baraat and evening reception showcases",
        "Family and bridal party Bhangra tuition",
      ],
      travelNote: "Direct East Midlands coverage.",
      seoTitle: "Asian Wedding Entertainment Leicester | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Leicester for dhol players, Bhangra performances, and Band Baja.",
    },
    {
      slug: "coventry",
      city: "Coventry",
      region: "West Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Coventry",
      description:
        "Delivering vibrant Bhangra performances, dhol players, and university/corporate workshops across Coventry and Warwickshire.",
      highlights: [
        "University cultural events and society showcases",
        "Weddings and private celebrations",
        "Flexible solo to full-crew bookings",
      ],
      travelNote: "Midlands coverage.",
      seoTitle: "Bhangra & Dhol Players Coventry | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Coventry for weddings, university events, and Bhangra workshops.",
    },
    {
      slug: "wolverhampton",
      city: "Wolverhampton",
      region: "West Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Wolverhampton",
      description:
        "Authentic Punjabi dhol players, Band Baja, and Bhangra performances for weddings and community celebrations in Wolverhampton.",
      highlights: [
        "Traditional Baraat and Gurdwara arrivals",
        "Reception dancefloor showcases",
        "Community and cultural festivals",
      ],
      travelNote: "Midlands coverage.",
      seoTitle: "Dhol Players & Band Baja Wolverhampton | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Wolverhampton for authentic dhol players, Band Baja, and Bhangra.",
    },
    {
      slug: "leeds",
      city: "Leeds",
      region: "West Yorkshire",
      active: true,
      headline: "Punjab Bhangra Crew in Leeds & Yorkshire",
      description:
        "Bringing live Punjabi music, Bhangra dancers, and interactive corporate workshops to Leeds and Yorkshire.",
      highlights: [
        "Corporate away days and Diwali events",
        "Yorkshire weddings and receptions",
        "Synchronised dhol and dance sets",
      ],
      travelNote: "Yorkshire coverage.",
      seoTitle: "Bhangra & Dhol Players Leeds | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Leeds and Yorkshire for weddings and corporate events.",
    },
    {
      slug: "nottingham",
      city: "Nottingham",
      region: "East Midlands",
      active: true,
      headline: "Punjab Bhangra Crew in Nottingham",
      description:
        "Curated Punjabi entertainment for weddings, university balls, and corporate celebrations across Nottinghamshire.",
      highlights: [
        "University and corporate showcases",
        "Wedding dhol players and live singers",
        "Tailored enquiries and quotes",
      ],
      travelNote: "East Midlands coverage.",
      seoTitle: "Bhangra & Dhol Players Nottingham | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Nottingham for dhol players, Bhangra dances, and workshops.",
    },
    {
      slug: "bristol",
      city: "Bristol",
      region: "South West England",
      active: true,
      headline: "Punjab Bhangra Crew in Bristol",
      description:
        "Authentic Punjabi music, dance, and percussion for weddings, corporate events, and festivals in Bristol and the South West.",
      highlights: [
        "Countryside wedding Baraats and receptions",
        "Corporate and festival Bhangra workshops",
        "Acoustic Band Baja ensembles",
      ],
      travelNote: "South West UK coverage.",
      seoTitle: "Punjabi Wedding Entertainment Bristol | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Bristol for dhol players, Bhangra performances, and workshops.",
    },
    {
      slug: "sheffield",
      city: "Sheffield",
      region: "South Yorkshire",
      active: true,
      headline: "Punjab Bhangra Crew in Sheffield",
      description:
        "Bringing live Punjabi dhol players, Bhangra performers, and interactive workshops to weddings and corporate events in Sheffield.",
      highlights: [
        "Weddings, receptions, and university events in Sheffield",
        "Corporate team-building Bhangra workshops",
        "Direct South Yorkshire coverage from Derby",
      ],
      travelNote: "Direct East Midlands to South Yorkshire coverage.",
      seoTitle: "Dhol Players & Bhangra Performances Sheffield | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Sheffield for dhol players, Bhangra dancers, and corporate workshops.",
    },
    {
      slug: "bradford",
      city: "Bradford",
      region: "West Yorkshire",
      active: true,
      headline: "Punjab Bhangra Crew in Bradford",
      description:
        "Authentic Punjabi wedding entertainment, Baraat Band Baja, and Bhangra showcases across Bradford and West Yorkshire.",
      highlights: [
        "Asian wedding Baraats and grand reception entrances",
        "Synchronised Bhangra dance showcases",
        "Live vocalists and dhol fusion",
      ],
      travelNote: "West Yorkshire coverage.",
      seoTitle: "Asian Wedding Entertainment & Dhol Players Bradford | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Bradford for dhol players, Bhangra performances, and Band Baja.",
    },
    {
      slug: "wembley",
      city: "Wembley",
      region: "North West London",
      active: true,
      headline: "Punjab Bhangra Crew in Wembley",
      description:
        "Delivering high-impact Bhangra performances, dhol percussion, and Band Baja processions for Wembley's premier wedding and event venues.",
      highlights: [
        "Banqueting suites & luxury reception entrances",
        "Morning Baraat and Milni dhol ensembles",
        "Live Punjabi vocalists & DJ fusion",
      ],
      travelNote: "London & Home Counties coverage.",
      seoTitle: "Dhol Players & Bhangra Performances Wembley | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Wembley for wedding dhol players, Bhangra dancers, and Band Baja.",
    },
    {
      slug: "southall",
      city: "Southall",
      region: "West London",
      active: true,
      headline: "Punjab Bhangra Crew in Southall",
      description:
        "Celebrating Punjabi heritage in Southall with traditional dhol players, Band Baja processions, and energetic Bhangra showcases.",
      highlights: [
        "Gurdwara Baraat arrivals and Milni fanfare",
        "Sangeet choreography and reception showcases",
        "Authentic traditional wardis and folk rhythm",
      ],
      travelNote: "West London coverage.",
      seoTitle: "Punjabi Dhol Players & Bhangra Southall | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Southall for authentic dhol players, Bhangra performances, and Band Baja.",
    },
    {
      slug: "slough",
      city: "Slough",
      region: "Berkshire",
      active: true,
      headline: "Punjab Bhangra Crew in Slough & Berkshire",
      description:
        "Serving Slough, Windsor, and Berkshire luxury hotel venues with coordinated dhol players, Bhangra dancers, and Band Baja.",
      highlights: [
        "Berkshire manor & hotel wedding entrances",
        "Corporate cultural and Diwali events",
        "Full evening dancefloor sets",
      ],
      travelNote: "Berkshire & Thames Valley coverage.",
      seoTitle: "Dhol Players & Bhangra Entertainment Slough | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Slough and Berkshire for weddings, dhol players, and Bhangra shows.",
    },
    {
      slug: "milton-keynes",
      city: "Milton Keynes",
      region: "Buckinghamshire",
      active: true,
      headline: "Punjab Bhangra Crew in Milton Keynes",
      description:
        "Providing Bhangra performances, dhol players, and corporate workshops across Milton Keynes and Buckinghamshire.",
      highlights: [
        "Corporate away days and team-building workshops",
        "Wedding Baraats and reception entrances",
        "Live Punjabi singing and acoustic duos",
      ],
      travelNote: "Midlands to South East corridor coverage.",
      seoTitle: "Bhangra & Dhol Players Milton Keynes | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Milton Keynes for weddings, corporate workshops, and dhol players.",
    },
    {
      slug: "glasgow",
      city: "Glasgow",
      region: "Scotland",
      active: true,
      headline: "Punjab Bhangra Crew in Glasgow",
      description:
        "Bringing vibrant Punjabi Bhangra performances, dhol drummers, and cultural showcases to Glasgow weddings and festivals.",
      highlights: [
        "Scottish Asian wedding entrances & receptions",
        "Corporate & university cultural programmes",
        "Nationwide touring crew",
      ],
      travelNote: "Scheduled Scottish bookings.",
      seoTitle: "Dhol Players & Bhangra Performances Glasgow | Punjab Bhangra Crew",
      seoDescription:
        "Hire Punjab Bhangra Crew in Glasgow, Scotland for Punjabi weddings, dhol players, and Bhangra shows.",
    },
    {
      slug: "edinburgh",
      city: "Edinburgh",
      region: "Scotland",
      active: true,
      headline: "Punjab Bhangra Crew in Edinburgh",
      description:
        "Pairing Edinburgh's historic venues with authentic Punjabi dhol percussion, Bhangra choreography, and live music.",
      highlights: [
        "Hotel & historic hall wedding receptions",
        "Corporate conference energisers & cultural nights",
        "Nationwide touring ensemble",
      ],
      travelNote: "Scheduled Scottish bookings.",
      seoTitle: "Punjabi Entertainment & Dhol Players Edinburgh | Punjab Bhangra Crew",
      seoDescription:
        "Book Punjab Bhangra Crew in Edinburgh for luxury weddings, dhol players, and Bhangra performances.",
    },
  ],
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
      title: "Dhol Entrance (Editorial Visual)",
      category: "Dhol Performances",
      mediaType: "image",
      src: "/images/authentic/8c3ff814-2a68-4d2f-894d-fcd3ce2a06d4.jpg",
      alt: "Promotional editorial visual of a Punjabi dhol performer in black velvet bandhgala",
      location: "UK Editorial Visual",
      aspect: "tall",
      isAuthentic: false,
    },
    {
      id: "gal-supp-2",
      title: "Corporate Workshop (Editorial Visual)",
      category: "Workshops",
      mediaType: "image",
      src: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
      alt: "Promotional editorial visual of an interactive corporate Bhangra workshop",
      location: "UK Editorial Visual",
      aspect: "square",
      isAuthentic: false,
    },
    {
      id: "gal-supp-3",
      title: "Live Vocal Showcase (Editorial Visual)",
      category: "Live Singing",
      mediaType: "image",
      src: "/images/authentic/a96c02ae-8081-45d9-8038-67eb6b7f2400.jpg",
      alt: "Promotional editorial visual of a Punjabi live vocalist on stage",
      location: "UK Editorial Visual",
      aspect: "tall",
      isAuthentic: false,
    },
    {
      id: "gal-supp-4",
      title: "Manor Baraat & Band Baja (Editorial Visual)",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
      alt: "Promotional editorial visual of traditional Band Baja outside an English manor",
      location: "UK Editorial Visual",
      aspect: "wide",
      isAuthentic: false,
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
        "I know this bhangra group since 2013, they are doing really good work and running bhangra class. We really enjoy while they are performing. Highly recommend for wedding events, jaggo, bolliyan.",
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
        "You can submit your event brief in under a minute using our 5-step booking form at punjabbhangracrew.com/book (which opens directly in WhatsApp), or call +44-7411496767 / email contact@punjabbhangracrew.com. Availability, cast size, and timings are confirmed directly with you.",
    },
    {
      id: "faq-2",
      category: "General",
      question: "Which UK cities and regions does Punjab Bhangra Crew cover?",
      answer:
        "Based at 28 Chelleston Road, DE24 9AE, Derby, Derbyshire, England, we perform across Derby, Nottingham, Stoke-on-Trent, Burton upon Trent, Mansfield, Birmingham, Leicester, Coventry, Wolverhampton, Manchester, Leeds, Bristol, and London.",
    },
    {
      id: "faq-3",
      category: "dhol-players",
      question: "Can we hire Dhol Players for both wedding entrances and DJ dancefloor sets?",
      answer:
        "Yes. Our professional dhol players perform at morning Baraats, Milni welcomes, bride and groom reception entrances, and live DJ-dhol fusion sets across Bhangra, Bollywood, garage, and house.",
    },
    {
      id: "faq-4",
      category: "Corporate",
      question: "Do you offer Corporate Bhangra Workshops for UK workplaces and universities?",
      answer:
        "Yes. Our interactive Bhangra workshops are designed for corporate team building, employee engagement, Diwali workplace celebrations, DEI programmes, conferences, schools, and university events across the UK.",
    },
    {
      id: "faq-5",
      category: "bhangra-classes",
      question: "Are your weekly Bhangra classes in Derby suitable for beginners and children?",
      answer:
        "Yes. As noted across our 5.0-star Google Reviews, our weekly Derby Bhangra classes welcome adults, beginners, and younger children with step-by-step guidance in a friendly community setting.",
    },
    {
      id: "faq-6",
      category: "Weddings",
      question: "Can we combine Band Baja, Dhol Players, and Bhangra Dancers for one wedding?",
      answer:
        "Yes. Many couples book Band Baja for the morning Baraat, dhol players for the evening reception entrance, and a Bhangra dance showcase or live singer later in the evening within a single enquiry.",
    },
    {
      id: "faq-7",
      category: "dhol-players",
      question: "Can Dhol Players perform at UK hotel venues with sound limiters?",
      answer:
        "Yes. We coordinate with your venue manager, toastmaster, and DJ beforehand, adapting drum placement and playing dynamics to respect hotel acoustic policies.",
    },
    {
      id: "faq-8",
      category: "Booking",
      question: "How far in advance should we book for summer weddings or Diwali events?",
      answer:
        "Peak summer wedding weekends (May to September) and autumn Diwali/corporate dates (October to December) fill quickly, so we recommend enquiring as soon as your date is confirmed.",
    },
  ],
  articles: [
    {
      id: "art-1",
      slug: "bringing-authentic-punjabi-bhangra-to-uk-celebrations",
      title: "Bringing Authentic Punjabi Bhangra to UK Celebrations",
      excerpt:
        "Why disciplined formations, live dhol timing, and traditional wardis create unforgettable moments on British stages.",
      content: [
        "Bhangra carries centuries of Punjabi harvest joy, rhythm, and community spirit. On modern UK wedding and festival stages, preserving that warmth alongside crisp stage discipline is what makes a performance memorable.",
        "Led by Harjit Singh from Derby, Derbyshire, Punjab Bhangra Crew focuses on cohesive group formations, traditional dress, and genuine audience connection — reflected in our 5.0-star rating across 42 Google Reviews.",
        "Whether opening a corporate awards gala in London, welcoming guests to a community celebration in Nottingham or Stoke-on-Trent, or framing a newlywed couple's entrance, every appearance is tailored to the room.",
      ],
      category: "Culture & Performance",
      publishedAt: "2026-10-15",
      readTime: "3 min read",
      coverImage: "/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg",
      published: true,
    },
    {
      id: "art-2",
      slug: "dhol-players-uk-complete-guide-weddings-corporate-events",
      title: "Dhol Players UK: Complete Guide for Weddings, Baraats & Corporate Events",
      excerpt:
        "How to choose solo, duo, or ensemble dhol drummers for grand entrances, DJ fusion sets, and sound-limited UK venues.",
      content: [
        "Hiring professional dhol players in the UK transforms the energy of a wedding Baraat, reception entrance, or corporate awards opening within seconds.",
        "Key planning tips: confirm your entrance cues with your toastmaster and DJ in advance, match drum numbers (solo, duo, or quartet) to your room size, and check whether your hotel has acoustic guidelines so drummers can balance their dynamics accordingly.",
        "Punjab Bhangra Crew provides coordinated dhol performers across Derby, Nottingham, Burton upon Trent, Mansfield, Stoke-on-Trent, Birmingham, Manchester, and London.",
      ],
      category: "Dhol Players UK",
      publishedAt: "2026-11-10",
      readTime: "4 min read",
      coverImage: "/images/authentic/8c3ff814-2a68-4d2f-894d-fcd3ce2a06d4.jpg",
      published: true,
    },
    {
      id: "art-3",
      slug: "corporate-bhangra-workshops-uk-team-building-diwali",
      title: "Corporate Bhangra Workshops UK: Energising Teams & Diwali Celebrations",
      excerpt:
        "Why interactive Bhangra workshops are one of the most inclusive, memorable team-building and cultural engagement activities for UK businesses.",
      content: [
        "Unlike passive entertainment, an interactive Bhangra workshop invites every colleague — regardless of prior dance experience — into a shared rhythm within minutes.",
        "UK companies, HR teams, and universities book Bhangra workshops for Diwali celebrations, Cultural Awareness & DEI programmes, conference energisers, and away days.",
        "Sessions begin with a short cultural introduction and live demonstration before guiding the room step by step into a joyful group routine.",
      ],
      category: "Corporate Workshops",
      publishedAt: "2026-11-22",
      readTime: "4 min read",
      coverImage: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
      published: true,
    },
    {
      id: "art-4",
      slug: "bhangra-classes-derby-midlands-all-ages",
      title: "Bhangra Classes in Derby & Midlands: Weekly Sessions for All Ages",
      excerpt:
        "What to expect from beginner-friendly Bhangra classes in Derby — from traditional folk steps and fitness to wedding Sangeet prep.",
      content: [
        "Looking for authentic Bhangra classes in Derby or the East Midlands? Our weekly sessions welcome adults, complete beginners, and younger children in a supportive, family-friendly environment.",
        "Classes focus on foundational footwork, shoulder bounce (modhe), rhythm recognition, and traditional steps like Baithkan and Dhamal, alongside private choreography coaching for upcoming wedding Sangeets.",
      ],
      category: "Bhangra Classes",
      publishedAt: "2026-11-29",
      readTime: "3 min read",
      coverImage: "/images/authentic/29a81c23-c42d-45e5-ba87-f78731b8832f.jpg",
      published: true,
    },
    {
      id: "art-5",
      slug: "traditional-band-baja-baraat-processions-uk",
      title: "Planning a Traditional Band Baja & Baraat Procession in the UK",
      excerpt:
        "Practical tips for timing your morning Baraat, Milni welcome, and ceremonial brass & dhol entrance at UK wedding venues.",
      content: [
        "The morning Baraat is one of the most joyful traditions of a Punjabi or Indian wedding. Because Band Baja musicians and dhol players are 100% mobile and acoustic, they adapt naturally to hotel forecourts, Gurdwaras, and country manor driveways.",
        "Coordinate procession start times with your photographers, horse or car supplier, and venue staff so the transition into the Milni greeting flows effortlessly.",
      ],
      category: "Weddings & Band Baja",
      publishedAt: "2026-12-04",
      readTime: "4 min read",
      coverImage: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
      published: true,
    },
    {
      id: "art-6",
      slug: "how-much-do-dhol-players-and-bhangra-dancers-cost-uk",
      title: "How Much Do Dhol Players & Bhangra Dancers Cost in the UK?",
      excerpt:
        "A transparent GBP guide to budgeting for solo dhol players, synchronised duos, Bhangra ensembles, and Band Baja in the United Kingdom.",
      content: [
        "One of the most common questions couples and corporate organisers ask is how much it costs to hire dhol players or Bhangra dancers in the UK.",
        "Guide pricing depends on cast size, travel distance, and event duration: solo dhol appearances typically start from £350, synchronised dhol duos from £650, corporate Bhangra workshops from £550, Bhangra performance quartets from £950, and ceremonial Band Baja ensembles from £1,350.",
        "Final quotations are confirmed directly based on your date, venue location, and exact running order via our 5-step booking form or WhatsApp (+44-7411496767).",
      ],
      category: "UK Pricing Guide",
      publishedAt: "2026-12-06",
      readTime: "4 min read",
      coverImage: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
      published: true,
    },
    {
      id: "art-7",
      slug: "asian-punjabi-wedding-entertainment-derby-nottingham-midlands",
      title: "Asian & Punjabi Wedding Entertainment in Derby, Nottingham & the Midlands",
      excerpt:
        "How East Midlands couples combine Band Baja, dhol entrances, and Bhangra showcases across Derby, Nottingham, Burton upon Trent, and Leicester.",
      content: [
        "Operating directly from 28 Chelleston Road, Derby, Derbyshire, Punjab Bhangra Crew serves couples across Derby, Nottingham, Burton upon Trent, Mansfield, Stoke-on-Trent, and Leicester with minimal travel overhead.",
        "Rated 5.0 stars across 42 verified Google Reviews, our team coordinates morning Baraat processions, Sangeet family dances, and high-energy reception entrances.",
      ],
      category: "East Midlands Weddings",
      publishedAt: "2026-12-07",
      readTime: "3 min read",
      coverImage: "/images/authentic/a96c02ae-8081-45d9-8038-67eb6b7f2400.jpg",
      published: true,
    },
    {
      id: "art-8",
      slug: "live-punjabi-and-sufi-singers-for-uk-wedding-receptions",
      title: "Live Punjabi & Sufi Singers for UK Wedding Receptions & Sangeets",
      excerpt:
        "Choosing between acoustic Sufi duos, live Punjabi vocalists with dhol, and full live bands for your UK celebration.",
      content: [
        "Live vocal entertainment creates an emotional arc that recorded tracks cannot replicate — from soulful Sufi melodies during drinks receptions to celebratory Punjabi anthems that pack the dancefloor.",
        "Consult with our musical team beforehand to align song choices, microphone/PA logistics, and DJ handover cues.",
      ],
      category: "Live Music UK",
      publishedAt: "2026-12-08",
      readTime: "3 min read",
      coverImage: "/images/authentic/45bd24dc-d495-4eb3-ad46-1268090484a8.jpg",
      published: true,
    },
  ],
  enquiries: [],
};
