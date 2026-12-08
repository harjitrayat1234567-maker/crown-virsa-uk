import { SiteStore } from "@/types";

export const INITIAL_STORE: SiteStore = {
  settings: {
    brandName: "Crown & Virsa",
    tagline: "British Luxury Punjabi Entertainment",
    phone: "+44 (0)20 7946 0000 [Editable Placeholder]",
    email: "enquiries@crownandvirsa.co.uk [Editable Placeholder]",
    corporateEmail: "corporate@crownandvirsa.co.uk [Editable Placeholder]",
    officeAddress:
      "Mayfair & Midlands Representation, United Kingdom [Editable Address]",
    companyRegistrationNote:
      "UK Registered Entertainment Agency — Company Registration & VAT details configurable via Admin Dashboard.",
    insuranceNote:
      "Public Liability Insurance (up to £10m), PAT-tested equipment, and venue-specific Risk Assessments & Method Statements (RAMS) available upon booking.",
    heroHeadline: "Extraordinary Entertainment. Unforgettable Experiences.",
    heroSubheadline:
      "Bringing the vibrant energy of Punjabi culture to weddings, corporate events and celebrations across the United Kingdom.",
    brandIntroTitle:
      "Where British Event Precision Meets the Soul of Punjabi Heritage",
    brandIntroBody:
      "Crown & Virsa is a premier UK Punjabi entertainment agency curating bespoke live performances, master dhol percussionists, choreographed Bhangra ensembles, vocalists, and interactive cultural workshops. Designed for discerning wedding planners, luxury hospitality venues, and corporate organisations across Britain, every appearance is delivered with rehearsal-room discipline, refined wardrobe presentation, and unmistakable presence.",
    instagramUrl: "https://instagram.com",
    youtubeUrl: "https://youtube.com",
    linkedinUrl: "https://linkedin.com",
  },
  services: [
    {
      slug: "dhol-players",
      title: "Professional Dhol Players",
      shortTitle: "Dhol Players",
      tagline: "Commanding acoustic percussion for grand entrances and celebrations",
      heroImage: "/images/service-dhol.jpg",
      heroAlt:
        "British-Punjabi dhol player in tailored black and gold bandhgala performing at a luxury UK reception",
      intro:
        "From thunderous Baraat processions at country estates to precision-timed reception entrances in Mayfair ballrooms, our dhol percussionists bring theatrical poise and infectious rhythm.",
      description: [
        "A great dhol player does more than keep a beat — they read the room, elevate the tension before a grand entrance, and seamlessly lock in with your DJ or live band.",
        "Our percussionists arrive impeccably groomed in bespoke black, ivory, or royal maroon sherwanis and bandhgalas tailored to complement your event palette. Each performance is rehearsed to your exact running order.",
      ],
      suitableEvents: [
        "Bride & Groom Grand Entrances",
        "Baraat & Jaan Processions",
        "Corporate Gala & Awards Openers",
        "DJ & Live Band Fusion Sets",
        "Luxury Hotel Receptions",
        "Private Milestone Celebrations",
      ],
      performanceOptions: [
        {
          title: "Solo Maestro",
          detail:
            "Ideal for intimate receptions, surprise entrances, and focused DJ collaboration sets.",
        },
        {
          title: "Synchronised Duo or Quartet",
          detail:
            "Choreographed multi-drummer formations with call-and-response rhythms for grand ballrooms and Baraats.",
        },
        {
          title: "Dhol & Brass Ensemble",
          detail:
            "Paired with live saxophonists, trumpeters, or Band Baja brass for outdoor processions.",
        },
      ],
      whatToExpect: [
        "Bespoke wardrobe coordinated to your dress code (black-tie, classic ivory, or royal maroon)",
        "Pre-event coordination with your toastmaster, wedding planner, or venue production team",
        "Acoustic or subtly mic'd setups tailored to hotel sound-limiter policies",
        "Punctual arrival 45 minutes prior to call time with full Public Liability Insurance",
      ],
      packages: [
        {
          id: "dhol-solo",
          name: "The Entrance Soloist",
          priceFromGbp: 350,
          duration: "Up to 2 hours on-site",
          summary: "One master dhol player for a grand entrance and dancefloor set.",
          includes: [
            "1 Professional Dhol Player",
            "Bespoke traditional or black-tie attire",
            "Coordination with DJ or Toastmaster",
          ],
        },
        {
          id: "dhol-duo",
          name: "The Sovereign Duo",
          priceFromGbp: 650,
          duration: "Up to 3 hours on-site",
          summary:
            "Our most requested pairing for luxury UK weddings and corporate dinners.",
          includes: [
            "2 Synchronised Dhol Players",
            "Grand entrance + 2 high-energy dancefloor sets",
            "Custom colour-coordinated attire",
          ],
          popular: true,
        },
        {
          id: "dhol-ensemble",
          name: "The Royal Quartet",
          priceFromGbp: 1200,
          duration: "Half-day or full-evening coverage",
          summary:
            "Four percussionists delivering full-scale theatrical spectacle.",
          includes: [
            "4 Choreographed Dhol Players",
            "Baraat + Reception Entrance + Peak Floor Sets",
            "Dedicated lead coordinator on-site",
          ],
        },
      ],
      faqs: [
        {
          question: "Can your dhol players perform alongside our wedding DJ?",
          answer:
            "Yes. Our drummers are experienced in live DJ-fusion sets, syncing effortlessly across Bhangra, Bollywood, garage, house, and R&B.",
        },
        {
          question: "Do UK hotel venues with sound limiters allow dhol drums?",
          answer:
            "Yes. We regularly perform at Claridge's, The Savoy, Dorchester, and country estates across the UK, adapting drum dampening and placement to meet venue acoustic guidelines.",
        },
      ],
      seoTitle: "Professional Dhol Players UK & London | Crown & Virsa",
      seoDescription:
        "Hire premier UK dhol players for luxury weddings, grand entrances, Baraats, and corporate galas in London, Birmingham, Manchester, and nationwide.",
      keywords: [
        "Dhol Players UK",
        "Dhol Players London",
        "Luxury Wedding Dhol Players",
      ],
    },
    {
      slug: "bhangra-classes",
      title: "Bhangra Dance Classes",
      shortTitle: "Bhangra Classes",
      tagline: "Structured, uplifting Bhangra tuition for all abilities across the UK",
      heroImage: "/images/service-classes.jpg",
      heroAlt:
        "Upbeat Bhangra dance class inside a sunlit contemporary London studio with wooden floors",
      intro:
        "Whether you are preparing a show-stopping family routine for an upcoming Sangeet or joining weekly fitness and technique sessions, our classes celebrate authentic Punjabi movement in a welcoming setting.",
      description: [
        "Led by classically trained choreographers, our Bhangra Dance Classes break down foundational footwork, shoulder bounce (modhe), and rhythmic musicality so complete beginners feel confident from their very first session.",
        "We offer studio-based group classes, private one-to-one coaching, and bespoke wedding choreography packages for couples, families, and bridal parties.",
      ],
      suitableEvents: [
        "Weekly Studio & Community Classes",
        "Private Couple First-Dance Choreography",
        "Bridal Party & Family Sangeet Prep",
        "Hen & Stag Cultural Experiences",
        "Fitness & Cultural Wellness Programmes",
        "1-to-1 Technique Coaching",
      ],
      performanceOptions: [
        {
          title: "Private Wedding Choreography",
          detail:
            "Bespoke routines edited to your custom music mix, with practice videos provided after each rehearsal.",
        },
        {
          title: "Group Studio Sessions",
          detail:
            "Structured 60-minute classes focusing on authentic folk technique, stamina, and joy.",
        },
        {
          title: "Virtual & Hybrid Coaching",
          detail:
            "Live online coaching for overseas family members joining your UK celebration.",
        },
      ],
      whatToExpect: [
        "Step-by-step instruction suitable for complete beginners through to experienced dancers",
        "Custom audio track editing and tempo adjustments for wedding routines",
        "Reference rehearsal recordings so you can practise comfortably at home",
        "Flexible London, Midlands, and nationwide studio or home-visit options",
      ],
      packages: [
        {
          id: "class-private",
          name: "Private Choreography Session",
          priceFromGbp: 140,
          duration: "90 minutes",
          summary: "Tailored 1-to-1 or couple choreography coaching.",
          includes: [
            "Dedicated senior choreographer",
            "Custom music edit guidance",
            "Take-home practice video",
          ],
        },
        {
          id: "class-wedding-pack",
          name: "The Sangeet 4-Session Pack",
          priceFromGbp: 490,
          duration: "4 x 90-minute sessions",
          summary:
            "Complete routine creation for couples, bridesmaids, or groomsmen.",
          includes: [
            "Full 3-minute bespoke routine",
            "Professional audio mashup included",
            "Stage blocking & entrance tips",
          ],
          popular: true,
        },
        {
          id: "class-group-series",
          name: "Community & Studio Block",
          priceFromGbp: 320,
          duration: "4-week series",
          summary: "Curated group sessions for clubs, societies, or private groups.",
          includes: [
            "Up to 20 participants",
            "Structured warm-up & folk choreography",
            "Optional live dhol accompaniment add-on",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I need prior dance experience for Bhangra classes?",
          answer:
            "Not at all. Our instructors build every routine from foundational steps, tailoring complexity to your comfort and confidence.",
        },
        {
          question: "Can you travel to our home or private studio for wedding rehearsals?",
          answer:
            "Yes, our choreographers travel across London, Birmingham, Manchester, and the wider UK, or we can arrange private studio hire.",
        },
      ],
      seoTitle: "Bhangra Dance Classes UK & London | Crown & Virsa",
      seoDescription:
        "Authentic Bhangra dance classes and private wedding choreography in London and across the UK. Beginner-friendly tuition by professional performers.",
      keywords: [
        "Bhangra Classes UK",
        "Bhangra Dance Classes London",
        "Wedding Bhangra Choreography UK",
      ],
    },
    {
      slug: "live-singing",
      title: "Live Singing & Musical Entertainment",
      shortTitle: "Live Singing",
      tagline: "Soulful Punjabi, Sufi, and contemporary vocalists with live acoustic or full-band backing",
      heroImage: "/images/service-singing.jpg",
      heroAlt:
        "Charismatic Punjabi vocalist in a dark tuxedo singing on stage under warm amber lighting",
      intro:
        "From intimate Sufi and folk acoustic sets during cocktail receptions to high-octane Punjabi and Bollywood headliners, our vocalists command the room with warmth and artistry.",
      description: [
        "Live music transforms the emotional arc of an evening. Our roster of UK-based Punjabi vocalists, tabla players, acoustic guitarists, and full live bands bridge timeless folk melodies with modern chart anthems.",
        "Every musical arrangement is tailored to your setting — understated and atmospheric during dinner service, then effortlessly lifting the tempo as the dancefloor opens.",
      ],
      suitableEvents: [
        "Drinks Receptions & Cocktail Hours",
        "Sangeet & Mehndi Evenings",
        "Black-Tie Gala Dinners",
        "Private Dining & Mayfair Soirées",
        "Wedding Reception Headliners",
        "Cultural Festivals & Concerts",
      ],
      performanceOptions: [
        {
          title: "Acoustic Sufi & Folk Duo",
          detail:
            "Lead vocalist paired with acoustic guitar or harmonium & tabla for refined dining and reception ambiance.",
        },
        {
          title: "Punjabi & Bollywood Band",
          detail:
            "4-to-7 piece live ensemble with drums, keys, dhol, bass, and backing vocals for full concert energy.",
        },
        {
          title: "Vocalist + DJ Showcase",
          detail:
            "A high-impact 45-minute live vocal set integrated directly into your evening DJ programme.",
        },
      ],
      whatToExpect: [
        "Curated setlist consultation covering Punjabi folk, Sufi, Bollywood, and English crossover classics",
        "PAT-tested sound & monitor engineering or seamless plug-in to venue AV",
        "Soundcheck completed prior to guest arrival",
        "Black-tie or bespoke traditional stage presentation",
      ],
      packages: [
        {
          id: "singing-acoustic",
          name: "Intimate Acoustic Duo",
          priceFromGbp: 750,
          duration: "2 x 45-minute sets",
          summary: "Refined live vocals with acoustic accompaniment for receptions.",
          includes: [
            "Lead Punjabi/Hindi Vocalist + Musician",
            "Compact PA for up to 120 guests",
            "Curated dinner & cocktail setlist",
          ],
        },
        {
          id: "singing-showcase",
          name: "The Headline Vocal Showcase",
          priceFromGbp: 1450,
          duration: "2 x 45-minute sets + DJ link",
          summary: "High-energy vocal performance with live percussion.",
          includes: [
            "Headline Vocalist + Dhol & Percussion",
            "Wireless microphone & stage engineering",
            "Custom entrance song performance",
          ],
          popular: true,
        },
        {
          id: "singing-band",
          name: "Full Live Ensemble",
          priceFromGbp: 2800,
          duration: "Full evening programme",
          summary: "5-piece live band delivering an unforgettable concert experience.",
          includes: [
            "Lead Vocalist + 4 Live Musicians",
            "Full sound engineering & stage riders",
            "Bespoke setlist & first-dance live rendition",
          ],
        },
      ],
      faqs: [
        {
          question: "Can the vocalist learn a specific song for our first dance or entrance?",
          answer:
            "Yes, with at least three weeks' notice we can arrange and rehearse a bespoke live rendition of your chosen track.",
        },
        {
          question: "Do you provide your own sound equipment?",
          answer:
            "We can provide self-contained PAT-tested PA systems for smaller venues, or supply technical riders to integrate seamlessly with your event production company.",
        },
      ],
      seoTitle: "Live Punjabi Singers UK | Musical Entertainment | Crown & Virsa",
      seoDescription:
        "Book live Punjabi singers, Sufi acoustic duos, and full wedding bands across the UK. Luxury musical entertainment for weddings and corporate galas.",
      keywords: [
        "Live Punjabi Singers UK",
        "Asian Wedding Live Band UK",
        "Sufi Singer London",
      ],
    },
    {
      slug: "bhangra-performances",
      title: "Professional Bhangra Dance Performances",
      shortTitle: "Bhangra Performances",
      tagline: "Explosive, stage-crafted choreography in bespoke luxury traditional attire",
      heroImage: "/images/service-performances.jpg",
      heroAlt:
        "Synchronised Bhangra dance troupe mid-leap in royal maroon and gold attire on a UK gala stage",
      intro:
        "Precision-drilled formations, athletic folk choreography, and handcrafted costumes that command attention from the very first dhol beat.",
      description: [
        "Our flagship Bhangra troupe combines championship-level folk technique with theatrical stagecraft tailored for luxury UK stages.",
        "Each performance is custom-scored and choreographed to fit your venue dimensions, lighting design, and running order — culminating in an optional interactive floor-fill moment that brings your guests onto the dancefloor.",
      ],
      suitableEvents: [
        "Wedding Receptions & Sangeets",
        "Corporate Awards & Gala Dinners",
        "Luxury Brand Launches",
        "Cultural & Arts Festivals",
        "University & Charity Balls",
        "Television & Commercial Productions",
      ],
      performanceOptions: [
        {
          title: "Signature Stage Show (4–8 Dancers)",
          detail:
            "High-impact 12-to-15 minute choreographed showcase with live dhol accompaniment.",
        },
        {
          title: "Flash-Mob Surprise",
          detail:
            "Undercover performers blending into guests or venue staff before erupting into synchronised Bhangra.",
        },
        {
          title: "Grand Entrance Escort",
          detail:
            "Choreographed troupe framing the bride and groom or VIP keynote speaker into the main hall.",
        },
      ],
      whatToExpect: [
        "Hand-tailored wardis (traditional Punjabi costumes) in royal maroon, gold, ivory, or emerald",
        "Live dhol integration for authentic acoustic power",
        "Pre-event site check or floor-plan blocking with your production team",
        "Optional 10-minute guest participation finale to launch the party",
      ],
      packages: [
        {
          id: "perf-quartet",
          name: "The Quartet Showcase",
          priceFromGbp: 950,
          duration: "1 x 12-minute stage show + finale",
          summary: "4 elite Bhangra dancers with recorded or live dhol backing.",
          includes: [
            "4 Professional Bhangra Dancers",
            "Bespoke traditional wardi costumes",
            "Optional guest dancefloor launch",
          ],
        },
        {
          id: "perf-sextet",
          name: "The Royal Ensemble",
          priceFromGbp: 1450,
          duration: "2 appearances or extended showcase",
          summary: "6 dancers + 1 live dhol player for commanding stage presence.",
          includes: [
            "6 Professional Dancers + 1 Live Dhol Player",
            "Grand Entrance + Main Stage Showcase",
            "Custom music mix & lighting cues",
          ],
          popular: true,
        },
        {
          id: "perf-gala",
          name: "The Sovereign Production",
          priceFromGbp: 2200,
          duration: "Full evening showcase",
          summary: "8–10 performers delivering festival-scale theatrical spectacle.",
          includes: [
            "8+ Dancers + 2 Live Dhol Players",
            "Multiple costume options",
            "Dedicated Show Director on-site",
          ],
        },
      ],
      faqs: [
        {
          question: "How much floor space do Bhangra dancers require?",
          answer:
            "We adapt choreography to your venue. A 4-dancer showcase works comfortably on a 4m x 4m dancefloor, while larger stages allow expansive formations.",
        },
        {
          question: "Can we choose the costume colours to match our wedding or brand theme?",
          answer:
            "Yes, we hold multiple luxury wardrobe sets including royal maroon & gold, ivory & black, and emerald & gold.",
        },
      ],
      seoTitle: "Professional Bhangra Dance Performances UK | Crown & Virsa",
      seoDescription:
        "Hire elite Bhangra dance performers in London and across the UK for luxury weddings, corporate galas, and cultural showcases.",
      keywords: [
        "Bhangra Dance Performances UK",
        "Hire Bhangra Dancers London",
        "Punjabi Wedding Entertainment UK",
      ],
    },
    {
      slug: "bhangra-workshops",
      title: "Bhangra Workshops",
      shortTitle: "Bhangra Workshops",
      tagline: "Energising cultural team-building and educational workshops for companies, schools & universities",
      heroImage: "/images/service-workshops.jpg",
      heroAlt:
        "Diverse UK corporate team smiling during an interactive Bhangra workshop in a modern London office",
      intro:
        "Designed for UK corporates, universities, and cultural organisations, our workshops unite teams through rhythm, movement, and shared cultural appreciation.",
      description: [
        "Whether hosted in a Canary Wharf boardroom, a university student union, or an away-day manor estate, our Bhangra Workshops break down barriers within minutes.",
        "Sessions blend accessible cultural storytelling with step-by-step choreography, culminating in a high-spirited group performance — optionally accompanied by a live dhol player.",
      ],
      suitableEvents: [
        "Corporate Team-Building & Away Days",
        "Diversity, Equity & Inclusion (DEI) Programmes",
        "Diwali, Vaisakhi & South Asian Heritage Month",
        "University Freshers & Cultural Societies",
        "Primary & Secondary School Enrichment Days",
        "Conference Energisers & Icebreakers",
      ],
      performanceOptions: [
        {
          title: "Corporate Energiser (45–60 mins)",
          detail:
            "Fast-paced icebreaker ideal for conferences, town halls, and team offsites.",
        },
        {
          title: "Cultural Immersion Workshop (90 mins)",
          detail:
            "Includes Punjabi folk history, dhol rhythm demonstration, and full group routine.",
        },
        {
          title: "Schools & Universities Programme",
          detail:
            "Age-tailored educational workshops with DBS-checked lead facilitators.",
        },
      ],
      whatToExpect: [
        "Experienced facilitators skilled in engaging corporate executives, students, and mixed-ability groups",
        "Full Risk Assessments, Method Statements (RAMS), and Public Liability Insurance",
        "Inclusive pacing with seated or low-impact adaptations available",
        "Optional live dhol player to amplify the finale",
      ],
      packages: [
        {
          id: "work-energiser",
          name: "Corporate Icebreaker",
          priceFromGbp: 550,
          duration: "60 minutes",
          summary: "High-energy workshop for up to 40 participants.",
          includes: [
            "1 Lead Facilitator + 1 Assistant Dancer",
            "Cultural introduction + group choreography",
            "All audio & RAMS documentation",
          ],
        },
        {
          id: "work-immersion",
          name: "Executive & Dhol Immersion",
          priceFromGbp: 890,
          duration: "90 minutes",
          summary: "Our signature corporate & DEI cultural experience.",
          includes: [
            "2 Facilitators + 1 Live Dhol Player",
            "Up to 80 participants",
            "Live dhol rhythm demo + filmed group finale",
          ],
          popular: true,
        },
        {
          id: "work-education",
          name: "Schools & University Day",
          priceFromGbp: 680,
          duration: "Half-day (up to 3 sessions)",
          summary: "Multi-class cultural enrichment for schools and colleges.",
          includes: [
            "DBS-checked lead instructor",
            "Curriculum-aligned cultural notes",
            "Up to 3 sequential class workshops",
          ],
        },
      ],
      faqs: [
        {
          question: "Do you provide risk assessments and insurance certificates for corporate venues and schools?",
          answer:
            "Yes. We supply Public Liability Insurance documentation, RAMS, and DBS details for educational bookings as standard.",
        },
        {
          question: "How many people can participate in a single workshop?",
          answer:
            "From intimate 12-person leadership teams up to 250+ conference delegates — we scale our facilitator team accordingly.",
        },
      ],
      seoTitle: "Corporate Bhangra Workshops UK | Team Building | Crown & Virsa",
      seoDescription:
        "Interactive Bhangra workshops for UK businesses, DEI events, Diwali celebrations, schools, and universities. Nationwide delivery with full RAMS & insurance.",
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
      tagline: "Regal brass, ceremonial dhol, and celebratory processions for iconic UK Baraats",
      heroImage: "/images/service-band-baja.jpg",
      heroAlt:
        "Traditional Band Baja brass musicians and dhol players in cream and maroon uniforms outside an English country estate",
      intro:
        "Honouring the timeless grandeur of the Punjabi Baraat, our Band Baja ensembles bring ceremonial brass, rhythmic dhol, and unmistakable festive spectacle to historic UK estates and city venues.",
      description: [
        "The groom's arrival sets the tone for the entire wedding day. Our Band Baja musicians perform classic wedding anthems, celebratory folk melodies, and modern crowd favourites in crisp, bespoke ceremonial uniforms.",
        "We coordinate closely with your wedding planner, horse/supercar suppliers, and venue estate team to manage procession timing, acoustic routes, and the emotional Milni greeting.",
      ],
      suitableEvents: [
        "Groom Baraat & Jaan Processions",
        "Milni & Gurdwara / Mandir Arrivals",
        "Country Manor Estate Weddings",
        "Central London Hotel Forecourt Arrivals",
        "Cultural Parades & Festival Processions",
      ],
      performanceOptions: [
        {
          title: "Classic 6-Piece Band Baja",
          detail:
            "4 brass players + 2 dhol percussionists for intimate-to-medium Baraat processions.",
        },
        {
          title: "Grand Royal Procession (10-Piece)",
          detail:
            "Full brass section, multiple dhols, and ceremonial umbrella/chhatri bearers for grand estate arrivals.",
        },
        {
          title: "Band Baja + Bhangra Troupe",
          detail:
            "Combine ceremonial brass with choreographed Bhangra dancers leading the groom's party.",
        },
      ],
      whatToExpect: [
        "Immaculate ivory, gold, and royal maroon ceremonial uniforms",
        "Acoustic mobility — no external power or trailing cables required",
        "Close coordination with venue estate managers and traffic/forecourt marshals",
        "Seamless transition from Baraat arrival into Milni and drinks reception",
      ],
      packages: [
        {
          id: "band-classic",
          name: "The Heritage Sextet",
          priceFromGbp: 1350,
          duration: "Up to 2 hours processional",
          summary: "6 musicians (4 brass + 2 dhol) in regal ceremonial attire.",
          includes: [
            "4 Brass Musicians + 2 Dhol Players",
            "Coordinated Baraat & Milni timing",
            "Ivory & Royal Maroon uniforms",
          ],
        },
        {
          id: "band-royal",
          name: "The Grand Sovereign Baraat",
          priceFromGbp: 2100,
          duration: "Up to 3 hours",
          summary: "10-piece ceremonial brass & dhol procession.",
          includes: [
            "6 Brass Musicians + 4 Dhol Players",
            "Full acoustic procession & Milni fanfare",
            "On-site procession marshal",
          ],
          popular: true,
        },
        {
          id: "band-ultimate",
          name: "The Imperial Procession",
          priceFromGbp: 2950,
          duration: "Morning Baraat + Reception transition",
          summary: "Band Baja ensemble paired with 4 professional Bhangra dancers.",
          includes: [
            "8-Piece Band Baja + 4 Bhangra Dancers",
            "Coordinated entrance choreography",
            "Full-day lead coordinator",
          ],
        },
      ],
      faqs: [
        {
          question: "Can you perform outdoors at countryside manor houses and London hotels?",
          answer:
            "Yes. Our Band Baja is 100% acoustic and mobile, making it ideal for manor driveways, hotel courtyards, and outdoor wedding lawns (weather-permitting with covered fallback options).",
        },
        {
          question: "How far in advance should we book Band Baja for peak summer wedding dates?",
          answer:
            "Summer weekends (May to September) book 6 to 12 months ahead. We recommend enquiring as soon as your venue date is secured.",
        },
      ],
      seoTitle: "Wedding Band Baja UK | Punjabi Baraat Processions | Crown & Virsa",
      seoDescription:
        "Hire traditional Indian Wedding Band Baja and dhol players across the UK for luxury Baraats, Milni ceremonies, and grand estate processions.",
      keywords: [
        "Wedding Band Baja UK",
        "Indian Wedding Brass Band London",
        "Baraat Entertainment UK",
      ],
    },
  ],
  locations: [
    {
      slug: "london",
      city: "London",
      region: "Greater London & Home Counties",
      active: true,
      headline: "Luxury Punjabi Entertainment in London",
      description:
        "From Mayfair five-star ballrooms and Canary Wharf corporate headquarters to historic estates in Surrey and Berkshire, our London ensemble delivers seamless entertainment across the capital.",
      highlights: [
        "Familiar with central London hotel acoustic & loading protocols",
        "Rapid response for corporate galas, Diwali receptions, and luxury weddings",
        "Dedicated London rehearsal studios for private Bhangra classes",
      ],
      travelNote: "Zero travel surcharge within Greater London (M25).",
      seoTitle: "Dhol Players & Bhangra Entertainment London | Crown & Virsa",
      seoDescription:
        "Book premier dhol players, Bhangra dancers, live Punjabi singers, and Band Baja in London. Serving Mayfair, Canary Wharf, and Greater London.",
    },
    {
      slug: "birmingham",
      city: "Birmingham",
      region: "West Midlands",
      active: true,
      headline: "Punjabi Entertainment in Birmingham & West Midlands",
      description:
        "Serving Birmingham, Solihull, Edgbaston, and Sutton Coldfield with championship-calibre Bhangra troupes, master dhol players, and full Band Baja processions.",
      highlights: [
        "Deep roots in the Midlands' vibrant Punjabi cultural community",
        "Full-scale wedding and corporate gala coverage across NEC & city venues",
        "Available for schools, universities, and corporate workshops",
      ],
      travelNote: "Local West Midlands crew — minimal travel overhead.",
      seoTitle: "Dhol Players & Bhangra Performances Birmingham | Crown & Virsa",
      seoDescription:
        "Hire professional dhol players, Bhangra dancers, and wedding Band Baja in Birmingham and the West Midlands.",
    },
    {
      slug: "manchester",
      city: "Manchester",
      region: "North West England",
      active: true,
      headline: "Punjabi Entertainment in Manchester & Cheshire",
      description:
        "Bringing high-impact Punjabi performances, corporate workshops, and luxury wedding entertainment to Manchester city venues and Cheshire country estates.",
      highlights: [
        "Corporate DEI & Diwali workshops for MediaCity and Spinningfields teams",
        "Luxury wedding entrances across Manchester & Cheshire",
        "Live vocalists, dhol players, and choreographed troupes",
      ],
      travelNote: "Direct North West coverage across Greater Manchester & Cheshire.",
      seoTitle: "Bhangra Dancers & Dhol Players Manchester | Crown & Virsa",
      seoDescription:
        "Luxury Punjabi wedding and corporate entertainment in Manchester, Cheshire, and the North West.",
    },
    {
      slug: "leicester",
      city: "Leicester",
      region: "East Midlands",
      active: true,
      headline: "Punjabi & Asian Wedding Entertainment in Leicester",
      description:
        "Supporting Leicester's renowned Asian wedding venues, cultural festivals, and corporate celebrations with bespoke dhol, Bhangra, and Band Baja ensembles.",
      highlights: [
        "Experienced across Leicester's premier banqueting suites & country hotels",
        "Full Band Baja and Baraat coordination",
        "Custom Sangeet choreography and live vocalists",
      ],
      travelNote: "Direct East Midlands coverage.",
      seoTitle: "Asian Wedding Entertainment & Dhol Players Leicester | Crown & Virsa",
      seoDescription:
        "Book dhol players, Bhangra performers, and Band Baja in Leicester and Leicestershire.",
    },
    {
      slug: "coventry",
      city: "Coventry",
      region: "West Midlands",
      active: true,
      headline: "Punjabi Entertainment in Coventry & Warwickshire",
      description:
        "Delivering vibrant Bhangra performances, dhol players, and university/corporate workshops across Coventry and Warwickshire.",
      highlights: [
        "University cultural events & student society showcases",
        "Luxury country house weddings in Warwickshire",
        "Flexible solo to full-ensemble packages",
      ],
      travelNote: "Local Midlands coverage.",
      seoTitle: "Dhol Players & Bhangra Entertainment Coventry | Crown & Virsa",
      seoDescription:
        "Professional dhol players, Bhangra dancers, and workshops in Coventry and Warwickshire.",
    },
    {
      slug: "wolverhampton",
      city: "Wolverhampton",
      region: "West Midlands",
      active: true,
      headline: "Punjabi Entertainment in Wolverhampton",
      description:
        "Honouring Wolverhampton's rich Punjabi heritage with authentic dhol percussion, Band Baja, and celebratory wedding performances.",
      highlights: [
        "Traditional Baraat & Gurdwara arrival specialists",
        "High-energy reception dancefloor showcases",
        "Bespoke family Sangeet coaching",
      ],
      travelNote: "Local West Midlands coverage.",
      seoTitle: "Dhol Players & Band Baja Wolverhampton | Crown & Virsa",
      seoDescription:
        "Authentic Punjabi wedding entertainment, dhol players, and Bhangra dancers in Wolverhampton.",
    },
    {
      slug: "leeds",
      city: "Leeds",
      region: "West Yorkshire",
      active: true,
      headline: "Punjabi Entertainment in Leeds & Yorkshire",
      description:
        "Serving Leeds, Bradford, Harrogate, and Yorkshire estates with luxury Bhangra performances, corporate workshops, and wedding entertainment.",
      highlights: [
        "Corporate team-building & diversity workshops across Leeds",
        "Yorkshire country estate Baraats & receptions",
        "Live vocalists and synchronised dhol duos",
      ],
      travelNote: "Full Yorkshire coverage.",
      seoTitle: "Bhangra & Dhol Players Leeds | Crown & Virsa",
      seoDescription:
        "Hire professional dhol players, Bhangra dancers, and corporate workshops in Leeds and Yorkshire.",
    },
    {
      slug: "nottingham",
      city: "Nottingham",
      region: "East Midlands",
      active: true,
      headline: "Punjabi Entertainment in Nottingham",
      description:
        "Curated Punjabi cultural entertainment for weddings, university balls, and corporate celebrations across Nottinghamshire.",
      highlights: [
        "University & corporate cultural showcases",
        "Wedding dhol players and live singing duos",
        "Tailored packages in GBP with transparent quotes",
      ],
      travelNote: "Direct East Midlands coverage.",
      seoTitle: "Dhol Players & Bhangra Entertainment Nottingham | Crown & Virsa",
      seoDescription:
        "Luxury Punjabi entertainment, dhol players, and Bhangra workshops in Nottingham.",
    },
    {
      slug: "bristol",
      city: "Bristol",
      region: "South West England",
      active: true,
      headline: "Punjabi Entertainment in Bristol & Bath",
      description:
        "Bringing authentic Punjabi music, dance, and percussion to Bristol, Bath, and Cotswolds luxury wedding and corporate venues.",
      highlights: [
        "Cotswolds manor wedding specialists",
        "Corporate & festival Bhangra workshops",
        "Full acoustic Band Baja & dhol ensembles",
      ],
      travelNote: "South West & Cotswolds coverage.",
      seoTitle: "Punjabi Wedding & Corporate Entertainment Bristol | Crown & Virsa",
      seoDescription:
        "Book dhol players, Bhangra performers, and workshops in Bristol, Bath, and the Cotswolds.",
    },
    {
      slug: "glasgow",
      city: "Glasgow",
      region: "Scotland",
      active: true,
      headline: "Punjabi Entertainment in Glasgow",
      description:
        "Delivering vibrant Punjabi wedding entertainment, dhol players, and corporate cultural showcases across Glasgow and West Scotland.",
      highlights: [
        "Scottish Asian wedding specialists",
        "Corporate gala & cultural festival performances",
        "Full travel logistics handled in-house",
      ],
      travelNote: "Scheduled Scottish dates & nationwide touring crew.",
      seoTitle: "Dhol Players & Bhangra Performances Glasgow | Crown & Virsa",
      seoDescription:
        "Hire professional Punjabi entertainment, dhol players, and Bhangra dancers in Glasgow, Scotland.",
    },
    {
      slug: "edinburgh",
      city: "Edinburgh",
      region: "Scotland",
      active: true,
      headline: "Punjabi Entertainment in Edinburgh",
      description:
        "Pairing Scotland's historic venues with the colour, rhythm, and sophistication of British-Punjabi cultural entertainment.",
      highlights: [
        "Castle, historic hall & five-star hotel receptions",
        "Corporate conference energisers & festival shows",
        "Acoustic Sufi & folk vocal ensembles",
      ],
      travelNote: "Scheduled Scottish dates & nationwide touring crew.",
      seoTitle: "Punjabi Entertainment & Dhol Players Edinburgh | Crown & Virsa",
      seoDescription:
        "Luxury Punjabi wedding and corporate entertainment in Edinburgh, Scotland.",
    },
    {
      slug: "liverpool",
      city: "Liverpool",
      region: "Merseyside",
      active: true,
      headline: "Punjabi Entertainment in Liverpool",
      description:
        "Energising weddings, waterfront galas, and university events across Liverpool and Merseyside.",
      highlights: [
        "Waterfront hotel receptions & corporate dinners",
        "Interactive Bhangra workshops for teams & students",
        "Synchronised dhol & dance showcases",
      ],
      travelNote: "Direct North West coverage.",
      seoTitle: "Dhol Players & Bhangra Entertainment Liverpool | Crown & Virsa",
      seoDescription:
        "Book dhol players, Bhangra performances, and cultural workshops in Liverpool.",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Grand Ballroom Dhol Opening",
      category: "Dhol Performances",
      mediaType: "image",
      src: "/images/hero-luxury-dhol.jpg",
      alt: "Two dhol players in black and gold sherwanis performing in a grand London ballroom",
      location: "Mayfair, London",
      aspect: "wide",
      featured: true,
    },
    {
      id: "gal-2",
      title: "Royal Maroon Stage Showcase",
      category: "Bhangra Performances",
      mediaType: "image",
      src: "/images/service-performances.jpg",
      alt: "Synchronised Bhangra dance troupe mid-leap on stage in royal maroon attire",
      location: "Birmingham",
      aspect: "wide",
      featured: true,
    },
    {
      id: "gal-3",
      title: "Candlelit Reception Entrance",
      category: "Weddings",
      mediaType: "image",
      src: "/images/wedding-entrance.jpg",
      alt: "Bride and groom entering a candlelit UK reception flanked by dhol players",
      location: "Berkshire",
      aspect: "tall",
      featured: true,
    },
    {
      id: "gal-4",
      title: "Black-Tie Corporate Gala",
      category: "Corporate Events",
      mediaType: "image",
      src: "/images/corporate-gala.jpg",
      alt: "Black-tie corporate awards dinner in London featuring live Punjabi performers",
      location: "City of London",
      aspect: "wide",
      featured: true,
    },
    {
      id: "gal-5",
      title: "Country Estate Baraat & Band Baja",
      category: "Band Baja",
      mediaType: "image",
      src: "/images/service-band-baja.jpg",
      alt: "Traditional Band Baja brass band leading a Baraat outside an English country manor",
      location: "Cotswolds",
      aspect: "wide",
    },
    {
      id: "gal-6",
      title: "Intimate Sufi & Punjabi Vocals",
      category: "Live Singing",
      mediaType: "image",
      src: "/images/service-singing.jpg",
      alt: "Punjabi vocalist in dark tuxedo performing on stage under warm amber lighting",
      location: "Knightsbridge, London",
      aspect: "tall",
    },
    {
      id: "gal-7",
      title: "Corporate Team-Building Workshop",
      category: "Workshops",
      mediaType: "image",
      src: "/images/service-workshops.jpg",
      alt: "Corporate team laughing and participating in an office Bhangra workshop",
      location: "Canary Wharf, London",
      aspect: "square",
    },
    {
      id: "gal-8",
      title: "Solo Dhol Maestro",
      category: "Dhol Performances",
      mediaType: "image",
      src: "/images/service-dhol.jpg",
      alt: "Close-up of dhol player in black velvet bandhgala playing ornate wooden dhol",
      location: "Manchester",
      aspect: "tall",
    },
    {
      id: "gal-9",
      title: "London Studio Bhangra Session",
      category: "Workshops",
      mediaType: "image",
      src: "/images/service-classes.jpg",
      alt: "Participants learning Bhangra choreography in a sunlit London dance studio",
      location: "Soho, London",
      aspect: "wide",
    },
  ],
  testimonials: [
    {
      id: "test-1",
      clientName: "[Verified Client Review Slot 1 — Editable in Admin]",
      roleOrEvent: "Luxury Wedding Reception • London",
      location: "London",
      quote:
        "Replace this placeholder in the Admin Dashboard with genuine client feedback once published. Designed to highlight punctuality, wardrobe presentation, and dancefloor atmosphere.",
      serviceTag: "Dhol Players & Bhangra Showcase",
      verifiedLabel: "Editable Placeholder",
      isPlaceholder: true,
    },
    {
      id: "test-2",
      clientName: "[Corporate Event Lead Slot 2 — Editable in Admin]",
      roleOrEvent: "Diwali & Cultural Inclusion Gala • Canary Wharf",
      location: "London",
      quote:
        "Replace this placeholder in the Admin Dashboard with authentic corporate feedback covering RAMS compliance, workshop engagement, and executive presentation.",
      serviceTag: "Corporate Bhangra Workshop",
      verifiedLabel: "Editable Placeholder",
      isPlaceholder: true,
    },
    {
      id: "test-3",
      clientName: "[Wedding Planner Partner Slot 3 — Editable in Admin]",
      roleOrEvent: "Country Estate Baraat • Cotswolds",
      location: "Bristol & Cotswolds",
      quote:
        "Replace this placeholder in the Admin Dashboard with genuine feedback from a UK wedding planner or hospitality partner.",
      serviceTag: "Band Baja & Entrance",
      verifiedLabel: "Editable Placeholder",
      isPlaceholder: true,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      category: "Booking",
      question: "How does your enquiry and booking process work?",
      answer:
        "Submit your event details through our 7-step booking form. You will receive an immediate unique reference number. Our bookings director reviews venue logistics, performer availability, and travel, then sends a tailored GBP proposal within 24 hours. Dates are only confirmed once a formal agreement and deposit are completed.",
    },
    {
      id: "faq-2",
      category: "General",
      question: "Do you cover events outside London?",
      answer:
        "Yes. We perform across the United Kingdom, including Birmingham, Manchester, Leicester, Coventry, Wolverhampton, Leeds, Nottingham, Bristol, Glasgow, Edinburgh, and Liverpool.",
    },
    {
      id: "faq-3",
      category: "Corporate",
      question: "Are you insured and able to provide risk assessments for corporate venues?",
      answer:
        "Yes. We hold Public Liability Insurance and provide venue-specific Risk Assessments and Method Statements (RAMS), PAT-tested equipment certificates, and DBS details for educational bookings.",
    },
    {
      id: "faq-4",
      category: "Weddings",
      question: "Can we combine multiple services into one bespoke wedding package?",
      answer:
        "Absolutely. Most wedding clients combine Band Baja for the morning Baraat, dhol players for the evening reception entrance, and a Bhangra dance showcase or live singer later in the evening.",
    },
    {
      id: "faq-5",
      category: "Booking",
      question: "How far in advance should we enquire?",
      answer:
        "For peak summer wedding weekends (May–September) and Diwali/festive corporate dates (October–December), we recommend enquiring 3 to 9 months in advance, though we always do our best to accommodate shorter-notice requests.",
    },
  ],
  articles: [
    {
      id: "art-1",
      slug: "planning-a-luxury-baraat-at-an-english-country-estate",
      title: "Planning a Luxury Baraat at an English Country Estate",
      excerpt:
        "How to balance ceremonial Band Baja, dhol acoustics, and heritage venue guidelines for an unforgettable wedding morning.",
      content: [
        "Hosting a traditional Punjabi Baraat against the backdrop of a Georgian manor or Cotswolds estate is one of British Asian weddings' most memorable moments.",
        "Success lies in early coordination: mapping the procession route with estate managers, aligning dhol and brass volume with local noise policies, and timing the Milni greeting so photographers and guests experience every beat without rush.",
      ],
      category: "Weddings",
      publishedAt: "2026-10-15",
      readTime: "4 min read",
      coverImage: "/images/service-band-baja.jpg",
      published: true,
    },
    {
      id: "art-2",
      slug: "why-interactive-bhangra-workshops-transform-corporate-away-days",
      title: "Why Interactive Bhangra Workshops Transform Corporate Away Days",
      excerpt:
        "Moving beyond passive entertainment: how shared rhythm and cultural storytelling energise UK teams.",
      content: [
        "Modern UK organisations are increasingly seeking team-building experiences that feel authentic, inclusive, and genuinely energising.",
        "A facilitated Bhangra workshop invites every colleague — regardless of dance experience — into a shared rhythm within minutes, making it ideal for Diwali celebrations, DEI initiatives, and annual conference icebreakers.",
      ],
      category: "Corporate",
      publishedAt: "2026-11-02",
      readTime: "3 min read",
      coverImage: "/images/service-workshops.jpg",
      published: true,
    },
  ],
  enquiries: [],
};
