export const cabsFleetData = [
  {
    id: "basic_sedan",
    category: "Basic & Compact Sedan",
    models: "Maruti Suzuki Swift Dzire / Toyota Etios / Hyundai Aura",
    tagline: "The #1 Choice for Couples, Honeymooners & Solo Travelers",
    badge: "Budget Friendly",
    maxPassengers: 3,
    maxComfortPax: 2,
    luggageCapacity: "2 Medium Suitcases (24-inch) + 2 Small Backpacks",
    dailyRateAvg: "₹2,400 – ₹2,900 / day",
    fuelType: "Petrol / Diesel (Commercial Yellow Plate)",
    acType: "Air Conditioned (Plain roads; off on steep hill ascents)",
    overview: "The most economical and popular choice for small groups. Exceptional fuel efficiency and agility in narrow mountain traffic. Dzire and Etios feature smooth suspension for city transfers and the Srinagar-Gulmarg-Pahalgam highway circuit.",
    strengths: [
      "Most affordable per-day cost for budget and 3-star standard packages",
      "Easy maneuvering through Srinagar downtown and crowded bazaar lanes",
      "Excellent heating inside cabin during chilly autumn and spring mornings"
    ],
    limitations: [
      "Cannot accommodate more than 3 passengers with luggage comfortably",
      "Limited boot space if CNG cylinder installed; always demand Petrol/Diesel commercial vehicle for 3 pax",
      "Low ground clearance (163–170 mm) makes it unsuitable for rough offbeat routes like Gurez or Sinthan Top"
    ],
    idealFor: "Honeymoon couples, 2 friends, solo corporate travelers",
    routeSuitability: {
      srinagarCity: "Excellent (100%)",
      srinagarToGulmarg: "Smooth Highway up to Tangmarg (Good)",
      srinagarToPahalgam: "Excellent Highway (100%)",
      srinagarToSonamarg: "Good up to Sonamarg main market",
      gurezValley: "Not Recommended (Rough terrain)",
      sinthanTop: "Moderate (Driver skill required)"
    },
    salesPitchHook: "Private dedicated sedan exclusively for you! Complete privacy for couples without paying SUV rates."
  },
  {
    id: "ertiga_muv",
    category: "Mid-Range MUV (Ertiga / Carens)",
    models: "Maruti Suzuki Ertiga / Kia Carens / Renault Triber",
    tagline: "The Ultimate Value-for-Money Choice for Families with Kids",
    badge: "Family Bestseller",
    maxPassengers: 5,
    maxComfortPax: 4,
    luggageCapacity: "3 Medium Bags in boot (with 3rd row folded) OR 4–5 Bags on Top Roof Carrier",
    dailyRateAvg: "₹3,400 – ₹4,000 / day",
    fuelType: "Petrol / Smart Hybrid",
    acType: "Dual AC / Roof Blower vents for rear passengers",
    overview: "The Maruti Ertiga has revolutionized Indian family travel. Offering 3 rows of seating, it bridges the gap between small sedans and costly Innovas. With the 3rd row folded, it accommodates plenty of luggage, or comfortably seats 4 adults plus 2 small children.",
    strengths: [
      "Best price-to-space ratio in the entire Kashmir travel market",
      "Rear AC vents ensure passenger comfort in summer",
      "Higher seating position and large windows for panoramic mountain sightseeing",
      "Smooth modern suspension and quiet petrol engine"
    ],
    limitations: [
      "With all 7 seats occupied, boot space is virtually ZERO; a mandatory Roof Luggage Carrier is required",
      "Lightweight body compared to heavy Innova; experiences slight body roll on winding mountain curves"
    ],
    idealFor: "Families of 4 adults, couples with 1-2 children, 4 friends on a shared budget",
    routeSuitability: {
      srinagarCity: "Excellent",
      srinagarToGulmarg: "Excellent up to Tangmarg",
      srinagarToPahalgam: "Excellent",
      srinagarToSonamarg: "Very Good",
      gurezValley: "Moderate (Dry summer only)",
      sinthanTop: "Good"
    },
    salesPitchHook: "Enjoy spacious MUV comfort at almost sedan pricing! Perfect for family sightseeing with roof-carrier luggage support."
  },
  {
    id: "sumo_bolero",
    category: "Rugged Mountain Workhorse (Sumo / Bolero)",
    models: "Tata Sumo Gold / Mahindra Bolero / Force Trax Cruiser",
    tagline: "King of Tough Terrains, High Altitude & Local Union Routes",
    badge: "Rugged & Union Favorite",
    maxPassengers: 8,
    maxComfortPax: 6,
    luggageCapacity: "Large Heavy Luggage Carrier with waterproof tarpaulin",
    dailyRateAvg: "₹3,000 – ₹3,600 / day (Valley) | ₹2,200–₹5,000 (Union Stand Specific)",
    fuelType: "Heavy Diesel (High low-end torque)",
    acType: "Non-AC / Basic Blower (Primarily used in mountain cold air)",
    overview: "The legendary backbone of Kashmir's mountain transportation. While lacking luxury interiors, the Tata Sumo and Mahindra Bolero dominate the high-altitude passes, icy roads, and rocky trails. They are the official fleet of the Pahalgam, Sonamarg, and Tangmarg taxi unions due to raw metal durability and high ground clearance (180–190 mm).",
    strengths: [
      "Unmatched pulling power and high ground clearance on rocky mountain paths",
      "The primary vehicle approved and deployed by Pahalgam and Sonamarg Taxi Unions",
      "Seats up to 7–8 budget passengers with side-facing rear jump seats",
      "Easily fitted with iron snow chains in winter"
    ],
    limitations: [
      "No luxury amenities; utilitarian interior with leaf-spring stiff suspension (bumpy on potholes)",
      "Rear jump seats face inward, which can cause motion sickness for children and elderly travelers",
      "Usually Non-AC or basic cooling"
    ],
    idealFor: "Pahalgam ABC local tour (Aru, Betaab, Chandanwari), Sonamarg Zero Point pass, winter Tangmarg snow chain climb, Gurez Valley budget groups, backpackers",
    routeSuitability: {
      srinagarCity: "Good (Slightly noisy diesel)",
      srinagarToGulmarg: "Excellent",
      srinagarToPahalgam: "Good",
      srinagarToSonamarg: "Excellent",
      gurezValley: "Top Choice (King of Razdan Pass)",
      sinthanTop: "Top Choice"
    },
    salesPitchHook: "The ultimate mountain tank! Built for Kashmir's rugged passes and high-altitude snow points."
  },
  {
    id: "innova_standard",
    category: "Standard Premium SUV (Toyota Innova)",
    models: "Toyota Innova (Classic 2.5 D4D)",
    tagline: "The Undisputed Legend of Indian Tourism Highway Comfort",
    badge: "Reliable Standard",
    maxPassengers: 6,
    maxComfortPax: 5,
    luggageCapacity: "4 Medium Bags in boot OR 6 Bags on Roof Carrier",
    dailyRateAvg: "₹3,800 – ₹4,400 / day",
    fuelType: "Diesel D4D",
    acType: "Dual Zone Powerful Air Conditioning",
    overview: "For over two decades, the Toyota Innova has been the benchmark of tourist comfort in India. Exceptional ride quality, captain seat options, bulletproof reliability, and superb climbing power across Pir Panjal mountain roads.",
    strengths: [
      "Supreme suspension comfort; glides smoothly over broken tarmac and potholes",
      "Legendary Toyota reliability with virtually zero on-road breakdown risk",
      "Independent roof AC vents for 2nd and 3rd row passengers",
      "Substantial legroom and comfortable captain seats"
    ],
    limitations: [
      "Older interior styling compared to modern Crysta",
      "Higher fuel consumption than Dzire/Ertiga, making it slightly costlier"
    ],
    idealFor: "Families with senior citizens, honeymooners wanting SUV comfort, NRI travelers, corporate executives",
    routeSuitability: {
      srinagarCity: "Excellent",
      srinagarToGulmarg: "Excellent",
      srinagarToPahalgam: "Excellent",
      srinagarToSonamarg: "Excellent",
      gurezValley: "Good (Experienced driver)",
      sinthanTop: "Very Good"
    },
    salesPitchHook: "Zero motion sickness and maximum leg comfort for your parents and family across Kashmir's highways."
  },
  {
    id: "innova_crysta",
    category: "Luxury Flagship SUV (Innova Crysta)",
    models: "Toyota Innova Crysta (2.4 GX / VX / ZX)",
    tagline: "The Gold Standard in Luxury Tourist Travel",
    badge: "Luxury VIP Choice",
    maxPassengers: 6,
    maxComfortPax: 5,
    luggageCapacity: "4 Large Suitcases + Dedicated Top Carrier for excess bags",
    dailyRateAvg: "₹4,600 – ₹5,500 / day",
    fuelType: "Turbocharged Diesel / Eco & Power Modes",
    acType: "Digital Automatic Climate Control with Rear Ambient Cooling",
    overview: "The undisputed king of premium tourism in Kashmir. Features plush leatherette upholstery, whisper-quiet cabin soundproofing, ambient lighting, rear armrests, and dynamic suspension that absorbs rough mountain terrain effortlessly.",
    strengths: [
      "First-class cabin comfort with reclining middle-row captain seats",
      "Superior safety with multiple airbags, ABS with EBD, and vehicle stability control",
      "Whisper-quiet acoustic insulation — feels like traveling in a private luxury lounge",
      "Powerful turbo diesel engine effortlessly climbs steep mountain ghats with full AC on"
    ],
    limitations: [
      "Premium daily rental cost (approx. ₹1,200–₹1,800 higher per day than sedan)",
      "Booked out weeks in advance during peak summer and snow seasons"
    ],
    idealFor: "Luxury holiday packages, NRI clients, VIP delegations, high-profile honeymooners, families prioritizing pure comfort",
    routeSuitability: {
      srinagarCity: "Superior (100%)",
      srinagarToGulmarg: "Superior (100%)",
      srinagarToPahalgam: "Superior (100%)",
      srinagarToSonamarg: "Superior (100%)",
      gurezValley: "Very Good",
      sinthanTop: "Superior"
    },
    salesPitchHook: "Experience Kashmir in 5-star executive comfort! Reclining captain seats, silent cabin, and unmatched ride smoothness."
  },
  {
    id: "luxury_suv_vip",
    category: "Ultra-Luxury VIP (Fortuner / Premium)",
    models: "Toyota Fortuner 4x4 / Luxury European Sedans (Audi/BMW upon request)",
    tagline: "Unrivaled Prestige, 4x4 Dominance & VIP Diplomatic Status",
    badge: "Ultra Luxury",
    maxPassengers: 5,
    maxComfortPax: 4,
    luggageCapacity: "4 Large Bags",
    dailyRateAvg: "₹10,000 – ₹16,000 / day",
    fuelType: "Heavy 2.8L Turbo Diesel",
    acType: "Tri-Zone Automatic Climate Control",
    overview: "Reserved for high-net-worth individuals, celebrity guests, political dignitaries, and ultra-luxury bespoke travelers. High ground clearance, aggressive 4x4 capability, and commanding road presence.",
    strengths: [
      "Commanding high seating posture and bulletproof road presence",
      "Full 4WD capability handles unpaved mountain trails and deep snow without hesitation",
      "Status symbol for VIP clients"
    ],
    limitations: [
      "High operational expense and premium security clearances in certain border zones",
      "Slightly stiffer ladder-frame ride compared to plush Crysta"
    ],
    idealFor: "Celebrities, industrialists, luxury destination weddings, VIP diplomats",
    routeSuitability: {
      srinagarCity: "Superior",
      srinagarToGulmarg: "Superior (Direct snow drive)",
      srinagarToPahalgam: "Superior",
      srinagarToSonamarg: "Superior",
      gurezValley: "Flawless",
      sinthanTop: "Flawless"
    },
    salesPitchHook: "The ultimate power and luxury statement for discerning travelers who accept nothing but the finest."
  },
  {
    id: "tempo_traveller_12",
    category: "Executive Mini-Bus (Tempo Traveller 12-Seater)",
    models: "Force Tempo Traveller (12+1 Configuration / 1x1 or 2x1 Pushback Seats)",
    tagline: "The Premier Choice for Joint Families & Corporate Small Groups",
    badge: "Group Favorite",
    maxPassengers: 12,
    maxComfortPax: 10,
    luggageCapacity: "Huge Rear Dedicated Luggage Compartment + Heavy Top Carrier",
    dailyRateAvg: "₹6,000 – ₹7,200 / day",
    fuelType: "Mercedes-derived FM 2.6 CR ED Diesel",
    acType: "Dual High-Capacity Roof AC with individual passenger air louvers",
    overview: "The most popular vehicle for joint families, small corporate retreats, and groups of 8 to 11 passengers. Features high roof (stand-up height), individual push-back reclining seats, armrests, music sound system, and large scenic panoramic windows.",
    strengths: [
      "Allows the entire family or group to travel and bond together in a single cabin",
      "Much cheaper per person than hiring two separate Innovas or three sedans",
      "Stand-up ceiling height (clients can walk down the aisle comfortably)",
      "High panoramic windows offering glorious views of snow peaks and valley meadows"
    ],
    limitations: [
      "Slower average highway speed than sedans/SUVs; requires extra 30–45 mins on winding mountain routes",
      "Cannot navigate extremely narrow downtown Srinagar alleyways"
    ],
    idealFor: "Groups of 7 to 11 adults, corporate incentive trips, extended family vacations",
    routeSuitability: {
      srinagarCity: "Very Good (Main avenues)",
      srinagarToGulmarg: "Good up to Tangmarg",
      srinagarToPahalgam: "Excellent Highway",
      srinagarToSonamarg: "Good",
      gurezValley: "Limited (Requires specialized short-chassis 4x4 or Sumo)",
      sinthanTop: "Moderate"
    },
    salesPitchHook: "Keep the whole family together! Sing songs, play games, and enjoy panoramic Himalayan views in one private luxury van."
  },
  {
    id: "tempo_traveller_17_26",
    category: "Large Group Coach (Tempo 17 / 20 / 26 Seater)",
    models: "Force Tempo Traveller 17-Seater / 26-Seater Mini-Coach",
    tagline: "Cost-Effective Group Inclusive Tours (GIT) & Student Delegations",
    badge: "Large Group",
    maxPassengers: 17,
    maxComfortPax: 14,
    luggageCapacity: "Extensive Heavy-Duty Overhead Carrier with heavy straps",
    dailyRateAvg: "₹7,500 – ₹9,500 / day",
    fuelType: "Diesel Common Rail",
    acType: "Heavy-Duty Roof Blower System",
    overview: "Built for fixed-departure tour groups, college reunions, wedding guest transfers, and corporate MICE delegations. Maximizes passenger count while minimizing per-person logistics expenses.",
    strengths: [
      "Drastically drops per-person transportation cost to just ₹500–₹700 per day",
      "Uniform transport logistics for large groups",
      "Professional commercial hill drivers accustomed to group handling"
    ],
    limitations: [
      "Subject to strict local union restrictions in Pahalgam/Sonamarg; groups must split into 2-3 local cabs for internal tours",
      "Wide turning radius on hairpin bends"
    ],
    idealFor: "Large group tours (12 to 16 pax), student groups, wedding parties",
    routeSuitability: {
      srinagarCity: "Good",
      srinagarToGulmarg: "Good (Tangmarg drop)",
      srinagarToPahalgam: "Excellent",
      srinagarToSonamarg: "Good",
      gurezValley: "Not Recommended",
      sinthanTop: "Not Recommended"
    },
    salesPitchHook: "Unbeatable per-pax pricing for large groups without compromising on private chartered transport."
  },
  {
    id: "force_urbania",
    category: "Ultra-Luxury Executive Van (Force Urbania)",
    models: "Force Urbania (10-Seater Luxury Monocoque)",
    tagline: "European Van Luxury, Whisper-Quiet Monocoque Body & VIP Interiors",
    badge: "Executive VIP Van",
    maxPassengers: 10,
    maxComfortPax: 8,
    luggageCapacity: "Spacious integrated boot + overhead airplane-style luggage racks",
    dailyRateAvg: "₹9,500 – ₹13,000 / day",
    fuelType: "Mercedes-derived BS6 CRDI Diesel",
    acType: "Individual Airplane-style Multi-Vent AC + Ambient Lighting",
    overview: "The latest sensation in luxury group transport. Unlike conventional truck-chassis Tempo Travellers, Urbania is built on a rigid European monocoque car platform. It offers independent front suspension, dual airbags, reclining leatherette captain chairs, USB charging at every seat, and car-like handling.",
    strengths: [
      "Supreme ride smoothness — no bouncy truck sensation",
      "Individual aircraft-style reading lights, USB charging sockets, and personal AC vents for every seat",
      "Sleek futuristic design, ambient LED mood lighting, and whisper-quiet cabin",
      "Electronic stability program (ESP) and rollover mitigation for maximum mountain safety"
    ],
    limitations: [
      "Premium pricing tier; limited fleet availability in Srinagar",
      "Must be booked well in advance"
    ],
    idealFor: "High-end corporate CXO retreats, luxury multi-family vacations, foreign delegations, VIP wedding families",
    routeSuitability: {
      srinagarCity: "Superior",
      srinagarToGulmarg: "Superior",
      srinagarToPahalgam: "Superior",
      srinagarToSonamarg: "Superior",
      gurezValley: "Moderate",
      sinthanTop: "Good"
    },
    salesPitchHook: "The ultimate European luxury van in Kashmir! Aircraft-style personal comfort with car-like suspension smoothness."
  }
];

export const unionRegulationsData = [
  {
    location: "Pahalgam Taxi Stand Union",
    badge: "Strictly Enforced",
    ruleSummary: "Outside commercial vehicles (from Srinagar or Jammu) CANNOT do internal sightseeing to Aru Valley, Betaab Valley, and Chandanwari (ABC Tour).",
    explanation: "The Pahalgam Taxi Drivers Union holds exclusive legal rights for local sightseeing. Outside cabs may only drop guests at their booked Pahalgam hotel and pick them up for departure.",
    internalFleet: "Maruti Eeco, Maruti Van, Tata Sumo, Mahindra Scorpio, Tavera.",
    standardRate: "₹2,200 to ₹2,800 per vehicle (covers ABC circuit ~4 to 5 hours total).",
    miniSwitzerlandRule: "Baisaran (Mini Switzerland) has NO motorable road. Reachable only on horseback / pony (approx. ₹1,200–₹2,000 per pony) or on foot (5 km uphill trek).",
    salesAdvisorAdvice: "Always inform the client in advance or include the ₹2,400 union cab in your quotation upfront. When you explain this beforehand, clients appreciate your honesty and expertise!"
  },
  {
    location: "Sonamarg Taxi Stand Union",
    badge: "Strictly Enforced",
    ruleSummary: "Outside tour cabs drop guests at Sonamarg main market. Traveling up to Zero Point / Zoji La Pass requires hiring a local Sonamarg Union cab.",
    explanation: "Zero Point is located 25 km beyond Sonamarg on the high-altitude Ladakh highway. Local union drivers are specially trained for icy Zoji La pass driving.",
    internalFleet: "Tata Sumo 4x4, Mahindra Scorpio, Tavera.",
    standardRate: "₹3,500 to ₹5,500 per vehicle (rates fluctuate depending on snow level, road clearance, and tourist rush).",
    miniSwitzerlandRule: "Thajiwas Glacier is reached by 3 km scenic trek or hiring local union ponies (₹1,000–₹1,800/pony). No commercial cabs go to glacier base.",
    salesAdvisorAdvice: "Zero Point is the #1 spot for summer snow. Recommend clients to negotiate politely with the local union stand or pre-book through your ground operations desk."
  },
  {
    location: "Gulmarg Winter Snow Chain Rule (Tangmarg Checkpost)",
    badge: "Seasonal (Dec to Feb/March)",
    ruleSummary: "During winter snowfall, normal 2WD vehicles without tire iron chains are stopped by Police at the Tangmarg checkpost (12 km below Gulmarg).",
    explanation: "The steep winding road from Tangmarg to Gulmarg freezes with black ice and deep snow, causing 2WD vehicles to skid dangerously into ravines.",
    internalFleet: "4x4 Gypsy, 4x4 Tata Sumo fitted with heavy-duty iron snow chains.",
    standardRate: "₹1,500 to ₹2,500 for Tangmarg-Gulmarg-Tangmarg round-trip transfer.",
    miniSwitzerlandRule: "Inside Gulmarg, vehicles are not allowed on pedestrian meadow trails. Sightseeing to Gondola, Golf Course, and Church is on foot, sledges, or ponies.",
    salesAdvisorAdvice: "Brief clients traveling between December and February: 'Sir, your safety is paramount. If roads are icy, police will transfer you to a local chain 4x4 at Tangmarg for safe mountain ascent.'"
  }
];

export const cabOperationalRules = [
  {
    title: "Mountain AC Policy (Standard Industry Norm)",
    icon: "Fan",
    rule: "Air conditioning is turned OFF during steep hill climbs (e.g. Tangmarg to Gulmarg ascent, Patnitop hill climbs, or steep ghat roads).",
    reason: "Running an AC compressor on steep mountain inclines drains engine horsepower and causes severe engine overheating. In Kashmir, the mountain ambient air is already refreshing and cold!"
  },
  {
    title: "Daily Duty Hours & Driver Allowance (DA)",
    icon: "Clock",
    rule: "Standard tourist cab timings are 08:30 AM to 07:00 PM for scheduled sightseeing.",
    reason: "Mountain driving after dark in fog or freezing temperatures is unsafe. Night transfers (after 08:00 PM) incur additional driver DA (₹400–₹600)."
  },
  {
    title: "Luggage Carrier & Waterproof Tarpaulin",
    icon: "Luggage",
    rule: "For groups of 4+ in Ertiga or 6+ in Innova/Tempo, luggage is placed on the top roof carrier.",
    reason: "Every verified commercial tourist vehicle in Kashmir is equipped with a heavy-duty top luggage carrier and a waterproof tarpaulin cover to protect bags against mountain rain or snow."
  },
  {
    title: "Point-to-Point vs. Dedicated Private Cab",
    icon: "CarCheck",
    rule: "Always pitch 'Dedicated Private Chauffeur' rather than fragmented point-to-point transfers.",
    reason: "A dedicated cab stays exclusively with the guest from airport arrival to departure. The driver acts as a local guardian, recommends authentic restaurants, and waits while guests sightsee."
  }
];
