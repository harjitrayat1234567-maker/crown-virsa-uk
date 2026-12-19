import { LocationItem } from "@/types";

interface RawCitySpec {
  slug: string;
  city: string;
  region: string;
  travelNote: string;
  customIntro: string;
  suburbs: string[];
  popularVenues: string[];
  nearbySlugs: string[];
  extraHighlight?: string;
  extraKeywords?: string[];
  customSeoTitle?: string;
  customSeoDescription?: string;
}

function buildLocation(spec: RawCitySpec): LocationItem {
  const suburbsSample = spec.suburbs.slice(0, 4).join(", ");
  const venuesSample = spec.popularVenues.slice(0, 3).join(", ");

  return {
    slug: spec.slug,
    city: spec.city,
    region: spec.region,
    active: true,
    headline: `Bhangra Dancers, Dhol Players & Bhangra Classes in ${spec.city} (From £250)`,
    description: spec.customIntro,
    highlights: [
      `Authentic Punjabi Dhol players, Bhangra dancers for hire & Band Baja across ${spec.city} (${suburbsSample})`,
      `Sikh & Punjabi wedding entertainment, Baraat & Milni entrances, Jaggo, Boliyan & Live Dhol x Wedding DJ fusion`,
      spec.extraHighlight ||
        `Bhangra & Giddha classes, Indian drumming workshops for schools & corporate Diwali events across ${spec.city}`,
      `Starting from £250 • 5.0 ★ (42 Google Reviews) • Call +44-7411496767`,
    ],
    travelNote: spec.travelNote,
    seoTitle:
      spec.customSeoTitle ||
      `Bhangra Dancers & Dhol Players ${spec.city} (From £250) | 5.0★ Crew`,
    seoDescription:
      spec.customSeoDescription ||
      `Hire 5.0★ Bhangra dancers, Dhol players, Bhangra classes & Punjabi wedding DJ fusion in ${spec.city} (${spec.region}) from £250. Instant quotes — call +44-7411496767.`,
    extraKeywords: spec.extraKeywords,
    suburbs: spec.suburbs,
    popularVenues: spec.popularVenues,
    nearbySlugs: spec.nearbySlugs,
    faqs: [
      {
        question: `How much does it cost to hire Dhol players or Bhangra dancers in ${spec.city}?`,
        answer: `All Punjab Bhangra Crew packages in ${spec.city} start from £250. Guide pricing includes solo Punjabi Dhol players from £250, synchronised Dhol duos from £450, corporate Bhangra workshops from £250, live Punjabi singers from £250, Bhangra dance troupes from £250, and traditional Band Baja ensembles from £250+. Exact GBP quotes include any travel from our Derby (DE24) base and are confirmed directly on WhatsApp (+44-7411496767).`,
      },
      {
        question: `Which areas and neighbourhoods around ${spec.city} do you cover?`,
        answer: `We cover every district in and around ${spec.city}, including ${spec.suburbs.join(", ")}, as well as surrounding towns across ${spec.region}.`,
      },
      {
        question: `Can your Dhol players and Bhangra crew perform at ${spec.city} hotels and wedding venues with sound limiters?`,
        answer: `Yes. Whether your celebration is hosted near venues such as ${venuesSample}, a local Gurdwara or Mandir, or a private marquee in ${spec.region}, our acoustic performers coordinate directly with your venue manager and DJ to respect decibel limiters while keeping full celebratory energy.`,
      },
      {
        question: `Do you run corporate Bhangra workshops and Diwali entertainment for businesses in ${spec.city}?`,
        answer: `Yes. We deliver 30–90 minute interactive Bhangra team-building workshops, conference energisers, South Asian Heritage Month sessions, and Diwali or Vaisakhi showcases for offices, schools, and universities across ${spec.city}.`,
      },
    ],
  };
}

const RAW_CITIES: RawCitySpec[] = [
  // ================= EAST MIDLANDS (9) =================
  {
    slug: "derby",
    city: "Derby",
    region: "East Midlands",
    travelNote:
      "Home Headquarters at 28 Chelleston Road, Derby (DE24 9AE) — zero long-distance travel overhead.",
    customIntro:
      "Derby is the home headquarters of Punjab Bhangra Crew (28 Chelleston Road, DE24 9AE). Active across the Derby community since 2011 under founder Harjit Singh, we run weekly Tuesday Bhangra classes for adults, beginners, and children alongside 5.0★ rated wedding Dhol players, Baraat Band Baja, Jaggo & Boliyan nights, and corporate workshops throughout Derbyshire.",
    suburbs: [
      "Chellaston (DE24 HQ)",
      "Littleover",
      "Mickleover",
      "Normanton",
      "Allestree",
      "Sinfin",
      "Sunnyhill",
      "Chaddesden",
      "Spondon",
      "Oakwood",
      "Alvaston",
      "findern",
    ].map((s) => (s === "findern" ? "Findern" : s)),
    popularVenues: [
      "Morley Hayes Hotel & Golf Complex",
      "Breadsall Priory Marriott Hotel & Country Club",
      "Cathedral Quarter Hotel Derby",
      "Derby Conference Centre",
      "Pride Park Stadium Hospitality Suites",
      "The Roundhouse Derby",
    ],
    nearbySlugs: [
      "nottingham",
      "burton-upon-trent",
      "leicester",
      "loughborough",
      "stoke-on-trent",
    ],
    extraHighlight:
      "Weekly Tuesday Bhangra & Giddha classes in Derby, learn Dhol lessons & Asian wedding venues & marquee Derby performances",
    extraKeywords: [
      "asian wedding venues derby",
      "asian wedding marquee derby",
      "bhangra classes derby",
      "bhangra classes near me",
      "giddha classes near me",
      "learn dhol near me",
      "dhol classes near me",
    ],
    customSeoTitle:
      "Bhangra Dancers, Classes & Asian Wedding Venues Derby (From £250) | 5.0★",
    customSeoDescription:
      "5.0★ Derby HQ: weekly Bhangra & Giddha classes, Dhol players for Asian wedding marquees in Derby, Band Baja & Sikh/Punjabi DJ fusion from £250. Call +44-7411496767.",
  },
  {
    slug: "nottingham",
    city: "Nottingham",
    region: "East Midlands",
    travelNote:
      "25 minutes via the A52 from our Derby (DE24) base — fast, direct East Midlands dispatch.",
    customIntro:
      "Just 25 minutes along the A52 from our Derby headquarters, Punjab Bhangra Crew provides synchronised Punjabi Dhol players, costumed Bhangra dancers, Band Baja processions, live vocalists, and corporate/university workshops across Nottingham and Nottinghamshire.",
    suburbs: [
      "West Bridgford",
      "Wollaton",
      "Beeston",
      "Lenton",
      "Sherwood",
      "Mapperley",
      "Arnold",
      "Edwalton",
      "Ruddington",
      "Carlton",
    ],
    popularVenues: [
      "Colwick Hall Hotel",
      "Goosedale Wedding & Banqueting Venue",
      "Crowne Plaza Nottingham",
      "East Midlands Conference Centre",
      "Wollaton Hall & Deer Park",
      "Kelham Hall & Country Park",
    ],
    extraHighlight:
      "Performing at top Indian wedding venues in Nottingham (Colwick Hall, Goosedale, Wollaton Hall) with Live Dhol & Bhangra DJ fusion",
    extraKeywords: [
      "indian wedding venues in nottingham",
      "dhol players nottingham",
      "bhangra dancers nottingham",
      "punjabi wedding entertainment nottingham",
    ],
    customSeoTitle:
      "Nottingham Dhol Players & Indian Wedding Entertainment (From £250) | 5.0★",
    customSeoDescription:
      "Book 5.0★ Dhol players & Bhangra dancers for Indian wedding venues in Nottingham (Colwick Hall, Goosedale, Kelham Hall) from £250. Call +44-7411496767.",
    nearbySlugs: [
      "derby",
      "loughborough",
      "mansfield",
      "leicester",
      "chesterfield",
    ],
  },
  {
    slug: "leicester",
    city: "Leicester",
    region: "East Midlands",
    travelNote:
      "35 minutes down the M1 from our Derby HQ — priority East Midlands wedding & corporate coverage.",
    customIntro:
      "Serving one of Britain's most vibrant South Asian wedding and cultural capitals, Punjab Bhangra Crew brings authentic Punjabi Dhol drummers, Bhangra dance troupes, ceremonial Band Baja, Jaggo & Boliyan singers, and workplace Diwali workshops across Leicester and Leicestershire.",
    suburbs: [
      "Belgrave (Golden Mile)",
      "Oadby",
      "Wigston",
      "Evington",
      "Rushey Mead",
      "Hamilton",
      "Thurmaston",
      "Birstall",
      "Knighton",
      "Syston",
    ],
    popularVenues: [
      "The Athena Leicester",
      "Winstanley House",
      "The Maher Centre",
      "Prestwold Hall",
      "The Empire Banqueting Hall",
      "Leicester Marriott Hotel",
    ],
    extraKeywords: [
      "bhangra dancers leicester",
      "dhol players leicester",
      "punjabi wedding entertainment leicester",
    ],
    customSeoTitle:
      "Bhangra Dancers & Dhol Players Leicester (From £250) | 5.0★ Wedding Crew",
    nearbySlugs: [
      "loughborough",
      "derby",
      "nottingham",
      "coventry",
      "northampton",
    ],
  },
  {
    slug: "loughborough",
    city: "Loughborough",
    region: "East Midlands",
    travelNote:
      "20 minutes from our Derby (DE24) base via the M1 / A6 corridor.",
    customIntro:
      "Minutes down the A6 and M1 from Derby, Punjab Bhangra Crew supports Loughborough weddings, country-house receptions, university cultural showcases, and corporate team-building days across Charnwood and North Leicestershire.",
    suburbs: [
      "Quorn",
      "Barrow upon Soar",
      "Shepshed",
      "Mountsorrel",
      "Rothley",
      "Sileby",
      "Hathern",
      "Kegworth",
    ],
    popularVenues: [
      "Prestwold Hall",
      "Quorn Country Hotel",
      "Burleigh Court Hotel & Conference Centre",
      "Quorn Grange Hotel",
      "Rothley Court Hotel",
    ],
    nearbySlugs: ["derby", "leicester", "nottingham", "burton-upon-trent"],
  },
  {
    slug: "burton-upon-trent",
    city: "Burton upon Trent",
    region: "Staffordshire",
    travelNote:
      "Under 20 minutes along the A38 from our Derby (DE24) headquarters.",
    customIntro:
      "Located right next door on the A38 corridor from our Chellaston, Derby headquarters, we serve Burton upon Trent and East Staffordshire with responsive Dhol players, Bhangra dancers, Band Baja Baraats, and family Jaggo celebrations.",
    suburbs: [
      "Branston",
      "Stretton",
      "Stapenhill",
      "Winshill",
      "Horninglow",
      "Barton-under-Needwood",
      "Tutbury",
      "Repton",
    ],
    popularVenues: [
      "St George's Park Hilton",
      "Branston Golf & Country Club",
      "Hoar Cross Hall",
      "Pirelli Stadium Hospitality Suites",
      "Dovecliff Hall Hotel",
    ],
    nearbySlugs: [
      "derby",
      "stafford",
      "stoke-on-trent",
      "sutton-coldfield",
      "loughborough",
    ],
  },
  {
    slug: "mansfield",
    city: "Mansfield",
    region: "Nottinghamshire",
    travelNote:
      "35 minutes via the M1 (J28) from our Derby headquarters.",
    customIntro:
      "Delivering high-energy Punjabi Dhol players, Bhangra stage performances, interactive school and workplace workshops, and wedding entrances across Mansfield, Ashfield, and North Nottinghamshire.",
    suburbs: [
      "Mansfield Woodhouse",
      "Sutton-in-Ashfield",
      "Kirkby-in-Ashfield",
      "Forest Town",
      "Berry Hill",
      "Ravenshead",
      "Shirebrook",
    ],
    popularVenues: [
      "Thoresby Park Riding Hall",
      "Rufford Mill & Abbey",
      "Muthu Clumber Park Hotel",
      "281 Restaurant & Rooms",
      "Norwood Park (Southwell)",
    ],
    nearbySlugs: ["nottingham", "chesterfield", "derby", "sheffield"],
  },
  {
    slug: "chesterfield",
    city: "Chesterfield",
    region: "Derbyshire",
    travelNote:
      "35 minutes north via the A38 / M1 from our Derby base.",
    customIntro:
      "Serving Chesterfield, Peak District country estates, and North Derbyshire with authentic Punjabi Dhol drummers, Bhangra dance showcases, acoustic Band Baja, and educational cultural workshops.",
    suburbs: [
      "Brampton",
      "Walton",
      "Hasland",
      "Wingerworth",
      "Staveley",
      "Dronfield",
      "Bolsover",
    ],
    popularVenues: [
      "Ringwood Hall Hotel & Spa",
      "Peak Edge Hotel",
      "Casa Hotel Chesterfield",
      "Stancliffe Hall (Matlock)",
      "Chatsworth & Peak District Estates",
    ],
    nearbySlugs: ["derby", "sheffield", "mansfield", "nottingham"],
  },
  {
    slug: "northampton",
    city: "Northampton",
    region: "East Midlands",
    travelNote:
      "Direct M1 South coverage from our Derby Midlands base.",
    customIntro:
      "Bringing synchronised Dhol players, costumed Bhangra troupes, Band Baja wedding processions, and corporate team-building workshops to Northampton and Northamptonshire manor venues.",
    suburbs: [
      "Abington",
      "Kingsthorpe",
      "Wootton",
      "Duston",
      "Weston Favell",
      "Towcester",
      "Daventry",
    ],
    popularVenues: [
      "Fawsley Hall Hotel & Spa",
      "Sedgebrook Hall",
      "Mercure Northampton",
      " Rushton Hall Hotel",
      "Delapré Abbey",
    ].map((v) => v.trim()),
    nearbySlugs: [
      "kettering",
      "milton-keynes",
      "leicester",
      "coventry",
      "leamington-spa",
    ],
  },
  {
    slug: "kettering",
    city: "Kettering",
    region: "Northamptonshire",
    travelNote:
      "Direct A14 / M1 East Midlands coverage from Derby.",
    customIntro:
      "Supporting Asian weddings, hotel receptions, school cultural days, and corporate offsites across Kettering, Corby, Wellingborough, and East Northamptonshire with 5.0★ rated Punjabi entertainment.",
    suburbs: [
      "Barton Seagrave",
      "Burton Latimer",
      "Rothwell",
      "Desborough",
      "Corby",
      "Wellingborough",
    ],
    popularVenues: [
      "Rushton Hall Hotel & Spa",
      "Kettering Park Hotel & Spa",
      "Boughton House",
      "Kettering Conference Centre",
    ],
    nearbySlugs: ["northampton", "leicester", "cambridge", "milton-keynes"],
  },

  // ================= WEST MIDLANDS & STAFFORDSHIRE (13) =================
  {
    slug: "birmingham",
    city: "Birmingham",
    region: "West Midlands",
    travelNote:
      "45 minutes down the A38 from our Derby (DE24) base — core Midlands wedding & B2B hub.",
    customIntro:
      "Just 45 minutes down the A38 from Derby, Birmingham is one of our busiest performance cities. Punjab Bhangra Crew delivers thunderous Baraat Dhol ensembles, traditional Band Baja, 4-to-12 dancer Bhangra stage productions, Jaggo & Boliyan vocals, and corporate Diwali/DEI workshops across Greater Birmingham.",
    suburbs: [
      "Handsworth",
      "Edgbaston",
      "Moseley",
      "Harborne",
      "Digbeth",
      "Great Barr",
      "Hall Green",
      "Sparkhill",
      "Jewelry Quarter",
      "Erdington",
    ],
    popularVenues: [
      "Edgbaston Stadium Banqueting Suites",
      "The Grand Hotel Birmingham",
      "ICC & Vox Conference Venue Birmingham",
      "Birmingham Botanical Gardens",
      "The Belfry Hotel & Resort",
      "Piccadilly Banqueting Suite",
    ],
    extraHighlight:
      "Dhol players Birmingham, Bhangra classes Birmingham, Bhangra DJ Birmingham fusion & Sikh wedding DJ sets",
    extraKeywords: [
      "dhol players birmingham",
      "bhangra classes birmingham",
      "bhangra dj birmingham",
      "bhangra dancers birmingham",
      "punjabi dance classes birmingham",
    ],
    customSeoTitle:
      "Dhol Players, Bhangra Dancers & Classes Birmingham (From £250) | 5.0★",
    customSeoDescription:
      "Hire 5.0★ Dhol players Birmingham, Bhangra dancers, Bhangra classes Birmingham & Bhangra DJ Birmingham fusion from £250. Instant quote: call +44-7411496767.",
    nearbySlugs: [
      "solihull",
      "wolverhampton",
      "west-bromwich",
      "walsall",
      "sutton-coldfield",
    ],
  },
  {
    slug: "wolverhampton",
    city: "Wolverhampton",
    region: "West Midlands",
    travelNote:
      "50 minutes via the A38 / M6 from our Derby headquarters.",
    customIntro:
      "Rooted in authentic Punjabi folk tradition, Punjab Bhangra Crew serves Wolverhampton's renowned Sikh and Punjabi community with Gurdwara Baraat Band Baja, Milni Dhol players, Jaggo & Boliyan nights, and high-energy Bhangra reception troupes.",
    suburbs: [
      "Penn",
      "Tettenhall",
      "Wednesfield",
      "Blakenhall",
      "Compton",
      "Bilston",
      "Codsall",
      "Perton",
    ],
    popularVenues: [
      "The Mount Hotel Country Manor",
      "Grand Station Wolverhampton",
      "Molineux Stadium Banqueting Suites",
      "Pendrell Hall Country House",
      "Park Hall Hotel & Spa",
    ],
    extraHighlight:
      "Bhangra dancers Wolverhampton, Dhol players Wolverhampton, Bhangra classes & Bollywood dance workshops Wolverhampton",
    extraKeywords: [
      "bhangra dancers wolverhampton",
      "dhol players wolverhampton",
      "bhangra classes wolverhampton",
      "bollywood dance workshops wolverhampton",
    ],
    customSeoTitle:
      "Bhangra Dancers, Dhol & Bollywood Workshops Wolverhampton (From £250)",
    customSeoDescription:
      "Book 5.0★ Bhangra dancers Wolverhampton, Dhol players, Bhangra classes & Bollywood dance workshops Wolverhampton from £250. Call +44-7411496767.",
    nearbySlugs: [
      "walsall",
      "dudley",
      "west-bromwich",
      "birmingham",
      "telford",
    ],
  },
  {
    slug: "coventry",
    city: "Coventry",
    region: "West Midlands",
    travelNote:
      "50 minutes via the M1 / M69 from our Derby base.",
    customIntro:
      "Delivering costumed Bhangra dance troupes, synchronised Dhol players, Band Baja wedding processions, and interactive workshops for Coventry weddings, corporate conferences, and Warwick/Coventry University showcases.",
    suburbs: [
      "Foleshill",
      "Earlsdon",
      "Finham",
      "Allesley",
      "Binley",
      "Tile Hill",
      "Kenilworth",
      "Bedworth",
    ],
    popularVenues: [
      "Coombe Abbey Hotel",
      "Coventry Building Society Arena Suites",
      "Ansty Hall Hotel",
      "Warwick Conferences (University of Warwick)",
      "Nailcote Hall Hotel",
    ],
    extraHighlight:
      "Bhangra dancers Coventry, Coventry Bhangra classes, Bhangra DJ Coventry fusion & Dhol players Coventry",
    extraKeywords: [
      "bhangra dancers coventry",
      "coventry bhangra classes",
      "bhangra classes coventry",
      "bhangra dj coventry",
      "dhol players coventry",
    ],
    customSeoTitle:
      "Bhangra Dancers, Dhol & Bhangra Classes Coventry (From £250) | 5.0★",
    customSeoDescription:
      "Hire 5.0★ Bhangra dancers Coventry, Dhol players Coventry, Bhangra DJ Coventry fusion & Coventry Bhangra classes from £250. Call +44-7411496767.",
    nearbySlugs: [
      "leamington-spa",
      "solihull",
      "birmingham",
      "leicester",
      "northampton",
    ],
  },
  {
    slug: "stoke-on-trent",
    city: "Stoke-on-Trent",
    region: "Staffordshire",
    travelNote:
      "40 minutes straight along the A50 from our Derby (DE24) base.",
    customIntro:
      "Connected directly via the A50 from Chellaston, Derby, we serve Stoke-on-Trent, Newcastle-under-Lyme, and North Staffordshire with live Punjabi Dhol players, Bhangra dancers, wedding Band Baja, and cultural workshops.",
    suburbs: [
      "Hanley",
      "Newcastle-under-Lyme",
      "Trentham",
      "Fenton",
      "Longton",
      "Burslem",
      "Tunstall",
      "Stone",
    ],
    popularVenues: [
      "DoubleTree by Hilton Stoke-on-Trent",
      "Trentham Gardens & Estate",
      "Moddershall Oaks Country Spa Retreat",
      "Keele Hall (Keele University)",
      "Aston Marina (Stone)",
    ],
    nearbySlugs: [
      "stafford",
      "burton-upon-trent",
      "derby",
      "stockport",
      "manchester",
    ],
  },
  {
    slug: "solihull",
    city: "Solihull",
    region: "West Midlands",
    travelNote:
      "50 minutes down the A38 / M42 from our Derby base.",
    customIntro:
      "Providing refined Punjabi Dhol entrances, choreographed Bhangra troupes, acoustic Sufi/Punjabi singers, and Band Baja processions for luxury hotels, NEC conferences, and manor weddings across Solihull.",
    suburbs: [
      "Knowle",
      "Dorridge",
      "Shirley",
      "Olton",
      "Hampton-in-Arden",
      "Meriden",
      "Dickens Heath",
    ],
    popularVenues: [
      "Hampton Manor",
      "Hogarths Hotel & Restaurant",
      "National Conference Centre (NCC) Solihull",
      "Hilton Birmingham Metropole (NEC)",
      "Forest of Arden Country Club",
    ],
    nearbySlugs: [
      "birmingham",
      "coventry",
      "leamington-spa",
      "sutton-coldfield",
    ],
  },
  {
    slug: "walsall",
    city: "Walsall",
    region: "West Midlands",
    travelNote:
      "45 minutes via the A38 / M6 Toll from our Derby headquarters.",
    customIntro:
      "Serving Walsall's thriving Punjabi and Asian wedding community with Gurdwara Baraat Dhol players, ceremonial Band Baja, Jaggo & Boliyan live singing, and dynamic Bhangra reception shows.",
    suburbs: [
      "Aldridge",
      "Pleck",
      "Caldmore",
      "Palfrey",
      "Streetly",
      "Willenhall",
      "Darlaston",
      "Great Wyrley",
    ],
    popularVenues: [
      "Fairlawns Hotel & Spa",
      "Bescot Stadium Banqueting Suites",
      "Calderfields Golf & Country Club",
      "Village Hotel Walsall",
    ],
    nearbySlugs: [
      "wolverhampton",
      "west-bromwich",
      "sutton-coldfield",
      "birmingham",
      "stafford",
    ],
  },
  {
    slug: "west-bromwich",
    city: "West Bromwich",
    region: "West Midlands",
    travelNote:
      "50 minutes from Derby via the A38 & M6.",
    customIntro:
      "Bringing authentic Punjabi Dhol percussion, Bhangra dance formations, Band Baja, and family Sangeet entertainment across West Bromwich, Smethwick, and Sandwell.",
    suburbs: [
      "Smethwick",
      "Oldbury",
      "Tipton",
      "Wednesbury",
      "Rowley Regis",
      "Bearwood",
      "Great Bridge",
    ],
    popularVenues: [
      "The Hawthorns Stadium Suites",
      "Mercure Birmingham West Hotel",
      "forays across Sandwell Valley & Soho Loop venues",
    ].map((v) =>
      v.startsWith("forays") ? "Sandwell Park & Smethwick Banqueting Suites" : v
    ),
    nearbySlugs: ["birmingham", "walsall", "dudley", "wolverhampton"],
    extraHighlight:
      "Jago party entertainment & venues in West Bromwich, Smethwick & Sandwell plus Dhol players and Bhangra dancers",
    extraKeywords: [
      "jago party venues in west bromwich",
      "dhol players west bromwich",
      "bhangra dancers west bromwich",
    ],
  },
  {
    slug: "dudley",
    city: "Dudley",
    region: "West Midlands",
    travelNote:
      "Direct West Midlands M6 / M5 dispatch from Derby.",
    customIntro:
      "High-energy Dhol players, costumed Bhangra dancers, and traditional Band Baja for weddings, receptions, and community festivals across Dudley, Stourbridge, Halesowen, and the Black Country.",
    suburbs: [
      "Stourbridge",
      "Halesowen",
      "Kingswinford",
      "Brierley Hill",
      "Sedgley",
      "Netherton",
    ],
    popularVenues: [
      "Copthorne Hotel Merry Hill-Dudley",
      "Himley Hall & Park",
      "Hagley Hall (Stourbridge)",
      "TheVenue Dudley",
    ],
    nearbySlugs: ["wolverhampton", "west-bromwich", "birmingham", "worcester"],
  },
  {
    slug: "sutton-coldfield",
    city: "Sutton Coldfield",
    region: "West Midlands",
    travelNote:
      "35 minutes straight down the A38 from our Derby (DE24) HQ.",
    customIntro:
      "Just 35 minutes down the A38 from Derby, Punjab Bhangra Crew performs regularly at Sutton Coldfield country estates, golf resorts, and luxury wedding receptions with live Dhol, Band Baja, and Bhangra showcases.",
    suburbs: [
      "Four Oaks",
      "Wylde Green",
      "Little Aston",
      "Walmley",
      "Boldmere",
      "Lichfield (nearby)",
      "Tamworth (nearby)",
    ],
    popularVenues: [
      "The Belfry Hotel & Resort",
      "New Hall Hotel & Spa",
      "Moor Hall Hotel & Spa",
      "Swinfen Hall Hotel (Lichfield)",
      "Drayton Manor Park Suites",
    ],
    nearbySlugs: [
      "birmingham",
      "burton-upon-trent",
      "walsall",
      "solihull",
      "derby",
    ],
  },
  {
    slug: "leamington-spa",
    city: "Leamington Spa",
    region: "Warwickshire",
    travelNote:
      "Direct M1 / M69 / A46 Warwickshire coverage from Derby.",
    customIntro:
      "Pairing Royal Leamington Spa and Warwick's Regency architecture and country estates with immaculate Punjabi Dhol players, ceremonial Band Baja, Bhangra troupes, and acoustic Sufi vocalists.",
    suburbs: [
      "Warwick",
      "Kenilworth",
      "Whitnash",
      "Cubbington",
      "Lillington",
      "Stratford-upon-Avon",
    ],
    popularVenues: [
      "Mallory Court Country House Hotel",
      "Chesford Grange Hotel",
      "Warwick Castle Banqueting",
      "stoneleigh Abbey",
      "Walton Hall Hotel & Spa",
    ].map((v) => (v === "stoneleigh Abbey" ? "Stoneleigh Abbey" : v)),
    nearbySlugs: ["coventry", "solihull", "birmingham", "oxford", "northampton"],
  },
  {
    slug: "telford",
    city: "Telford",
    region: "Shropshire",
    travelNote:
      "Direct A38 / M54 Shropshire coverage from our Midlands base.",
    customIntro:
      "Delivering Punjabi wedding Dhol players, Bhangra dancers, Band Baja processions, and conference energiser workshops across Telford, Shrewsbury, and Shropshire country estates.",
    suburbs: [
      "Wellington",
      "Oakengates",
      "Ironbridge",
      "Priorslee",
      "Hadley",
      "Newport",
      "Shrewsbury",
    ],
    popularVenues: [
      "Telford International Centre",
      "Hadley Park House Hotel",
      "Mercure Telford Centre",
      "Weston Park (Shropshire border)",
      "Rowton Castle",
    ],
    nearbySlugs: ["wolverhampton", "stafford", "stoke-on-trent", "walsall"],
  },
  {
    slug: "stafford",
    city: "Stafford",
    region: "Staffordshire",
    travelNote:
      "40 minutes via the A50 / A518 from our Derby headquarters.",
    customIntro:
      "Serving Stafford, Cannock, Uttoxeter, and rural Staffordshire barn and manor venues with mobile acoustic Band Baja, synchronised Dhol drummers, and Bhangra wedding & corporate showcases.",
    suburbs: [
      "Weeping Cross",
      "Baswich",
      "wildwood",
      "Cannock",
      "Rugeley",
      "Uttoxeter",
      "Penkridge",
    ].map((s) => (s === "wildwood" ? "Wildwood" : s)),
    popularVenues: [
      "Weston Hall",
      "Sandon Hall",
      "Ingestre Hall",
      "The Moat House Acton Trussell",
      "Shugborough Estate",
    ],
    nearbySlugs: [
      "stoke-on-trent",
      "burton-upon-trent",
      "wolverhampton",
      "telford",
      "walsall",
    ],
  },
  {
    slug: "worcester",
    city: "Worcester",
    region: "Worcestershire",
    travelNote:
      "Direct M42 / M5 Worcestershire coverage from the Midlands.",
    customIntro:
      "Bringing authentic Punjabi Dhol players, Band Baja, Bhangra dance troupes, and cultural workshops to Worcester, Malvern, Bromsgrove, and Worcestershire country manor weddings.",
    suburbs: [
      "St John's",
      "Battenhall",
      "Warndon",
      "Droitwich Spa",
      "Bromsgrove",
      "Malvern",
      "Redditch",
    ],
    popularVenues: [
      "Stanbrook Abbey Hotel",
      "Birtsmorton Court",
      "Grafton Manor",
      "Worcestershire County Cricket Club Suites",
      "Curradine Barns",
    ],
    nearbySlugs: ["birmingham", "dudley", "solihull", "bristol", "oxford"],
  },

  // ================= LONDON & GREATER LONDON HUBS (10) =================
  {
    slug: "london",
    city: "London",
    region: "Greater London",
    travelNote:
      "Nationwide UK touring crew — regular weekend weddings & weekday corporate workshops across Central & Greater London.",
    customIntro:
      "Punjab Bhangra Crew tours into Central and Greater London every week for Mayfair and Park Lane hotel weddings, Canary Wharf and City corporate Diwali & DEI Bhangra workshops, live Punjabi & Bollywood wedding singers in London, conference energisers, and grand Asian banqueting receptions.",
    suburbs: [
      "Mayfair & Park Lane",
      "City of London",
      "Canary Wharf",
      "Westminster",
      "Kensington",
      "Knightsbridge",
      "Greenwich",
      "Stratford",
      "North Finchley",
      " Battersea",
    ].map((s) => s.trim()),
    popularVenues: [
      "Grosvenor House Suites Park Lane",
      "The Dorchester & London Hilton on Park Lane",
      "Meridian Grand (North London)",
      "East Wintergarden Canary Wharf",
      "Syon Park & Conservatory",
      "The Landmark London",
    ],
    extraHighlight:
      "Hire Punjabi singers for weddings in London, Bollywood singers, Bhangra dancers, Dhol players & classes across Greater London",
    extraKeywords: [
      "bhangra dance london",
      "bhangra dancers london",
      "dhol players london",
      "bhangra classes london",
      "punjabi singers for weddings london",
      "hire punjabi singers london",
      "punjabi singer provider london",
      "hire bollywood singers london",
    ],
    customSeoTitle:
      "Punjabi Singers for Weddings London, Bhangra Dancers & Dhol (From £250) | 5.0★",
    nearbySlugs: ["wembley", "southall", "ilford", "harrow", "croydon"],
  },
  {
    slug: "southall",
    city: "Southall",
    region: "West London",
    travelNote:
      "Full West London coverage — tailored for Gurdwara arrivals, Jaggo nights & family celebrations.",
    customIntro:
      "Known across Britain as Little Punjab, Southall demands true Punjabi folk authenticity. As a trusted Punjabi singer provider, Indian artist management, and Bollywood event organizer in Southall, Punjab Bhangra Crew brings Punjabi & Hindi live show singers, Gurdwara Baraat Band Baja, thunderous Milni Dhol players, Bhangra classes, and live Jaggo & Boliyan performers across Southall and Ealing.",
    suburbs: [
      "Southall Broadway",
      "Southall Green",
      "Norwood Green",
      "Dormers Wells",
      "Lady Margaret Road",
      "Havelock",
      "Hanwell",
    ],
    popularVenues: [
      "Sri Guru Singh Sabha Southall Area Receptions",
      "Osterley Park & House (nearby)",
      "Crystal Klub Banqueting",
      "The Himalaya Palace Suites",
      "West London Banqueting Corridors",
    ],
    extraHighlight:
      "Top Punjabi singer provider in Southall, Bollywood & Hindi wedding singers, Indian artist management, concert organizer, Bhangra classes Southall & Dhol players",
    extraKeywords: [
      "bhangra classes southall",
      "dhol players southall",
      "bhangra dancers southall",
      "top punjabi singer provider in southall",
      "punjabi singer provider southall",
      "punjabi singer provider near southall",
      "punjabi singers for events southall",
      "punjabi concert organizer southall",
      "bollywood event organizer in southall",
      "bollywood wedding singers southall",
      "bollywood singers provides southall",
      "hindi singers for live shows southall",
      "indian artist management southall",
    ],
    customSeoTitle:
      "Punjabi Singer Provider, Concert Organizer & Bhangra Classes Southall (£250+) | 5.0★",
    nearbySlugs: ["hayes", "hounslow", "ealing", "wembley", "slough"],
  },
  {
    slug: "wembley",
    city: "Wembley",
    region: "North West London",
    travelNote:
      "Direct M1 South arrival right into Brent & North West London.",
    customIntro:
      "With direct M1 access from our Midlands base into North West London, Punjab Bhangra Crew acts as a full-service desi event company in Wembley — delivering Punjabi concert management, Punjabi, Bollywood & Hindi wedding singers, synchronised Dhol duos, Band Baja processions, and 4-to-10 dancer Bhangra stage shows for Wembley's premier Asian wedding venues.",
    suburbs: [
      "Wembley Park",
      "Alperton",
      "Sudbury",
      "Preston Road",
      "Ealing Road",
      "Tokyngton",
      "Kingsbury",
      "Neasden",
    ],
    popularVenues: [
      "Hilton London Wembley",
      "Sattavis Patidar Centre",
      "Wembley Stadium Hospitality Suites",
      "Drum at Wembley",
      "Kadwa Patidar Centre (nearby)",
    ],
    nearbySlugs: ["harrow", "ealing", "southall", "london", "watford"],
    extraHighlight:
      "Punjabi concert management in Wembley, Punjabi & Bollywood wedding singers, desi event company Wembley & Dhol players",
    extraKeywords: [
      "punjabi concert management in wembley",
      "punjabi singers for weddings wembley",
      "desi event company wembley",
      "bollywood event singers wembley",
      "bollywood singer provider wembley",
      "hindi singer provider wembley",
    ],
    customSeoTitle:
      "Punjabi Singers, Concert Management & Desi Event Company Wembley (£250+) | 5.0★",
  },
  {
    slug: "ilford",
    city: "Ilford",
    region: "East London",
    travelNote:
      "Full East London & Essex M11 / A406 coverage.",
    customIntro:
      "Serving Ilford, Seven Kings, Goodmayes, and Redbridge's thriving Punjabi, Sikh, and Hindu wedding scene with Baraat Dhol players, ceremonial Band Baja, Jaggo & Boliyan vocals, and Bhangra reception troupes.",
    suburbs: [
      "Seven Kings",
      "Goodmayes",
      "Gants Hill",
      "Barkingside",
      "Newbury Park",
      "Valentines",
      "Chadwell Heath",
      "Wanstead",
    ],
    popularVenues: [
      "The Willows Banqueting Venue",
      "Coliseum Suite Ilford",
      "chak89 / East London Banqueting Suites",
      "Valentines Mansion & Gardens",
      "Prince Regent Hotel Chigwell (nearby)",
    ].map((v) =>
      v.startsWith("chak89") ? "ariya & Redbridge Banqueting Suites".replace("ariya", "Ariya") : v
    ),
    extraHighlight:
      "Bhangra classes in East London (Ilford, Redbridge & Stratford), Punjabi singer provider Ilford, wedding Baraat Dhol players & Band Baja",
    extraKeywords: [
      "bhangra classes in east london",
      "bhangra dancers east london",
      "dhol players ilford",
      "punjabi singer provider ilford",
    ],
    customSeoTitle:
      "Bhangra Classes in East London & Ilford Dhol Players (From £250) | 5.0★",
    nearbySlugs: ["romford", "london", "wembley", "croydon"],
  },
  {
    slug: "harrow",
    city: "Harrow",
    region: "North West London",
    travelNote:
      "Direct M1 South access to Harrow, Stanmore & Pinner.",
    customIntro:
      "Providing refined Asian wedding entertainment across Harrow, Stanmore, and Pinner — as an Indian entertainment company near Harrow offering Indian & Bollywood wedding singers, Bollywood concert organization, Hindu Jaan Band Baja, Sikh Baraat Dhol players, Sangeet choreography, and Bhangra stage performances.",
    suburbs: [
      "Stanmore",
      "Pinner",
      "Kenton",
      "Harrow on the Hill",
      "Wealdstone",
      "Rayners Lane",
      "Hatch End",
      "Edgware",
    ],
    popularVenues: [
      "Kadwa Patidar Centre Harrow",
      "Dhamecha Lohana Centre",
      "Grim's Dyke Hotel (Old Redding)",
      "The Hive Banqueting Suites Stanmore",
      "Harrow School Speech Room & Grounds",
    ],
    nearbySlugs: ["wembley", "watford", "ealing", "southall", "st-albans"],
    extraHighlight:
      "Indian entertainment company near Harrow, hire Indian singers for weddings in Harrow & Bollywood concert organizer",
    extraKeywords: [
      "indian entertainment company near harrow",
      "indian singer for weddings in harrow",
      "hire indian singers harrow",
      "bollywood concert organizer harrow",
    ],
    customSeoTitle:
      "Indian Singers, Bollywood Event Organizer & Bhangra Harrow (£250+) | 5.0★",
  },
  {
    slug: "hounslow",
    city: "Hounslow",
    region: "West London",
    travelNote:
      "Complete West London & Heathrow hotel corridor coverage.",
    customIntro:
      "Supporting Hounslow, Osterley, Isleworth, and Heathrow luxury hotel weddings and corporate conferences with synchronised Punjabi Dhol players, Band Baja, Bhangra dancers, and live Punjabi/Sufi singers.",
    suburbs: [
      "Osterley",
      "Heston",
      "Isleworth",
      "Chiswick",
      "Feltham",
      "Cranford",
      "Brentford",
      "Twickenham",
    ],
    popularVenues: [
      "Syon Park (Brentford / Isleworth)",
      "Osterley Park & House",
      "Sofitel London Heathrow Terminal 5",
      "Renaissance & Radisson Blu Heathrow Suites",
      "Twickenham Stadium Suites",
    ],
    nearbySlugs: ["southall", "hayes", "slough", "windsor", "ealing"],
    extraHighlight:
      "Punjabi singers for live shows in Hounslow, Heathrow wedding Dhol players, Band Baja & Bhangra dancers",
    extraKeywords: [
      "punjabi singers for live shows hounslow",
      "dhol players hounslow",
      "bhangra dancers hounslow",
    ],
  },
  {
    slug: "hayes",
    city: "Hayes",
    region: "West London",
    travelNote:
      "Full Hillingdon, Uxbridge & West London coverage.",
    customIntro:
      "Delivering authentic Punjabi Dhol players, Jaggo & Boliyan pre-wedding entertainment, Baraat Band Baja, and Bhangra dance showcases across Hayes, Uxbridge, and Hillingdon.",
    suburbs: [
      "Hayes End",
      "Harlington",
      "Yeading",
      "Uxbridge",
      "West Drayton",
      "Ruislip",
      "Hillingdon",
    ],
    popularVenues: [
      "Radisson RED & Sheraton Skyline Heathrow",
      "Stockley Park Corporate Venues",
      "Brunel University Auditorium & Suites",
      "Theudor Barn / Hillingdon Banqueting Halls".replace("Theudor", "West London"),
    ],
    nearbySlugs: ["southall", "hounslow", "slough", "high-wycombe", "wembley"],
  },
  {
    slug: "ealing",
    city: "Ealing",
    region: "West London",
    travelNote:
      "Direct A40 / M40 West London access.",
    customIntro:
      "Serving Ealing, Acton, Greenford, and Perivale with vibrant Punjabi Bhangra dancers, live Dhol drummers, corporate cultural workshops, and private Sangeet choreography.",
    suburbs: [
      "Ealing Broadway",
      "Greenford",
      "Perivale",
      "Northolt",
      "Acton",
      "Pitshanger",
      "Hanwell",
    ],
    popularVenues: [
      "Ealing Town Hall (Victoria Hall)",
      "Pitzhanger Manor & Gallery",
      "DoubleTree by Hilton London Ealing",
      "Lager / Perivale Banqueting Venues".replace("Lager / ", ""),
    ],
    nearbySlugs: ["southall", "wembley", "hounslow", "harrow", "london"],
  },
  {
    slug: "croydon",
    city: "Croydon",
    region: "South London",
    travelNote:
      "Full South London & Surrey wedding & corporate coverage.",
    customIntro:
      "Bringing synchronised Dhol players, costumed Bhangra troupes, Band Baja wedding processions, and workplace workshops to Croydon, Sutton, Bromley, and Surrey banqueting venues.",
    suburbs: [
      "Purley",
      "Sanderstead",
      "Thornton Heath",
      "Shirley",
      "Coulsdon",
      "Sutton",
      "Mitcham",
      "Bromley",
    ],
    popularVenues: [
      "Grand Sapphire Hotel & Banqueting Croydon",
      "Addington Palace",
      "Selsdon Park Hotel",
      "Oaks Farm Barn",
    ],
    nearbySlugs: ["london", "crawley", "hounslow", "ilford"],
  },
  {
    slug: "romford",
    city: "Romford",
    region: "East London & Essex",
    travelNote:
      "Full Havering, East London & Essex manor wedding coverage.",
    customIntro:
      "Pairing Essex country estates and Romford banqueting suites with 100% mobile Band Baja Baraats, thunderous Dhol couple entrances, and 5.0★ rated Bhangra dance troupes.",
    suburbs: [
      "Gidea Park",
      "Hornchurch",
      "Upminster",
      "Collier Row",
      "Brentwood",
      "Chigwell",
      "Barking",
    ],
    popularVenues: [
      "Maylands Golf Club & Essex Country Estates",
      "Orsett Hall Hotel (Essex)",
      "Stock Brook Manor (Billericay)",
      "Boreham House (Chelmsford corridor)",
    ],
    nearbySlugs: ["ilford", "london", "cambridge"],
  },

  // ================= THAMES VALLEY, HOME COUNTIES & EAST (11) =================
  {
    slug: "slough",
    city: "Slough",
    region: "Berkshire",
    travelNote:
      "Direct M1 / M25 / M4 Berkshire & Thames Valley coverage.",
    customIntro:
      "Serving Slough, Langley, Farnham Royal, and Berkshire's vibrant Punjabi community with Gurdwara Baraat Dhol players, ceremonial Band Baja, Jaggo & Boliyan nights, Bhangra dancers, and Slough Trading Estate corporate Diwali workshops.",
    suburbs: [
      "Langley",
      "Cippenham",
      "Farnham Royal",
      "Burnham",
      "Wexham",
      "Upton",
      "Chalvey",
      "Iver",
    ],
    popularVenues: [
      "Stoke Place Country House",
      "Baylis House Hotel Slough",
      "Burnham Beeches Hotel",
      "Copthorne Hotel Slough-Windsor",
      "pinewood Hotel (Wexham)".replace("pinewood", "The Pinewood"),
    ],
    extraHighlight:
      "Bhangra dancers Slough, Bhangra classes Slough, desi event planner Slough, Gurdwara Baraat Dhol players & corporate Diwali workshops",
    extraKeywords: [
      "bhangra dancers slough",
      "bhangra classes slough",
      "dhol players slough",
      "desi event planner slough",
    ],
    customSeoTitle:
      "Bhangra Dancers, Dhol & Bhangra Classes Slough (From £250) | 5.0★",
    nearbySlugs: ["windsor", "reading", "hayes", "southall", "high-wycombe"],
  },
  {
    slug: "windsor",
    city: "Windsor",
    region: "Berkshire",
    travelNote:
      "Full Royal Berkshire & Thames Valley country-estate wedding coverage.",
    customIntro:
      "Delivering regal Band Baja Baraat processions, tailored Punjabi Dhol players, live Sufi/Punjabi singers, and choreographed Bhangra showcases for luxury weddings and leadership retreats across Windsor, Ascot, and Maidenhead.",
    suburbs: [
      "Eton",
      "Old Windsor",
      "Ascot",
      "Sunningdale",
      "Virginia Water",
      "Maidenhead",
      "Bray",
      "Taplow",
    ],
    popularVenues: [
      "Fairmont Windsor Park",
      "De Vere Beaumont Estate",
      "Oakley Court Windsor",
      "Coworth Park (Ascot)",
      "Cliveden House (Taplow)",
    ],
    nearbySlugs: ["slough", "reading", "hounslow", "high-wycombe"],
  },
  {
    slug: "reading",
    city: "Reading",
    region: "Berkshire",
    travelNote:
      "Direct M40 / A34 / M4 Thames Valley coverage.",
    customIntro:
      "Supporting Reading, Wokingham, and Thames Valley business parks and country estates with corporate Bhangra team-building workshops, Diwali town halls, wedding Dhol players, and Band Baja.",
    suburbs: [
      "Caversham",
      "Earley",
      "Tilehurst",
      "Woodley",
      "Shinfield",
      "Winnersh",
      "Wokingham",
      "Newbury",
    ],
    popularVenues: [
      "De Vere Wokefield Estate",
      "Select Car Leasing Stadium Suites",
      "voco Reading Hotel",
      "Trunkwell House",
      "Silchester Farm",
    ],
    nearbySlugs: ["slough", "windsor", "oxford", "high-wycombe"],
  },
  {
    slug: "watford",
    city: "Watford",
    region: "Hertfordshire",
    travelNote:
      "Straight down the M1 to J5/J6 from our Derby headquarters.",
    customIntro:
      "With direct M1 motorway links from Derby into Hertfordshire, Punjab Bhangra Crew serves Watford luxury estates, golf resorts, and corporate headquarters with Band Baja, Dhol players, Bhangra dancers, and team workshops.",
    suburbs: [
      "Bushey",
      "Rickmansworth",
      "Croxley Green",
      "Garston",
      "Leavesden",
      "Radlett",
      "Elstree & Borehamwood",
    ],
    popularVenues: [
      "The Grove (Chandler's Cross)",
      "Sopwell House (nearby St Albans)",
      "Hunton Park Hotel",
      "Aldenham Country Park & Manor Venues",
      "Hilton London Watford",
    ],
    nearbySlugs: ["st-albans", "harrow", "wembley", "luton", "high-wycombe"],
  },
  {
    slug: "luton",
    city: "Luton",
    region: "Bedfordshire",
    travelNote:
      "Direct M1 South (J10/J11) dispatch from Derby.",
    customIntro:
      "Providing high-impact Punjabi Dhol players, wedding Band Baja, Bhangra stage performances, and educational cultural workshops across Luton, Dunstable, Hitchin, and Bedfordshire estates.",
    suburbs: [
      "Barton Hills",
      "Stopsley",
      "Challney",
      "Biscot",
      "Dunstable",
      "Harpenden",
      "Hitchin",
      "Bedford",
    ],
    popularVenues: [
      "Luton Hoo Hotel, Golf & Spa",
      "Wrest Park (Silsoe)",
      "Putteridge Bury",
      "Venue 360 & Bedfordshire Banqueting Suites",
    ],
    extraKeywords: [
      "bhangra dancers luton",
      "dhol players luton",
      "bhangra classes luton",
    ],
    customSeoTitle:
      "Bhangra Dancers & Dhol Players Luton (From £250) | 5.0★ Wedding Crew",
    nearbySlugs: [
      "st-albans",
      "watford",
      "milton-keynes",
      "cambridge",
      "northampton",
    ],
  },
  {
    slug: "milton-keynes",
    city: "Milton Keynes",
    region: "Buckinghamshire",
    travelNote:
      "1 hour down the M1 (J14) from our Derby headquarters.",
    customIntro:
      "Positioned an hour south of Derby on the M1, Milton Keynes is a key hub for our corporate away-day Bhangra workshops, conference icebreakers, country-house Band Baja Baraats, and reception Dhol & Bhangra shows.",
    suburbs: [
      "Central Milton Keynes",
      "Bletchley",
      "Newport Pagnell",
      "Stony Stratford",
      "Wolverton",
      "Woburn Sands",
      "Shenley Brook End",
      "Buckingham",
    ],
    popularVenues: [
      "Woburn Abbey & Sculpture Gallery",
      "Horwood House Hotel",
      "Chicheley Hall",
      "Hotel La Tour Milton Keynes",
      "Stadium MK DoubleTree Suites",
    ],
    nearbySlugs: [
      "northampton",
      "luton",
      "oxford",
      "high-wycombe",
      "cambridge",
    ],
  },
  {
    slug: "st-albans",
    city: "St Albans",
    region: "Hertfordshire",
    travelNote:
      "Direct M1 South Hertfordshire coverage from Derby.",
    customIntro:
      "Bringing immaculate Punjabi Dhol players, ceremonial Band Baja, Bhangra dance troupes, and acoustic Sufi singers to St Albans, Hatfield, and Hertfordshire country manor weddings.",
    suburbs: [
      "Harpenden",
      "Hatfield",
      "London Colney",
      "Park Street",
      "Redbourn",
      "Wheathampstead",
      "Welwyn Garden City",
    ],
    popularVenues: [
      "Sopwell House St Albans",
      "Hatfield House",
      "St Michael's Manor Hotel",
      "Brocket Hall (Welwyn)",
      "pendley Manor (Tring)".replace("pendley", "Pendley"),
    ],
    nearbySlugs: ["watford", "luton", "harrow", "london", "cambridge"],
  },
  {
    slug: "high-wycombe",
    city: "High Wycombe",
    region: "Buckinghamshire",
    travelNote:
      "Full Chilterns & South Buckinghamshire coverage via M1 / M40.",
    customIntro:
      "Serving High Wycombe, Beaconsfield, Marlow, and Buckinghamshire manor weddings and corporate retreats with authentic Punjabi Dhol drummers, Band Baja, and Bhangra performers.",
    suburbs: [
      "Beaconsfield",
      "Marlow",
      "Amersham",
      "Gerrards Cross",
      "Bourne End",
      "Hazlemere",
      "Aylesbury",
    ],
    popularVenues: [
      "Hedsor House (Taplow / Bourne End)",
      "Danesfield House Hotel & Spa (Marlow)",
      "Latimer Place (Chesham)",
      "Missenden Abbey",
      "Hartwell House (Aylesbury)",
    ],
    nearbySlugs: ["slough", "windsor", "watford", "oxford", "milton-keynes"],
  },
  {
    slug: "oxford",
    city: "Oxford",
    region: "Oxfordshire",
    travelNote:
      "Direct M40 / A34 Oxfordshire coverage from the Midlands.",
    customIntro:
      "Delivering refined Punjabi Dhol entrances, acoustic Band Baja processions, costumed Bhangra troupes, and college ball / corporate workshops across Oxford and Oxfordshire country estates.",
    suburbs: [
      "Headington",
      "Summertown",
      "Cowley",
      "Jericho",
      "Bicester",
      "Abingdon",
      "Banbury",
      "Henley-on-Thames",
    ],
    popularVenues: [
      "Blenheim Palace (Woodstock)",
      "Ashmolean Museum & Oxford College Halls",
      "Le Manoir aux Quat'Saisons",
      "Caswell House",
      "Kirtlington Park",
    ],
    nearbySlugs: [
      "milton-keynes",
      "reading",
      "high-wycombe",
      "leamington-spa",
      "northampton",
    ],
  },
  {
    slug: "cambridge",
    city: "Cambridge",
    region: "Cambridgeshire",
    travelNote:
      "Direct A14 East of England coverage from our Midlands base.",
    customIntro:
      "Connected directly along the A14, we serve Cambridge tech & biotech corporate parks with interactive Bhangra team-building workshops, alongside May Balls, Asian weddings, and Peterborough/Cambridgeshire celebrations.",
    suburbs: [
      "Cambridge Science Park",
      "Trumpington",
      "Chesterton",
      "Cherry Hinton",
      "Ely",
      "Huntingdon",
      "St Neots",
      "Peterborough",
    ],
    popularVenues: [
      "Madingly Hall",
      "University Arms Hotel Cambridge",
      "Cambridge College May Ball Grounds",
      "Longstowe Hall",
      "Chippenham Park",
    ].map((v) => (v === "Madingly Hall" ? "Madingley Hall" : v)),
    nearbySlugs: [
      "kettering",
      "luton",
      "milton-keynes",
      "st-albans",
      "romford",
    ],
  },
  {
    slug: "crawley",
    city: "Crawley",
    region: "West Sussex & Gatwick",
    travelNote:
      "Full Sussex, Surrey & Gatwick hotel corridor coverage.",
    customIntro:
      "Bringing authentic Punjabi Dhol players, ceremonial Band Baja, and Bhangra dance troupes to Crawley, Gatwick luxury hotels, Horsham, and Sussex manor house weddings.",
    suburbs: [
      "Three Bridges",
      "Pound Hill",
      "Maidenbower",
      "Ifield",
      "Horsham",
      "East Grinstead",
      "Reigate",
      "Brighton (Sussex coast)",
    ],
    popularVenues: [
      "South Lodge Hotel (Horsham)",
      "Alexander House Hotel & Utopia Spa",
      "Arora Hotel Gatwick / Crawley",
      "mannings Heath Estate".replace("mannings", "Mannings"),
      "Slaugham Place",
    ],
    nearbySlugs: ["croydon", "london", "windsor", "hounslow"],
  },

  // ================= NORTH WEST ENGLAND (6) =================
  {
    slug: "manchester",
    city: "Manchester",
    region: "North West England",
    travelNote:
      "Direct Peak District / M6 North West dispatch from our Derby base.",
    customIntro:
      "Punjab Bhangra Crew regularly performs across Greater Manchester for luxury Asian weddings in Cheshire and Trafford, MediaCity and Spinningfields corporate Diwali & DEI Bhangra workshops, and university cultural galas.",
    suburbs: [
      "Deansgate & Spinningfields",
      "Didsbury",
      "Chorlton",
      "Trafford",
      "Salford Quays",
      "Cheetham Hill",
      "Altrincham",
      "Wilmslow (Cheshire)",
      "Oldham",
    ],
    popularVenues: [
      "The Midland Hotel Manchester",
      "Vermilion Cinnabar Manchester",
      "Kimpton Clocktower Hotel",
      "Emirates Old Trafford Suites",
      "Tatton Park (Knutsford, Cheshire)",
      "Sheridan Suite Manchester",
    ],
    extraKeywords: [
      "dhol players manchester",
      "bhangra dancers manchester",
      "bhangra classes manchester",
    ],
    customSeoTitle:
      "Dhol Players & Bhangra Dancers Manchester (From £250) | 5.0★ Crew",
    nearbySlugs: [
      "stockport",
      "bolton",
      "liverpool",
      "preston",
      "stoke-on-trent",
    ],
  },
  {
    slug: "stockport",
    city: "Stockport",
    region: "Greater Manchester & Cheshire",
    travelNote:
      "Just over an hour from Derby via the A6 / Peak District corridor.",
    customIntro:
      "Connected straight across Derbyshire into Stockport and East Cheshire, we provide wedding Dhol players, Band Baja processions, Bhangra dancers, and workplace workshops across Stockport, Cheadle, and Bramhall.",
    suburbs: [
      "Bramhall",
      "Cheadle & Cheadle Hulme",
      "Heaton Moor",
      "Hazel Grove",
      "Marple",
      "Alderley Edge",
      "Macclesfield",
    ],
    popularVenues: [
      "Adlington Hall (Macclesfield)",
      "Mottram Hall (Cheshire)",
      "Stockport Town Hall Ballroom",
      "Bredbury Hall",
      "Shrigley Hall Hotel",
    ],
    nearbySlugs: ["manchester", "bolton", "stoke-on-trent", "derby", "sheffield"],
  },
  {
    slug: "bolton",
    city: "Bolton",
    region: "Greater Manchester",
    travelNote:
      "Full Greater Manchester & Lancashire M6 / M61 coverage.",
    customIntro:
      "Supporting Bolton and Lancashire's vibrant Asian wedding and community venues with synchronised Punjabi Dhol players, Band Baja Baraats, Bhangra stage shows, and school cultural days.",
    suburbs: [
      "Heaton",
      "Lostock",
      "Halliwell",
      "Farnworth",
      "Horwich",
      "Bury (nearby)",
      "Wigan (nearby)",
    ],
    popularVenues: [
      "Toughsheet Community Stadium Premier Suite",
      "Last Drop Village Hotel & Spa",
      "Bolton Excellency Centre",
      "Mercure Bolton Georgian House",
    ],
    nearbySlugs: ["manchester", "blackburn", "preston", "stockport", "liverpool"],
  },
  {
    slug: "liverpool",
    city: "Liverpool",
    region: "Merseyside",
    travelNote:
      "Direct M6 / M62 Merseyside coverage.",
    customIntro:
      "Delivering energetic Bhangra dance showcases, Punjabi Dhol players, acoustic Band Baja, and corporate conference energisers across Liverpool's waterfront venues, hotels, and universities.",
    suburbs: [
      "Albert Dock & Waterfront",
      "Allerton",
      "Woolton",
      "Aigburth",
      "Childwall",
      "Crosby",
      "Wirral",
    ],
    popularVenues: [
      "Titanic Hotel Liverpool (Rum Warehouse)",
      "St George's Hall Liverpool",
      "ACC Liverpool Conference Centre",
      "Sefton Park Palm House",
      "Thornton Manor (Wirral)",
    ],
    nearbySlugs: ["manchester", "bolton", "preston", "stoke-on-trent"],
  },
  {
    slug: "preston",
    city: "Preston",
    region: "Lancashire",
    travelNote:
      "Direct M6 North West Lancashire coverage.",
    customIntro:
      "Bringing authentic Punjabi Dhol drummers, Bhangra dance troupes, ceremonial Band Baja, and interactive cultural workshops to Preston, Ribble Valley country estates, and Lancashire weddings.",
    suburbs: [
      "Fulwood",
      "Penwortham",
      "Broughton",
      "Ashton-on-Ribble",
      "Bamber Bridge",
      "Leyland",
      "Chorley",
    ],
    popularVenues: [
      "Samlesbury Hall",
      "Bartle Hall Country Hotel",
      "Eaves Hall (Ribble Valley)",
      "Mitton Hall",
      "Preston Marriott Hotel",
    ],
    nearbySlugs: ["blackburn", "bolton", "manchester", "liverpool"],
  },
  {
    slug: "blackburn",
    city: "Blackburn",
    region: "Lancashire",
    travelNote:
      "Full East Lancashire wedding & school workshop coverage.",
    customIntro:
      "Serving Blackburn, Burnley, Accrington, and Ribble Valley venues with powerful Dhol wedding entrances, Walima & Baraat fanfare, Bhangra dance performances, and educational cultural workshops.",
    suburbs: [
      "Beardwood",
      "Mellor",
      "Whalley",
      "Clitheroe",
      "Darwen",
      "Accrington",
      "Burnley",
    ],
    popularVenues: [
      "Stanley House Hotel & Spa (Mellor)",
      "Mytton Fold Hotel",
      "Crow Wood Hotel & Spa Resort (Burnley)",
      "King George's Hall Blackburn",
    ],
    nearbySlugs: ["preston", "bolton", "bradford", "huddersfield", "manchester"],
  },

  // ================= YORKSHIRE & NORTH EAST (6) =================
  {
    slug: "leeds",
    city: "Leeds",
    region: "West Yorkshire",
    travelNote:
      "Just over an hour straight up the M1 from our Derby headquarters.",
    customIntro:
      "Connected directly up the M1 from Derby, Leeds is a flagship Yorkshire hub for Punjab Bhangra Crew — hosting Sikh and Hindu wedding Baraats, Harewood and Roundhay receptions, and corporate Diwali & DEI Bhangra workshops.",
    suburbs: [
      "Roundhay",
      "Moortown",
      "Alwoodley",
      "Chapel Allerton",
      "Headingley",
      "Horsforth",
      "Pudsey",
      "Wakefield (nearby)",
    ],
    popularVenues: [
      "Harewood House",
      "The Queens Hotel Leeds",
      "Oulton Hall Hotel, Spa & Golf Resort",
      "Royal Armouries New Dock Hall",
      "Rudding Park (Harrogate nearby)",
    ],
    extraKeywords: [
      "bhangra dancers leeds",
      "dhol players leeds",
      "bhangra classes leeds",
    ],
    customSeoTitle:
      "Bhangra Dancers Leeds & Dhol Players (From £250) | 5.0★ Crew",
    customSeoDescription:
      "Book 5.0★ Bhangra dancers Leeds, Punjabi Dhol players, Band Baja & Sikh/Punjabi wedding DJ fusion from £250 across Leeds & West Yorkshire. Call +44-7411496767.",
    nearbySlugs: ["bradford", "huddersfield", "york", "sheffield", "newcastle"],
  },
  {
    slug: "bradford",
    city: "Bradford",
    region: "West Yorkshire",
    travelNote:
      "Direct M1 / M62 West Yorkshire dispatch from Derby.",
    customIntro:
      "Honouring Bradford's rich South Asian wedding heritage with thunderous Dhol ensembles, traditional Band Baja processions, costumed Bhangra stage troupes, and live Punjabi/Sufi vocalists.",
    suburbs: [
      "Great Horton",
      "Lidget Green",
      "Manningham",
      "Shipley",
      "Bingley",
      "Saltaire",
      "Ilkley",
      "Keighley",
    ],
    popularVenues: [
      "The Midland Hotel Bradford",
      "Cedar Court Hotel Bradford",
      "Aagrah Midpoint Suite (Thornbury)",
      "Rio Grande Banqueting Suite",
      "Hollins Hall Hotel & Country Club",
    ],
    extraKeywords: [
      "bhangra dancers bradford",
      "dhol players bradford",
      "asian wedding entertainment bradford",
    ],
    customSeoTitle:
      "Bhangra Dancers Bradford & Dhol Players (From £250) | 5.0★ Crew",
    customSeoDescription:
      "Hire 5.0★ Bhangra dancers Bradford, Dhol players & Band Baja for West Yorkshire weddings & events from £250. Instant quotes — call +44-7411496767.",
    nearbySlugs: ["leeds", "huddersfield", "blackburn", "sheffield", "york"],
  },
  {
    slug: "sheffield",
    city: "Sheffield",
    region: "South Yorkshire",
    travelNote:
      "45 minutes straight up the M1 / A61 from our Derby (DE24) base.",
    customIntro:
      "Less than 45 minutes north of our Derby headquarters, we serve Sheffield, Rotherham, Doncaster, and South Yorkshire venues with responsive Dhol players, Bhangra dancers, Band Baja, and corporate/university workshops.",
    suburbs: [
      "Ecclesall",
      "Dore",
      "Fulwood",
      "Broomhill",
      "Crookes",
      "Meadowhall",
      "Rotherham",
      "Doncaster",
    ],
    popularVenues: [
      "Cutlers' Hall Sheffield",
      "Whirlowbrook Hall",
      "Kenwood Hall Hotel & Spa",
      "Wentworth Woodhouse (Rotherham)",
      "Magna Science Adventure Centre Suites",
    ],
    nearbySlugs: ["chesterfield", "mansfield", "derby", "huddersfield", "leeds"],
  },
  {
    slug: "huddersfield",
    city: "Huddersfield",
    region: "West Yorkshire",
    travelNote:
      "Direct M1 / M62 Kirklees & Calderdale coverage from Derby.",
    customIntro:
      "Bringing authentic Punjabi Dhol drummers, Band Baja Baraats, Jaggo & Boliyan nights, and Bhangra dance troupes to Huddersfield, Halifax, Dewsbury, and West Yorkshire country venues.",
    suburbs: [
      "Birkby",
      "Edgerton",
      "Lindley",
      "Fixby",
      "Holmfirth",
      "Mirfield",
      "Halifax",
      "Dewsbury",
    ],
    popularVenues: [
      "Manor House Lindley",
      "Woodsome Hall",
      "Cedar Court Hotel Huddersfield",
      "Bertie's Banqueting Rooms (Elland)",
      "Waterton Park Hotel (Wakefield)",
    ],
    nearbySlugs: ["bradford", "leeds", "sheffield", "manchester", "blackburn"],
  },
  {
    slug: "york",
    city: "York",
    region: "North Yorkshire",
    travelNote:
      "Direct M1 / A1(M) / A64 North Yorkshire coverage.",
    customIntro:
      "Pairing York and North Yorkshire's historic stately homes and luxury hotels with acoustic Band Baja processions, synchronised Punjabi Dhol players, Bhangra showcases, and corporate retreat workshops.",
    suburbs: [
      "Clifton",
      "Fulford",
      "Heslington",
      "Acomb",
      "Harrogate",
      "Knaresborough",
      "Selby",
    ],
    popularVenues: [
      "The Grand, York",
      "Castle Howard (North Yorkshire)",
      "Aldwark Manor Estate",
      "Middlethorpe Hall & Spa",
      "Majestic Hotel Harrogate",
    ],
    nearbySlugs: ["leeds", "bradford", "newcastle", "sheffield"],
  },
  {
    slug: "newcastle",
    city: "Newcastle upon Tyne",
    region: "North East England",
    travelNote:
      "Scheduled North East England touring via the M1 / A1(M).",
    customIntro:
      "Touring across Newcastle upon Tyne, Gateshead, Sunderland, and Durham for Asian weddings, Northumberland castle receptions, university cultural nights, and corporate Bhangra team-building workshops.",
    suburbs: [
      "Jesmond",
      "Gosforth",
      "Quayside",
      "Fenham",
      "Heaton",
      "Gateshead",
      "Durham",
      "Sunderland",
    ],
    popularVenues: [
      "Crowne Plaza Newcastle - Stephenson Quarter",
      "Hilton Newcastle Gateshead",
      "Matfen Hall (Northumberland)",
      "Beamish Hall (County Durham)",
      "Biscuit Factory & Civic Centre Suites",
    ],
    nearbySlugs: ["york", "leeds", "edinburgh", "glasgow"],
  },

  // ================= SOUTH WEST, WALES & SCOTLAND (4) =================
  {
    slug: "bristol",
    city: "Bristol",
    region: "South West England",
    travelNote:
      "Direct M42 / M5 South West dispatch from the Midlands.",
    customIntro:
      "Connected straight down the M5 from the Midlands, Punjab Bhangra Crew serves Bristol, Bath, and Gloucestershire with wedding Dhol players, Band Baja processions, Bhangra troupes, and corporate DEI & Diwali workshops.",
    suburbs: [
      "Clifton",
      "Harbourside",
      "Redland",
      "Filton & Aztec West",
      "Easton",
      "Cotham",
      "Bath (nearby)",
      "Cheltenham & Gloucester",
    ],
    popularVenues: [
      "Ashton Court Mansion",
      "Leigh Court Bristol",
      "Bristol Marriott Royal Hotel",
      "Tortworth Court (South Gloucestershire)",
      "Assembly Rooms & Apex City of Bath",
    ],
    nearbySlugs: ["cardiff", "worcester", "oxford", "reading", "birmingham"],
  },
  {
    slug: "cardiff",
    city: "Cardiff",
    region: "South Wales",
    travelNote:
      "Direct M5 / M50 / M4 South Wales coverage.",
    customIntro:
      "Bringing authentic Punjabi Bhangra dancers, synchronised Dhol players, ceremonial Band Baja, and corporate team-building workshops to Cardiff, Newport, Swansea, and South Wales castle and hotel venues.",
    suburbs: [
      "Cardiff Bay",
      "Pontcanna",
      "Roath",
      "Cathays",
      "Llandaff",
      "Penarth",
      "Vale of Glamorgan",
      "Newport",
    ],
    popularVenues: [
      "Celtic Manor Resort (Newport)",
      "Hensol Castle (Vale of Glamorgan)",
      "Cardiff Castle & City Hall",
      "The Parkgate Hotel Cardiff",
      "voco St. David's Cardiff",
    ],
    nearbySlugs: ["bristol", "worcester", "birmingham"],
  },
  {
    slug: "glasgow",
    city: "Glasgow",
    region: "Scotland",
    travelNote:
      "Scheduled Scottish weekend wedding & corporate touring bookings.",
    customIntro:
      "Touring into Glasgow and West Scotland for vibrant Punjabi and Sikh weddings, Gurdwara Baraat arrivals, grand hotel receptions, and corporate/university cultural showcases.",
    suburbs: [
      "West End",
      "Pollokshields",
      "Bearsden",
      "Newton Mearns",
      "Merchant City",
      "Finnieston",
      "Paisley",
      "Loch Lomond (nearby)",
    ],
    popularVenues: [
      "Hilton Glasgow",
      "Kelvingrove Art Gallery & Museum",
      "DoubleTree by Hilton Glasgow Central",
      "Mar Hall Golf & Spa Resort",
      "Cameron House on Loch Lomond",
    ],
    extraKeywords: [
      "bhangra dancers glasgow",
      "dhol players glasgow",
      "punjabi wedding entertainment glasgow",
    ],
    customSeoTitle:
      "Bhangra Dancers & Dhol Players Glasgow (From £250) | 5.0★ Crew",
    customSeoDescription:
      "Hire 5.0★ Bhangra dancers Glasgow & Punjabi Dhol players for Scottish Asian weddings, Baraats & receptions from £250. Call +44-7411496767.",
    nearbySlugs: ["edinburgh", "newcastle", "preston", "manchester"],
  },
  {
    slug: "edinburgh",
    city: "Edinburgh",
    region: "Scotland",
    travelNote:
      "Scheduled Scottish luxury wedding, conference & festival bookings.",
    customIntro:
      "Pairing Edinburgh's historic halls, castles, and international conference venues with disciplined Punjabi Bhangra dance formations, live acoustic Dhol percussion, Band Baja, and interactive cultural workshops.",
    suburbs: [
      "Old Town & New Town",
      "Morningside",
      "Stockbridge",
      "Corstorphine",
      "Leith",
      "Murrayfield",
      "East Lothian",
    ],
    popularVenues: [
      "The Balmoral Edinburgh",
      "Prestonfield House",
      "Dundas Castle (South Queensferry)",
      "Carlowrie Castle",
      "EICC (Edinburgh International Conference Centre)",
    ],
    nearbySlugs: ["glasgow", "newcastle", "york"],
  },
];

export const UK_LOCATIONS: LocationItem[] = RAW_CITIES.map(buildLocation);
