export const travelHubs = [
  { id: "srinagar_city", name: "Srinagar City (Dal Lake / Lal Chowk)", altitudeMeters: 1585, altitudeFeet: 5200, category: "base" },
  { id: "srinagar_airport", name: "Srinagar Airport (SXR / Budgam)", altitudeMeters: 1655, altitudeFeet: 5430, category: "transit" },
  { id: "gulmarg", name: "Gulmarg Resort Base", altitudeMeters: 2650, altitudeFeet: 8690, category: "classic" },
  { id: "tangmarg", name: "Tangmarg (Chain Cab Base)", altitudeMeters: 2100, altitudeFeet: 6890, category: "transit" },
  { id: "pahalgam", name: "Pahalgam (Lidder Valley)", altitudeMeters: 2130, altitudeFeet: 6990, category: "classic" },
  { id: "sonamarg", name: "Sonamarg (Meadow of Gold)", altitudeMeters: 2740, altitudeFeet: 8990, category: "classic" },
  { id: "doodhpathri", name: "Doodhpathri (Valley of Milk)", altitudeMeters: 2730, altitudeFeet: 8957, category: "offbeat" },
  { id: "yusmarg", name: "Yusmarg (Meadow of Jesus)", altitudeMeters: 2396, altitudeFeet: 7860, category: "offbeat" },
  { id: "gurez", name: "Gurez Valley (Dawar)", altitudeMeters: 2400, altitudeFeet: 7874, category: "offbeat" },
  { id: "aharbal", name: "Aharbal Waterfall (Kulgam)", altitudeMeters: 2260, altitudeFeet: 7415, category: "offbeat" },
  { id: "sinthan_top", name: "Sinthan Top Pass (12,297 ft)", altitudeMeters: 3748, altitudeFeet: 12297, category: "pass" },
  { id: "peer_ki_gali", name: "Peer Ki Gali (Mughal Road)", altitudeMeters: 3485, altitudeFeet: 11433, category: "pass" },
  { id: "katra", name: "Katra (Vaishno Devi Base)", altitudeMeters: 754, altitudeFeet: 2474, category: "jammu" },
  { id: "patnitop", name: "Patnitop (Meadow Resort)", altitudeMeters: 2024, altitudeFeet: 6640, category: "jammu" },
  { id: "jammu", name: "Jammu City (Tawi Railway Stn)", altitudeMeters: 327, altitudeFeet: 1073, category: "jammu" }
];

export const routeConnections = [
  // Srinagar Airport Connections
  {
    from: "srinagar_airport",
    to: "srinagar_city",
    distanceKm: 14,
    driveTime: "35 - 45 mins",
    roadType: "4-Lane City & Airport Highway",
    altChange: "+230 ft",
    stops: ["Humhama Avenue", "Hyderpora Bypass", "Dalgate View"],
    advisorWarning: "Srinagar Airport has a 4-tier security check. Guests must arrive 3 hours prior to scheduled flight departures.",
    whatsappSnippet: `🚗 *Transfer: Srinagar Airport ➔ Srinagar City Center (Dal Lake)*\n📍 *Distance:* 14 km | ⏱️ *Travel Time:* ~35 to 45 mins\n🛣️ *Route:* Airport Rd ➔ Hyderpora ➔ Dalgate / Boulevard\n💡 *Advisor Note:* Enjoy seamless airport pickup with our dedicated private cab and chauffeur holding your name placard at the arrival exit gate!`
  },
  {
    from: "srinagar_airport",
    to: "gulmarg",
    distanceKm: 58,
    driveTime: "2.0 - 2.5 hours",
    roadType: "NH1A / Narbal ➔ Tangmarg Ghat Road",
    altChange: "+3,260 ft (Steep Ascent)",
    stops: ["Narbal Apple Orchards", "Magam Handicrafts", "Tangmarg Market"],
    advisorWarning: "Do not schedule direct Airport to Gulmarg if the flight arrives after 03:30 PM in winter, as Tangmarg snow-chain checkpoint gets crowded.",
    whatsappSnippet: `🚗 *Direct Transfer: Srinagar Airport ➔ Gulmarg Base*\n📍 *Distance:* 58 km | ⏱️ *Travel Time:* 2.0 to 2.5 hours\n🛣️ *Route:* Airport ➔ Narbal ➔ Magam ➔ Tangmarg ➔ Gulmarg\n⛰️ *Elevation:* Ascending from 5,430 ft to 8,690 ft (+3,260 ft gain)\n💡 *Advisor Note:* Stop at Tangmarg to rent warm snow overcoats and gumboots (₹250-₹350) before climbing to Gulmarg!`
  },
  {
    from: "srinagar_airport",
    to: "pahalgam",
    distanceKm: 92,
    driveTime: "2.5 - 3.0 hours",
    roadType: "NH-44 4-Lane Expressway ➔ Khanabal ➔ Mattan Road",
    altChange: "+1,560 ft",
    stops: ["Pampore Saffron Fields", "Awantipora Ruined Temples", "Sangam Cricket Bat Hub", "Mattan Apple Orchards"],
    advisorWarning: "NH-44 toll expressway is fast, but tourist photo stops at Pampore and Sangam easily add 45 minutes to the journey.",
    whatsappSnippet: `🚗 *Direct Transfer: Srinagar Airport ➔ Pahalgam (Valley of Shepherds)*\n📍 *Distance:* 92 km | ⏱️ *Travel Time:* 2.5 to 3.0 hours\n🛣️ *Route:* SXR Airport ➔ NH-44 ➔ Awantipora ➔ Sangam ➔ Pahalgam\n📸 *Iconic Photo Stops En Route:* Saffron spice farms in Pampore, 9th-century Awantipora ruins, and Sangam willow cricket bat factories!`
  },

  // Srinagar City Base Connections
  {
    from: "srinagar_city",
    to: "gulmarg",
    distanceKm: 51,
    driveTime: "1.5 - 2.0 hours",
    roadType: "Srinagar-Baramulla Highway ➔ Tangmarg Ghat",
    altChange: "+3,490 ft",
    stops: ["Magam town", "Tangmarg Pine Forests", "Viewpoint hairpin curves"],
    advisorWarning: "Start from Srinagar by 07:30 AM to beat tourist convoy traffic and reach Gulmarg Gondola station ahead of peak morning queues.",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Gulmarg (Meadow of Flowers)*\n📍 *Distance:* 51 km | ⏱️ *Travel Time:* ~1.5 to 2.0 hours\n⛰️ *Elevation Gain:* 5,200 ft to 8,690 ft\n🛣️ *En Route Highlights:* Tangmarg pine woodlands, traditional bakeries, snow boot rental hubs.\n💡 *Pro-Tip:* Depart by 07:30 AM for smooth Gondola Phase 1 & 2 boarding!`
  },
  {
    from: "srinagar_city",
    to: "pahalgam",
    distanceKm: 90,
    driveTime: "2.5 - 3.0 hours",
    roadType: "NH-44 4-Lane ➔ Apple Valley Lidder Road",
    altChange: "+1,790 ft",
    stops: ["Pampore Saffron Heritage", "Awantipora Monuments", "Sangam Bat Factories", "Aishmuqam Shrine"],
    advisorWarning: "Aishmuqam Shrine (featured in Bajrangi Bhaijaan) is 15 km before Pahalgam and requires climbing 200 stairs. Plan 45 mins if visiting.",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Pahalgam (Lidder Valley)*\n📍 *Distance:* 90 km | ⏱️ *Travel Time:* ~2.5 to 3.0 hours\n🛣️ *Route:* NH-44 Expressway via Pampore & Sangam along the Lidder River.\n📸 *En Route:* Pampore saffron fields, Kashmir willow bat factories, and scenic apple orchards.`
  },
  {
    from: "srinagar_city",
    to: "sonamarg",
    distanceKm: 80,
    driveTime: "2.5 - 3.0 hours",
    roadType: "NH-1D Leh Highway along Sindh River",
    altChange: "+3,790 ft",
    stops: ["Ganderbal", "Kangan Village Market", "Wayil Bridge", "Gund Alpine Valley"],
    advisorWarning: "Single-lane stretches along the Sindh River can have heavy Army convoy movements. Always confirm pass timings with driver.",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Sonamarg (Meadow of Gold)*\n📍 *Distance:* 80 km | ⏱️ *Travel Time:* 2.5 to 3.0 hours\n🛣️ *Route:* NH-1D Srinagar-Leh Highway winding along the roaring Sindh River.\n⛰️ *Elevation Gain:* 5,200 ft to 8,990 ft\n💡 *Advisor Note:* Golden morning light on snow peaks makes early 07:30 AM departure breathtaking!`
  },
  {
    from: "srinagar_city",
    to: "doodhpathri",
    distanceKm: 42,
    driveTime: "1.5 - 2.0 hours",
    roadType: "Budgam-Khansahib District Road (Narrow winding hill road)",
    altChange: "+3,757 ft",
    stops: ["Budgam town", "Khansahib pine slopes", "Shaliganga river bank"],
    advisorWarning: "Last 10 km from Khansahib to Doodhpathri is narrow. Avoid large Tempo Travelers during rain/wet mud; Sedans and SUVs are ideal.",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Doodhpathri (Valley of Milk)*\n📍 *Distance:* 42 km | ⏱️ *Travel Time:* ~1.5 to 2.0 hours\n🛣️ *Route:* Srinagar ➔ Budgam ➔ Khansahib ➔ Doodhpathri\n🌊 *Highlights:* Pristine foaming Shaliganga river, rolling velvet meadows, and zero commercial crowds!`
  },
  {
    from: "srinagar_city",
    to: "yusmarg",
    distanceKm: 47,
    driveTime: "1.5 - 2.0 hours",
    roadType: "Chadoora-Charar-i-Sharief Highway",
    altChange: "+2,660 ft",
    stops: ["Charar-i-Sharief Sufi Shrine", "Doodh Ganga stream", "Pine forest meadows"],
    advisorWarning: "Combine Yusmarg with a paid 30-minute stop at the sacred 600-year-old Charar-i-Sharief shrine of Sheikh Noor-ud-Din Noorani (Nund Rishi).",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Yusmarg (Meadow of Jesus)*\n📍 *Distance:* 47 km | ⏱️ *Travel Time:* ~1.5 to 2.0 hours\n🛣️ *Route:* Srinagar ➔ Chadoora ➔ Charar-i-Sharief ➔ Yusmarg\n🌲 *Highlights:* Dense deodar forests, Nilnag alpine lake trek, and peaceful unhurried pine trails.`
  },
  {
    from: "srinagar_city",
    to: "gurez",
    distanceKm: 125,
    driveTime: "5.5 - 6.5 hours",
    roadType: "Bandipora ➔ Razdan Pass (11,672 ft) ➔ Dawar Valley",
    altChange: "+6,472 ft across Razdan Pass",
    stops: ["Wular Lake Viewpoint", "Bandipora town", "Razdan Pass Summit (11,672 ft)", "Kishan Ganga River"],
    advisorWarning: "CRITICAL: Indian guests must carry original Aadhaar cards for Army checkpoints at Razdan Pass. Military gates close at 04:00 PM strictly.",
    whatsappSnippet: `🚗 *Offbeat Odyssey: Srinagar ➔ Gurez Valley (Dawar)*\n📍 *Distance:* 125 km | ⏱️ *Travel Time:* 5.5 to 6.5 hours\n⛰️ *High Mountain Pass:* Crosses Razdan Pass at 11,672 ft before descending to Dawar (7,874 ft)\n🛡️ *Important:* Carry original Aadhaar cards for Army checkpoint verification. Depart Srinagar by 07:00 AM!`
  },
  {
    from: "srinagar_city",
    to: "aharbal",
    distanceKm: 70,
    driveTime: "2.5 - 3.0 hours",
    roadType: "Pulwama ➔ Shopian ➔ Kulgam Apple Highway",
    altChange: "+2,215 ft",
    stops: ["Shopian Apple Hub", "Veshaw River gorge", "Aharbal Falls platform"],
    advisorWarning: "Aharbal is called the 'Niagara of Kashmir'. Walk down 150 paved stairs to reach the waterfall viewing deck.",
    whatsappSnippet: `🚗 *Excursion: Srinagar ➔ Aharbal Waterfall*\n📍 *Distance:* 70 km | ⏱️ *Travel Time:* 2.5 to 3.0 hours\n🛣️ *Route:* Srinagar ➔ Pulwama ➔ Shopian (Apple Capital) ➔ Aharbal\n🌊 *Highlights:* 25-meter roaring waterfall, deep granite gorge, and rich pine forests.`
  },

  // Inter-Resort Connections (Crucial for Itinerary Planning!)
  {
    from: "gulmarg",
    to: "pahalgam",
    distanceKm: 140,
    driveTime: "4.5 - 5.5 hours",
    roadType: "Tangmarg Ghat ➔ Narbal Bypass ➔ NH-44 Expressway ➔ Pahalgam",
    altChange: "-1,700 ft (Net descent then ascent)",
    stops: ["Narbal Bypass", "Pampore Saffron Shops", "Sangam Bat Factories", "Mattan Springs"],
    advisorWarning: "FATAL FRESHER MISTAKE: Never add sightseeing on this transfer day! It takes 5+ hours on road. Guests should check in and relax by the Lidder River.",
    whatsappSnippet: `🚗 *Direct Mountain Transfer: Gulmarg ➔ Pahalgam*\n📍 *Distance:* 140 km | ⏱️ *Travel Time:* 4.5 to 5.5 hours\n🛣️ *Route:* Descend Tangmarg ➔ Bypass Srinagar via Narbal ➔ NH-44 to Pahalgam\n💡 *Advisor Advice:* Start by 09:30 AM from Gulmarg. Plan lunch and saffron shopping at Pampore midway!`
  },
  {
    from: "gulmarg",
    to: "sonamarg",
    distanceKm: 125,
    driveTime: "4.0 - 4.5 hours",
    roadType: "Tangmarg ➔ Magam ➔ Ganderbal ➔ NH-1D Sindh Valley",
    altChange: "+300 ft",
    stops: ["Magam", "Manasbal Lake view", "Wayil Bridge", "Kangan Village"],
    advisorWarning: "Direct Gulmarg to Sonamarg requires bypassing Srinagar city traffic via Sumbal/Ganderbal. An early morning start is mandatory.",
    whatsappSnippet: `🚗 *Direct Mountain Transfer: Gulmarg ➔ Sonamarg*\n📍 *Distance:* 125 km | ⏱️ *Travel Time:* 4.0 to 4.5 hours\n🛣️ *Route:* Gulmarg ➔ Tangmarg ➔ Ganderbal ➔ Kangan ➔ Sonamarg\n⛰️ *Elevation:* Traverses from 8,690 ft to 8,990 ft across high mountain valleys.`
  },
  {
    from: "pahalgam",
    to: "sonamarg",
    distanceKm: 165,
    driveTime: "5.5 - 6.5 hours",
    roadType: "Pahalgam ➔ Anantnag ➔ NH-44 ➔ Srinagar Bypass ➔ NH-1D Sindh",
    altChange: "+2,000 ft",
    stops: ["Sangam bat shops", "Awantipora", "Ganderbal foothills", "Gund"],
    advisorWarning: "Long driving day (165 km). Recommended only for fast-paced itineraries. Most families prefer staying 1 night in Srinagar in between.",
    whatsappSnippet: `🚗 *Cross-Valley Transfer: Pahalgam ➔ Sonamarg*\n📍 *Distance:* 165 km | ⏱️ *Travel Time:* 5.5 to 6.5 hours\n🛣️ *Route:* Lidder Valley ➔ NH-44 ➔ Srinagar outer ring road ➔ Sindh River Valley\n💡 *Advisor Note:* Depart Pahalgam by 08:30 AM with packed water and snacks for a scenic long drive.`
  },
  {
    from: "pahalgam",
    to: "srinagar_airport",
    distanceKm: 92,
    driveTime: "2.5 - 3.0 hours",
    roadType: "Mattan ➔ Sangam ➔ NH-44 4-Lane ➔ SXR Airport Bypass",
    altChange: "-1,560 ft",
    stops: ["Sangam craft shops", "Pampore Dry Fruits", "Humhama Checkpoint"],
    advisorWarning: "MANDATORY RULE: If guest has a flight before 03:00 PM, DO NOT let them stay in Pahalgam the night before! A minor traffic snag on NH-44 will cause a missed flight.",
    whatsappSnippet: `🚗 *Airport Transfer: Pahalgam ➔ Srinagar Airport (SXR)*\n📍 *Distance:* 92 km | ⏱️ *Travel Time:* ~2.5 to 3.0 hours\n⚠️ *Crucial Flight Advisory:* Srinagar Airport requires arrival 3 hours prior to takeoff due to multi-layered security. For a 2:00 PM flight, departure from Pahalgam must be by 08:00 AM sharp!`
  },

  // Jammu & Katra Pilgrim Corridor Connections
  {
    from: "srinagar_city",
    to: "katra",
    distanceKm: 230,
    driveTime: "6.5 - 7.5 hours",
    roadType: "NH-44 4-Lane via Banihal-Qazigund & Chenani-Nashri Tunnels",
    altChange: "-2,726 ft",
    stops: ["Qazigund Navyug Tunnel (8.45 km)", "Ramban Chenab Gorge", "Patnitop Bypass", "Chenani-Nashri Tunnel (9.28 km)"],
    advisorWarning: "Modern tunnels have cut travel time by 3 hours, but monsoons (July-Aug) can cause shooting stones near Ramban. Confirm road status.",
    whatsappSnippet: `🚗 *Inter-City Corridor: Srinagar ➔ Katra (Mata Vaishno Devi)*\n📍 *Distance:* 230 km | ⏱️ *Travel Time:* 6.5 to 7.5 hours\n🛣️ *Engineering Wonders En Route:* Passes through the 8.45 km Navyug Tunnel and 9.28 km Chenani-Nashri Tunnel!\n⛰️ *Elevation:* Descends from 5,200 ft to 2,474 ft.`
  },
  {
    from: "srinagar_city",
    to: "jammu",
    distanceKm: 260,
    driveTime: "7.0 - 8.5 hours",
    roadType: "NH-44 4-Lane via Chenab Valley Tunnels",
    altChange: "-4,127 ft",
    stops: ["Banihal Tunnel", "Ramban Market", "Patnitop Kud Sweet Shops", "Udhampur Bypass"],
    advisorWarning: "Recommend the new direct Vande Bharat rail service across Chenab Rail Bridge as an alternative for comfort when fully operational.",
    whatsappSnippet: `🚗 *Inter-City Transfer: Srinagar ➔ Jammu City / Tawi Stn*\n📍 *Distance:* 260 km | ⏱️ *Travel Time:* 7.0 to 8.5 hours\n🛣️ *Route:* NH-44 Four-Lane Highway passing through Chenani-Nashri Tunnel & Banihal Tunnel.`
  },
  {
    from: "katra",
    to: "jammu",
    distanceKm: 48,
    driveTime: "1.0 - 1.5 hours",
    roadType: "4-Lane Katra-Jammu Express Highway",
    altChange: "-1,401 ft",
    stops: ["Jhajjarkotli Picnic Point", "Nagrota Bypass", "Tawi River View"],
    advisorWarning: "Smooth 4-lane highway with heavy pilgrim traffic. Taxis operate 24 hours between Katra and Jammu Tawi railway station.",
    whatsappSnippet: `🚗 *Pilgrim Transfer: Katra ➔ Jammu Railway Station / Airport*\n📍 *Distance:* 48 km | ⏱️ *Travel Time:* ~1 hour 15 mins\n🛣️ *Route:* 4-Lane Katra-Jammu Highway (Smooth expressway)`
  },
  {
    from: "katra",
    to: "patnitop",
    distanceKm: 85,
    driveTime: "2.5 - 3.0 hours",
    roadType: "NH-44 ➔ Chenani ➔ Patnitop Hill Ghat",
    altChange: "+4,166 ft (Steep climb)",
    stops: ["Chenani-Nashri Tunnel entrance", "Kud Patisa sweet shops", "Sanasar road fork"],
    advisorWarning: "Stop at Kud to taste authentic fresh *Kud Dhoda & Patisa* (famous milk-solid sweets) made fresh on highway stoves.",
    whatsappSnippet: `🚗 *Hill Getaway: Katra ➔ Patnitop Meadow Resort*\n📍 *Distance:* 85 km | ⏱️ *Travel Time:* 2.5 to 3.0 hours\n⛰️ *Elevation Gain:* Ascends from 2,474 ft to 6,640 ft\n🌲 *Highlights:* Skyview Gondola ropeway at Chenani, thick cedar forests, and Kud sweet shops!`
  }
];

export const altitudeSafetyTiers = [
  {
    tier: "Safe Baseline Zone (< 6,000 ft)",
    color: "emerald",
    elevRange: "1,000 ft – 5,500 ft",
    places: ["Jammu (1,073 ft)", "Katra (2,474 ft)", "Srinagar (5,200 ft)", "SXR Airport (5,430 ft)"],
    amsRisk: "Zero AMS Risk",
    healthAdvice: "Normal sea-level oxygen. Completely comfortable for infants, pregnant women, and elderly cardiac patients."
  },
  {
    tier: "Comfortable Alpine Zone (6,000 – 9,000 ft)",
    color: "amber",
    elevRange: "6,000 ft – 9,000 ft",
    places: ["Patnitop (6,640 ft)", "Pahalgam (6,990 ft)", "Tangmarg (6,890 ft)", "Gurez Dawar (7,874 ft)", "Gulmarg Base (8,690 ft)", "Sonamarg (8,990 ft)"],
    amsRisk: "Minimal / Mild Shortness of Breath during fast walking",
    healthAdvice: "Slightly crisp thin air. Drink 3-4 liters of water daily. Walk at a steady pace and dress in windproof layers."
  },
  {
    tier: "High Altitude Alpine Pass Zone (9,000 – 12,500+ ft)",
    color: "rose",
    elevRange: "9,000 ft – 12,500+ ft",
    places: ["Peer Ki Gali (11,433 ft)", "Razdan Pass (11,672 ft)", "Apharwat Peak / Gondola Phase 2 (12,293 ft)", "Sinthan Top (12,297 ft)"],
    amsRisk: "Moderate to High AMS Risk (Headache, nausea, breathlessness)",
    healthAdvice: "Oxygen saturation drops to 85-90%. Avoid sudden sprinting or heavy lifting. Senior citizens with COPD or hypertension should carry portable oxygen canisters and limit stay to 1-2 hours."
  }
];

export const fresherRoutingFatalMistakes = [
  {
    mistake: "Booking a 01:00 PM or 02:00 PM Srinagar Flight while staying in Pahalgam the night before.",
    whyFatal: "Pahalgam is 92 km away (3 hrs drive). Srinagar Airport requires 3 hours prior reporting due to 4 security gates. The guest would have to leave Pahalgam at 06:00 AM on empty stomach and any minor road jam means a missed flight!",
    correctRule: "Always plan the last night in Srinagar city or a Dal Lake houseboat. Departure from Srinagar to Airport is only 35 minutes!"
  },
  {
    mistake: "Promising Gulmarg and Sonamarg in a single day excursion.",
    whyFatal: "Gulmarg lies in the west (Baramulla) and Sonamarg lies in the northeast (Ganderbal). Driving between them takes 4.5 hours one way through city bottlenecks, leaving zero time for Gondola or glaciers.",
    correctRule: "Gulmarg and Sonamarg must always be scheduled on separate full days."
  },
  {
    mistake: "Scheduling heavy sightseeing on the direct Gulmarg-to-Pahalgam transfer day.",
    whyFatal: "The drive between Gulmarg and Pahalgam is 140 km and takes 5 hours of continuous mountain driving. Adding Baisaran pony trek or Betaab Valley on the same day causes extreme exhaustion and customer anger.",
    correctRule: "Treat the Gulmarg-to-Pahalgam day as a relaxed transfer day with en-route stops at Pampore saffron farms and Sangam bat shops, checking into Pahalgam hotel by 04:00 PM."
  },
  {
    mistake: "Forgetting the Tangmarg Snow Chain transfer time in Winter (Dec-Feb).",
    whyFatal: "Standard cabs cannot climb the frozen 12 km ghat from Tangmarg to Gulmarg. In peak winter, switching to 4x4 chain cabs at Tangmarg takes 30-45 minutes of negotiation and luggage transfer.",
    correctRule: "Add 1 extra hour to transit time during winter months (Dec 15 to Feb 28) and pre-brief guests about the Tangmarg chain cab procedure."
  }
];
