// Complete Jammu, Kashmir & USBRL Railway Network Data
// Designed for Northern Shoveller Travel Advisors & Freshers

export const usbrlProjectHighlights = {
  title: "USBRL (Udhampur-Srinagar-Baramulla Rail Link)",
  totalLengthKm: 272,
  costEstimated: "₹37,000+ Crores",
  keyMilestone: "All-weather rail corridor connecting Kashmir Valley directly to the Indian mainland rail network",
  engineeringMarvels: [
    {
      name: "Chenab Rail Arch Bridge",
      record: "World's Highest Railway Arch Bridge",
      height: "359 metres (1,178 ft) above Chenab riverbed",
      heightComparison: "35 metres taller than the Eiffel Tower in Paris",
      length: "1,315 metres",
      engineeringSpecs: "Engineered with special blast-proof steel; withstands earthquakes up to Seismic Zone V and gale winds up to 266 km/h. Fitted with automated wind sensors.",
      location: "Between Bakkal and Kauri (Reasi District)"
    },
    {
      name: "Anji Khad Bridge",
      record: "India's 1st Cable-Stayed Railway Bridge",
      height: "331 metres above riverbed with a single central pylon rising 193 m",
      length: "473.25 metres supported by 96 state-of-the-art stay cables",
      location: "Connecting Katra and Reasi across the deep Anji Khad gorge"
    },
    {
      name: "Pir Panjal Railway Tunnel (T-80)",
      record: "Landmark Mountain Tunnel",
      length: "11.215 km (Banihal to Qazigund)",
      significance: "Bypasses the treacherous, snow-blocked Jawahar Tunnel road pass, slicing travel time from 2.5 hours to 10 minutes under the Pir Panjal mountains."
    },
    {
      name: "T-49 Mountain Tunnel",
      record: "India's Longest Transportation Railway Tunnel",
      length: "12.758 km (between Sumber and Arpinchala stations)",
      significance: "Equipped with advanced multi-tier ventilation, fire suppression systems, and parallel escape tunnels."
    }
  ]
};

export const vandeBharatServices = [
  {
    id: "ndls_svdk_vb_1",
    name: "New Delhi - SMVD Katra Vande Bharat Express",
    trainNumbers: "22439 (Up) / 22440 (Down)",
    frequency: "6 Days a week (Except Tuesday)",
    origin: "New Delhi (NDLS)",
    destination: "Shri Mata Vaishno Devi Katra (SVDK)",
    duration: "8 hours 00 mins (Fastest train on route)",
    departureTime: "06:00 AM (NDLS)",
    arrivalTime: "14:00 PM (SVDK)",
    returnDepartureTime: "15:00 PM (SVDK)",
    returnArrivalTime: "23:00 PM (NDLS)",
    stoppages: ["Ambala Cantt (08:10)", "Ludhiana Jn (09:19)", "Jammu Tawi (12:38)", "SMVD Katra (14:00)"],
    classes: [
      { code: "CC", name: "AC Chair Car", fareApprox: "₹1,665 (incl. catering)" },
      { code: "EC", name: "Executive Chair Car", fareApprox: "₹3,055 (incl. catering)" }
    ],
    amenities: [
      "180° Rotating luxury seats in Executive Class",
      "Kavach anti-collision automated safety system",
      "Onboard infotainment WiFi, GPS passenger announcement displays",
      "Bio-vacuum odor-free toilets with touchless fixtures",
      "Pure vegetarian hygienic catering (No onion/garlic options available on request)"
    ],
    advisorSalesTip: "Sell this to Delhi-NCR, Punjab, and Haryana clients heading for Vaishno Devi Darshan who want to avoid airport security lines and flight delays."
  },
  {
    id: "ndls_svdk_vb_2",
    name: "New Delhi - SMVD Katra Vande Bharat Express (Afternoon)",
    trainNumbers: "22477 (Up) / 22478 (Down)",
    frequency: "6 Days a week (Except Wednesday)",
    origin: "New Delhi (NDLS)",
    destination: "Shri Mata Vaishno Devi Katra (SVDK)",
    duration: "8 hours 00 mins",
    departureTime: "15:00 PM (NDLS)",
    arrivalTime: "23:00 PM (SVDK)",
    returnDepartureTime: "06:00 AM (SVDK)",
    returnArrivalTime: "14:00 PM (NDLS)",
    stoppages: ["Ambala Cantt", "Ludhiana Jn", "Kathua", "Jammu Tawi", "SMVD Katra"],
    classes: [
      { code: "CC", name: "AC Chair Car", fareApprox: "₹1,665" },
      { code: "EC", name: "Executive Chair Car", fareApprox: "₹3,055" }
    ],
    amenities: ["Evening tea & hot dinner service", "Emergency call buttons", "CCTV surveillance throughout"],
    advisorSalesTip: "Best suited for working professionals who depart Delhi on Friday afternoon and start their Katra Yatra trek early Saturday morning."
  },
  {
    id: "kashmir_special_vb",
    name: "Srinagar - Jammu Tawi Vande Bharat Express",
    trainNumbers: "26404 (Up) / 26403 (Down)",
    frequency: "6 Days a week (Sun, Mon, Tue, Thu, Fri, Sat - Except Wed)",
    origin: "Srinagar Kashmir (SINA)",
    destination: "Jammu Tawi (JAT) via SMVD Katra",
    duration: "4 hours 45 mins (267 km)",
    departureTime: "08:00 AM (SINA)",
    arrivalTime: "12:45 PM (JAT)",
    katraArrival: "11:05 AM (SVDK - 5 min halt)",
    stoppages: [
      "Srinagar Kashmir (Dep: 08:00, PF 3)",
      "Banihal (09:00 / 09:02 - 1h from Srinagar!)",
      "SMVD Katra (11:05 / 11:10 - Vaishno Devi Darshan stop!)",
      "MCTM Udhampur (11:35 / 11:37)",
      "Jammu Tawi (Arr: 12:45, PF 7)"
    ],
    roadVsRailGain: "Saves 5 to 7 hours compared to NH-44 highway traffic and avoids unpredictable Ramban landslide delays",
    climateProofFeatures: [
      "Sub-Zero Engineering: Designed to operate flawlessly down to -20°C winter temperatures",
      "Heated Front Windshields: Built-in electrical heating elements prevent ice and snow accumulation for the loco pilot",
      "Anti-Freeze Plumbing: Heating tapes around water pipes and bio-digester tanks prevent freezing",
      "Pressurized Insulated Coaches: Double-glazed vacuum acoustic windows lock in warmth and block bitter Himalayan winds",
      "Regenerative Mountain Braking: Custom dual dynamic braking calibrated for steep Chenab gorge gradients"
    ],
    classes: [
      { code: "CC", name: "AC Chair Car", fareApprox: "₹1,250 - ₹1,450 (incl. catering)" },
      { code: "EC", name: "Executive Chair Car", fareApprox: "₹2,400 - ₹2,700 (incl. catering)" }
    ],
    advisorSalesTip: "The ultimate same-day combo train: Guests have breakfast on Dal Lake at 07:00 AM, soar across the world's highest Chenab bridge at 10:15 AM, reach Mata Vaishno Devi (Katra) at 11:05 AM, or Jammu airport/station by 12:45 PM!"
  }
];

export const train26404Schedule = {
  trainNumber: "26404",
  reverseNumber: "26403",
  name: "Srinagar - Jammu Tawi Vande Bharat Express",
  route: "SINA/Srinagar Kashmir to JAT/Jammu Tawi via SVDK/SMVD Katra",
  type: "Vande Bharat Express (Special Sub-Zero Mountain Trainset)",
  zone: "NR (Northern Railway)",
  frequency: "6 Days a week (Departs Sun, Mon, Tue, Thu, Fri, Sat; Except Wednesday)",
  totalDuration: "4h 45m",
  totalDistanceKm: 267,
  totalHalts: 3,
  totalStations: 5,
  departureTime: "08:00 AM (Srinagar Kashmir)",
  arrivalTime: "12:45 PM (Jammu Tawi)",
  katraHaltTime: "11:05 AM to 11:10 AM (5 min halt)",
  banihalHaltTime: "09:00 AM to 09:02 AM (2 min halt)",
  udhampurHaltTime: "11:35 AM to 11:37 AM (2 min halt)",
  engineeringHighlights: "Crosses the 11.2 km Pir Panjal Tunnel before Banihal, cruises across the World's Highest Chenab Rail Arch Bridge (359m) between Dugga and Bakkal, and crosses India's 1st Cable-Stayed Anji Khad Bridge before Katra.",
  classes: [
    { code: "CC", name: "AC Chair Car", fareApprox: "₹1,250 - ₹1,450 (incl. catering)" },
    { code: "EC", name: "Executive Chair Car", fareApprox: "₹2,400 - ₹2,700 (incl. catering & 180° swivel seats)" }
  ],
  stations: [
    { seq: 1, code: "SINA", name: "Srinagar Kashmir", arr: "--", dep: "08:00", halt: "--", pf: "3", day: 1, km: 0, spd: 78, elv: 1592, zone: "NR", role: "Origin Station (Capital Hub)", note: "Guests check out from Dal Lake houseboats by 07:15 AM for smooth boarding" },
    { seq: 2, code: "BAHL", name: "Banihal", arr: "09:00", dep: "09:02", halt: "2m", pf: "1", day: 1, km: 78, spd: 54, elv: 1706, zone: "NR", role: "Pir Panjal Mountain Junction", note: "Reached in just 60 mins via 11.2 km Pir Panjal Tunnel (T-80)" },
    { seq: 3, code: "SVDK", name: "SMVD Katra", arr: "11:05", dep: "11:10", halt: "5m", pf: "1", day: 1, km: 189, spd: 59, elv: 814, zone: "NR", role: "🛕 Mata Vaishno Devi Pilgrim Hub", note: "STOPS AT KATRA in just 3h 05m! Guests can check in and start their holy Yatra trek before lunch" },
    { seq: 4, code: "MCTM", name: "MCTM Udhampur", arr: "11:35", dep: "11:37", halt: "2m", pf: "1", day: 1, km: 213, spd: 47, elv: 660, zone: "NR", role: "Northern Command Railhead", note: "Martyr Captain Tushar Mahajan Udhampur Station" },
    { seq: 5, code: "JAT", name: "Jammu Tawi", arr: "12:45", dep: "--", halt: "--", pf: "7", day: 1, km: 267, spd: "--", elv: 344, zone: "NR", role: "Terminus (Jammu Plains)", note: "Connects to mainland express trains to Delhi, Mumbai, Ahmedabad & Kolkata" }
  ],
  advisorSalesTip: "The ultimate same-day combo train: Guests have breakfast on Dal Lake at 07:00 AM, soar across the world's highest Chenab bridge at 10:15 AM, reach Mata Vaishno Devi (Katra) at 11:05 AM, or Jammu airport/station by 12:45 PM!"
};

export const train74620Schedule = {
  trainNumber: "74620",
  altNumber: "04620",
  name: "Baramula - Sangaldan DEMU",
  route: "BRML/Baramula to SGDN/Sangaldan",
  type: "DEMU (Diesel Electric Multiple Unit)",
  zone: "NR (Northern Railway)",
  frequency: "Daily (All 365 Days)",
  totalDuration: "4h 40m",
  totalDistanceKm: 177,
  totalHalts: 19,
  totalStations: 21,
  departureTime: "14:40 (Baramula)",
  arrivalTime: "19:20 (Sangaldan)",
  averageSpeed: "~38 km/h (Mountain & valley speed limit up to 100 km/h)",
  sourceUrl: "India Rail Info (indiarailinfo.com)",
  stations: [
    { seq: 1, code: "BRML", name: "Baramula", arr: "--", dep: "14:40", halt: "--", pf: "1", day: 1, km: 0, spd: "--", elv: 1577, zone: "NR", role: "Origin Terminus", touristHighlight: "Gateway to Uri, Kaman Post, Eco Park" },
    { seq: 2, code: "SXZM", name: "Sopur", arr: "14:48", dep: "14:49", halt: "1m", pf: "1", day: 1, km: 8, spd: 57, elv: 1577, zone: "NR", role: "Apple Mandi", touristHighlight: "Asia's 2nd largest Apple Market & Wular Lake gateway" },
    { seq: 3, code: "HME", name: "Hamre", arr: "14:57", dep: "14:58", halt: "1m", pf: "1", day: 1, km: 15, spd: 54, elv: 1579, zone: "NR", role: "Valley Plains", touristHighlight: "Apple orchards & willow plantations" },
    { seq: 4, code: "PTTN", name: "Pattan", arr: "15:05", dep: "15:06", halt: "1m", pf: "1", day: 1, km: 23, spd: 69, elv: 1580, zone: "NR", role: "Heritage Town", touristHighlight: "9th-century Shankaragaurisvara stone temples" },
    { seq: 5, code: "MZMA", name: "Mazhom", arr: "15:14", dep: "15:15", halt: "1m", pf: "1", day: 1, km: 31, spd: 62, elv: 1582, zone: "NR", role: "🎿 GULMARG GATEWAY", touristHighlight: "Smart shortcut: Only 25 km / 35m cab ride to Tangmarg/Gulmarg" },
    { seq: 6, code: "BDGM", name: "Badgam", arr: "15:35", dep: "15:40", halt: "5m", pf: "1", day: 1, km: 45, spd: 43, elv: 1588, zone: "NR", role: "Maintenance Junction", touristHighlight: "Gateway to Doodhpathri & Yusmarg" },
    { seq: 7, code: "SINA", name: "Srinagar Kashmir", arr: "16:01", dep: "16:03", halt: "2m", pf: "1", day: 1, km: 57, spd: 33, elv: 1592, zone: "NR", role: "🏛️ CAPITAL HUB", touristHighlight: "Direct cab to Dal Lake (12 km / 25m), Boulevard ghats & hotels" },
    { seq: 8, code: "PMPE", name: "Pampur", arr: "16:10", dep: "16:11", halt: "1m", pf: "1", day: 1, km: 63, spd: 53, elv: 1586, zone: "NR", role: "Saffron Capital", touristHighlight: "Vast purple saffron (Kesar) fields blooming in autumn" },
    { seq: 9, code: "KAPE", name: "Kakapor", arr: "16:18", dep: "16:19", halt: "1m", pf: "1", day: 1, km: 69, spd: 49, elv: 1595, zone: "NR", role: "Craft Hub", touristHighlight: "Willow wicker baskets & agricultural markets" },
    { seq: 10, code: "RPAP", name: "Ratnipora", arr: "16:31", dep: "16:32", halt: "1m", pf: "1", day: 1, km: 74, spd: 25, elv: 1595, zone: "NR", role: "Valley Halt", touristHighlight: "Pulwama rural countryside" },
    { seq: 11, code: "ATPA", name: "Awantipora", arr: "16:38", dep: "16:39", halt: "1m", pf: "1", day: 1, km: 79, spd: 56, elv: 1589, zone: "NR", role: "Temple Heritage", touristHighlight: "Ruins of 9th-century Avantiswami Temple" },
    { seq: 12, code: "PJGM", name: "Panzgom", arr: "16:47", dep: "16:48", halt: "1m", pf: "1", day: 1, km: 86, spd: 49, elv: 1598, zone: "NR", role: "Rural Plains", touristHighlight: "River Jhelum basin scenery" },
    { seq: 13, code: "BJBA", name: "Bijbiara", arr: "16:52", dep: "16:53", halt: "1m", pf: "1", day: 1, km: 93, spd: 107, elv: 1600, zone: "NR", role: "Town of Chinars", touristHighlight: "World-famous Kashmiri Willow cricket bat workshops" },
    { seq: 14, code: "ANT", name: "Anantnag", arr: "17:00", dep: "17:02", halt: "2m", pf: "1", day: 1, km: 99, spd: 55, elv: 1595, zone: "NR", role: "🌲 PAHALGAM GATEWAY", touristHighlight: "Smart shortcut: Only 42 km cab ride to Lidder Valley & Betaab Valley" },
    { seq: 15, code: "SDUA", name: "Sadura", arr: "17:21", dep: "17:22", halt: "1m", pf: "1", day: 1, km: 107, spd: 25, elv: 1633, zone: "NR", role: "Foothills Halt", touristHighlight: "Spring water region & Verinag connectivity" },
    { seq: 16, code: "QG", name: "Qazigund", arr: "17:32", dep: "17:33", halt: "1m", pf: "1", day: 1, km: 118, spd: 64, elv: 1722, zone: "NR", role: "Gateway of Kashmir", touristHighlight: "North Portal of 11.2 km Pir Panjal Railway Tunnel" },
    { seq: 17, code: "HRSB", name: "Hiller Shahabad", arr: "17:38", dep: "17:39", halt: "1m", pf: "1", day: 1, km: 122, spd: 49, elv: 1754, zone: "NR", role: "Peak Valley Elevation", touristHighlight: "Highest elevation station in the Kashmir basin (1,754 m)" },
    { seq: 18, code: "BAHL", name: "Banihal", arr: "17:50", dep: "17:52", halt: "2m", pf: "1", day: 1, km: 135, spd: 73, elv: 1706, zone: "NR", role: "Pir Panjal Junction", touristHighlight: "South Portal of Tunnel T-80; transition to Jammu mountain sector" },
    { seq: 19, code: "KARI", name: "Khari", arr: "18:10", dep: "18:12", halt: "2m", pf: "1", day: 1, km: 147, spd: 40, elv: 1560, zone: "NR", role: "USBRL Mountain Sector", touristHighlight: "High mountain bridges & deep river gorges" },
    { seq: 20, code: "SMBR", name: "Sumber", arr: "18:26", dep: "18:28", halt: "2m", pf: "1", day: 1, km: 166, spd: 80, elv: 1418, zone: "NR", role: "T-49 Tunnel Portal", touristHighlight: "North portal of India's longest 12.75 km rail tunnel (T-49)" },
    { seq: 21, code: "SGDN", name: "Sangaldan", arr: "19:20", dep: "--", halt: "--", pf: "1", day: 1, km: 177, spd: 13, elv: 1232, zone: "NR", role: "Current Mountain Terminus", touristHighlight: "Connects towards Reasi, Chenab Bridge & Katra" }
  ]
};

export const localKashmirTrainSystem = {
  title: "Kashmir Valley Local Passenger Train Network (DMU / MEMU)",
  corridor: "Baramulla (North) ↔ Srinagar (Center) ↔ Banihal (South)",
  totalDistanceKm: 137,
  totalStations: 18,
  dailyServices: "Multiple daily round trips operating 365 days a year",
  operatingHours: "06:30 AM to 19:30 PM",
  speedLimit: "Max 100 km/h (operational average 55-65 km/h)",
  ticketFare: "₹10 to ₹50 (Extremely economical)",
  touristHighlights: [
    {
      title: "The Winter Snow Wonderland Safari",
      description: "When heavy snow covers the valley in January and February, the train ride through saffron fields in Pampore and apple orchards in Sopore resembles the Swiss Glacier Express at a fraction of the cost."
    },
    {
      title: "Smart Short-Cut: Mazhom to Gulmarg",
      description: "Smart budget tourists take the train from Srinagar to Mazhom (20 mins, ₹15), where a pre-booked cab takes them directly up to Gulmarg in 35 mins (25 km), completely skipping Batamaloo traffic jams."
    },
    {
      title: "Smart Short-Cut: Anantnag to Pahalgam",
      description: "Taking the train to Anantnag Railway Station (45 mins from Srinagar) places travelers only 42 km from Pahalgam, saving significant road transit time."
    }
  ],
  rulesAndPrecautions: [
    "Security Frisking: Intensive security screening at all valley stations. Arrive 30 minutes before departure.",
    "Luggage Limit: Passengers may carry standard luggage (up to 35-40 kg). Large oversized commercial baggage requires a brake van pass.",
    "Heating: Winter passenger trains are equipped with heating blowers in passenger coaches and snow-clearing plows on locomotive cowcatchers.",
    "Ticketing: Available via UTS Mobile app (unreserved) and station counter windows."
  ]
};

export const kashmirRailwayStations = [
  // North Valley Section
  {
    code: "BRML",
    name: "Baramulla Railway Station",
    section: "North Kashmir",
    district: "Baramulla",
    altitude: "1,582 m (5,190 ft)",
    isTerminus: true,
    connections: "Gateway to Uri, LoC Kaman Post, Eco Park, and North Kashmir orchards",
    roadDistanceToSrinagar: "54 km (1.5 hrs by cab)",
    cabPickupAvailable: true,
    highlights: "Northern terminus of the Kashmir railway. Picturesque backdrop of the Pir Panjal foothills."
  },
  {
    code: "SXZM",
    altCode: "SOPR",
    name: "Sopur Railway Station",
    section: "North Kashmir",
    district: "Baramulla",
    altitude: "1,577 m (5,173 ft)",
    connections: "Asia's 2nd largest Apple Mandi, Wular Lake (Watlab vantage point)",
    roadDistanceToSrinagar: "48 km",
    cabPickupAvailable: true,
    highlights: "Key commercial station for fruit merchants and visitors heading to Wular Lake bird sanctuaries."
  },
  {
    code: "HME",
    name: "Hamre Railway Station",
    section: "North Kashmir",
    district: "Baramulla",
    altitude: "1,570 m",
    connections: "Rural agricultural plains, apple packing centers",
    roadDistanceToSrinagar: "42 km",
    cabPickupAvailable: false,
    highlights: "Small rural halt surrounded by willow and poplar plantations."
  },
  {
    code: "PTTN",
    name: "Pattan Railway Station",
    section: "North Kashmir",
    district: "Baramulla",
    altitude: "1,573 m",
    connections: "9th-century Shankaragaurisvara & Sugandhesa stone temples",
    roadDistanceToSrinagar: "28 km",
    cabPickupAvailable: true,
    highlights: "Historic archaeological town along the national highway."
  },
  {
    code: "MZMA",
    name: "Mazhom Railway Station",
    section: "North Kashmir",
    district: "Budgam / Baramulla Border",
    altitude: "1,580 m (5,183 ft)",
    connections: "THE GULMARG GATEWAY! Only 25 km from Tangmarg / Gulmarg foothills",
    roadDistanceToSrinagar: "18 km",
    cabPickupAvailable: true,
    isCrucialForTourists: true,
    touristTransferNotes: "Advisors can book a cab pickup at Mazhom to ferry ski enthusiasts or day-trippers to Gulmarg in 35-45 minutes, skipping city choke points."
  },
  {
    code: "BDGM",
    name: "Budgam Railway Station",
    section: "Central Kashmir",
    district: "Budgam",
    altitude: "1,610 m (5,282 ft)",
    connections: "Major railway maintenance yard, gateway to Doodhpathri (35 km) & Yusmarg (40 km)",
    roadDistanceToSrinagar: "11 km",
    cabPickupAvailable: true,
    highlights: "Equipped with comprehensive DMU servicing sheds and passenger lounges."
  },
  {
    code: "SINA",
    name: "Srinagar Railway Station (Nowgam)",
    section: "Central Kashmir (Hub)",
    district: "Srinagar",
    altitude: "1,592 m (5,223 ft)",
    isCentralHub: true,
    isCrucialForTourists: true,
    connections: "The Capital Hub. Direct cab connection to Dal Lake, Boulevard, Lal Chowk, and all Srinagar Hotels",
    roadDistanceToDalLake: "12 km (25-30 mins)",
    roadDistanceToAirport: "10 km (20 mins)",
    cabPickupAvailable: true,
    stationAmenities: [
      "Executive VIP waiting lounges & passenger food court",
      "Prepaid Taxi Union stand for instant Dal Lake / hotel transfers",
      "UTS & PRS computerized reservation counters",
      "Wheelchair assistance and high-security baggage scanners"
    ],
    touristTransferNotes: "Pre-book a private cab voucher with Northern Shoveller for hassle-free station gate pickup with name placard."
  },
  {
    code: "PMPE",
    name: "Pampore Railway Station",
    section: "South Kashmir",
    district: "Pulwama",
    altitude: "1,595 m",
    connections: "Saffron Capital of India (Kesar fields blooming in October-November)",
    roadDistanceToSrinagar: "14 km",
    cabPickupAvailable: true,
    highlights: "During autumn, the train passes through acres of purple saffron flowers."
  },
  {
    code: "KAPE",
    name: "Kakapora Railway Station",
    section: "South Kashmir",
    district: "Pulwama",
    altitude: "1,598 m",
    connections: "Pulwama town connection, rice & willow wicker crafts",
    roadDistanceToSrinagar: "20 km",
    cabPickupAvailable: true,
    highlights: "Local market town station."
  },
  {
    code: "RPAP",
    name: "Ratnipora Railway Station",
    section: "South Kashmir",
    district: "Pulwama",
    altitude: "1,595 m",
    connections: "Agricultural plains & Pulwama rural crafts",
    roadDistanceToSrinagar: "25 km",
    cabPickupAvailable: false,
    highlights: "Rural village halt along the railway line."
  },
  {
    code: "ATPA",
    name: "Awantipora Railway Station",
    section: "South Kashmir",
    district: "Pulwama",
    altitude: "1,600 m",
    connections: "Ruins of 9th-century Avantiswami & Avantishvara Hindu temples, AIIMS Awantipora",
    roadDistanceToSrinagar: "30 km",
    cabPickupAvailable: true,
    highlights: "Archaeological heritage stop."
  },
  {
    code: "PJGM",
    name: "Panjgam Railway Station",
    section: "South Kashmir",
    district: "Pulwama",
    altitude: "1,605 m",
    connections: "Rural dairy and orchard farms",
    roadDistanceToSrinagar: "38 km",
    cabPickupAvailable: false,
    highlights: "Scenic countryside halt."
  },
  {
    code: "BJBA",
    name: "Bijbehara Railway Station",
    section: "South Kashmir",
    district: "Anantnag",
    altitude: "1,615 m",
    connections: "Town of Chinars, Padshahi Bagh, ancient Mughal garden",
    roadDistanceToSrinagar: "45 km",
    cabPickupAvailable: true,
    highlights: "Ancient riverfront town known for cricket bat factories."
  },
  {
    code: "ANT",
    name: "Anantnag Railway Station",
    section: "South Kashmir",
    district: "Anantnag",
    altitude: "1,620 m (5,314 ft)",
    isCrucialForTourists: true,
    connections: "THE PAHALGAM GATEWAY! Only 42 km from Pahalgam Lidder Valley",
    roadDistanceToSrinagar: "52 km",
    roadDistanceToPahalgam: "42 km (1 hr 15 mins)",
    cabPickupAvailable: true,
    touristTransferNotes: "Major transit interchange. Ideal for travelers starting their tour directly in Pahalgam without staying the first night in Srinagar."
  },
  {
    code: "SDUA",
    name: "Sadura Railway Station",
    section: "South Kashmir",
    district: "Anantnag",
    altitude: "1,630 m",
    connections: "Rural foothills connecting to Verinag spring",
    roadDistanceToSrinagar: "60 km",
    cabPickupAvailable: false,
    highlights: "Quiet southern valley station."
  },
  {
    code: "QG",
    name: "Qazigund Railway Station",
    section: "South Kashmir Gateway",
    district: "Kulgam / Anantnag Border",
    altitude: "1,670 m (5,479 ft)",
    isCrucialForTourists: true,
    connections: "Known as the 'Gateway of Kashmir'. North portal of the 11.2 km Pir Panjal Tunnel",
    roadDistanceToSrinagar: "72 km",
    cabPickupAvailable: true,
    highlights: "Before the train plunges into the dark Pir Panjal tunnel, travelers get a final panoramic view across the entire Kashmir basin."
  },
  {
    code: "HRSB",
    name: "Hiller Shahabad Railway Station",
    section: "South Kashmir Gateway",
    district: "Anantnag",
    altitude: "1,675 m",
    connections: "Foothills of the Pir Panjal range",
    roadDistanceToSrinagar: "76 km",
    cabPickupAvailable: false,
    highlights: "Halt station right before the mountain tunnel entrance."
  },
  {
    code: "BAHL",
    name: "Banihal Railway Station",
    section: "Jammu-Kashmir Transition Hub",
    district: "Ramban",
    altitude: "1,705 m (5,593 ft)",
    isCrucialForTourists: true,
    isTerminus: false,
    connections: "Key junction connecting the Kashmir Valley line with the USBRL mountain line towards Katra and Jammu",
    roadDistanceToSrinagar: "88 km via tunnel",
    cabPickupAvailable: true,
    highlights: "High mountain junction station with extensive snow protection."
  },
  {
    code: "KARI",
    name: "Khari Railway Station",
    section: "USBRL Mountain Line",
    district: "Ramban",
    altitude: "1,560 m",
    connections: "High mountain bridges & deep river gorges of Ramban sector",
    cabPickupAvailable: true,
    highlights: "Part of the newly electrified Banihal-Sangaldan USBRL section."
  },
  {
    code: "SMBR",
    name: "Sumber Railway Station",
    section: "USBRL Mountain Line",
    district: "Ramban",
    altitude: "1,418 m",
    connections: "T-49 Mountain Tunnel (12.75 km) northern portal connection",
    cabPickupAvailable: true,
    highlights: "Key operational hub for India's longest transportation rail tunnel."
  },
  // Key USBRL Mountain Stations towards Jammu
  {
    code: "SGDN",
    name: "Sangaldan Railway Station",
    section: "USBRL Mountain Line",
    district: "Ramban",
    altitude: "1,220 m",
    connections: "High mountain gorge passes and deep valley bridges",
    cabPickupAvailable: true,
    highlights: "Part of the newly operational 48 km Banihal-Sangaldan electrification stretch."
  },
  {
    code: "REASI",
    name: "Reasi Railway Station",
    section: "USBRL Mountain Line",
    district: "Reasi",
    altitude: "850 m",
    connections: "Flanked by the Chenab Rail Arch Bridge (Bakkal-Kauri) and Anji Khad Cable Bridge",
    cabPickupAvailable: true,
    highlights: "Epic engineering center of the entire USBRL project."
  },
  {
    code: "SVDK",
    name: "Shri Mata Vaishno Devi Katra (SVDK)",
    section: "Jammu Foothills & Pilgrimage Hub",
    district: "Reasi",
    altitude: "812 m (2,664 ft)",
    isCrucialForTourists: true,
    connections: "Terminus of Vande Bharat from Delhi. Starting base for Mata Vaishno Devi Yatra trek and helicopter services",
    roadDistanceToJammu: "48 km",
    roadDistanceToSrinagarRail: "~135 km via direct USBRL line (~3.2 hrs)",
    cabPickupAvailable: true,
    stationAmenities: [
      "Multi-story modern pilgrim station with IRCTC guest rooms",
      "Direct Battery Auto & Shuttle transfers to Banganga Yatra checkpost",
      "Executive VIP lounges, Yatra Parchi helpdesk, cloakrooms"
    ]
  },
  {
    code: "MCTM",
    name: "MCTM Udhampur Railway Station",
    section: "Jammu Foothills",
    district: "Udhampur",
    altitude: "660 m",
    connections: "Martyr Captain Tushar Mahajan station, Northern Command Army base, Patnitop gateway",
    roadDistanceToJammu: "65 km",
    roadDistanceToPatnitop: "45 km",
    cabPickupAvailable: true,
    highlights: "Key halt for Vande Bharat Express and tourist gateway to Patnitop hill station."
  },
  {
    code: "JAT",
    name: "Jammu Tawi Railway Station",
    section: "Jammu Plains",
    district: "Jammu",
    altitude: "320 m",
    isCrucialForTourists: true,
    connections: "Traditional railhead for all North India express trains (Rajdhani, Shalimar, Jhelum Express)",
    roadDistanceToKatra: "48 km",
    roadDistanceToSrinagar: "260 km via NH-44 highway",
    cabPickupAvailable: true,
    highlights: "Major divisional railway junction handling hundreds of trains weekly."
  }
];

export const railVsRoadComparison = [
  {
    parameter: "Travel Time (Jammu/Katra to Srinagar)",
    railWay: "⏱️ ~3.0 to 3.5 Hours (via direct USBRL Train / Vande Bharat)",
    roadWay: "⏱️ 8.0 to 11.0 Hours (via NH-44 four-lane highway with traffic)",
    advisorVerdict: "Rail wins by a massive 5 to 7 hour margin! Clients arrive fresh, not exhausted."
  },
  {
    parameter: "Winter Snow & Weather Reliability",
    railWay: "✅ 98% All-Weather Reliability. Heated windshields & enclosed tunnels bypass snowy mountain passes.",
    roadWay: "⚠️ High Landslide Risk. NH-44 frequently shuts down for 24-48 hours at Ramban/Mehar/Panthyal during rains and snow.",
    advisorVerdict: "Rail is the safest, most dependable transit during winter months (Dec–Feb)."
  },
  {
    parameter: "Motion Sickness / Mountain Nausea",
    railWay: "✅ Zero Motion Sickness. Gentle curves, wide track radius, and continuous level riding inside tunnels.",
    roadWay: "⚠️ High Nausea Risk. Hundreds of hairpin mountain turns and steep highway switchbacks trigger nausea in children and elderly.",
    advisorVerdict: "Crucial selling point for families with senior citizens and young kids."
  },
  {
    parameter: "Scenic & Photography Value",
    railWay: "🌟 Once-in-a-Lifetime Views: Soaring 359m above the Chenab river on the world's highest arch bridge and slicing through snowfields.",
    roadWay: "🏔️ Impressive mountain highway views, but interrupted by dusty trucks, heavy convoy checkpoints, and diesel exhaust.",
    advisorVerdict: "The train ride itself becomes a bucket-list holiday highlight."
  },
  {
    parameter: "Travel Cost (Per Person)",
    railWay: "💰 ₹150 - ₹950 (Local / Chair Car) or ₹1,665 (Vande Bharat Executive)",
    roadWay: "💰 ₹4,500 - ₹8,500 for a one-way private cab (Dzire/Innova) or ₹800 - ₹1,200 shared taxi",
    advisorVerdict: "Massive cost savings that can be repurposed into upgrading client hotel star ratings!"
  },
  {
    parameter: "Luggage & Doorstep Convenience",
    railWay: "⚠️ Station-to-Hotel Transfer Needed. Clients must hire a local cab at Srinagar station (Nowgam) to reach their hotel.",
    roadWay: "✅ Door-to-Door Pickup. Private cab drops luggage directly at the hotel lobby or houseboat ghat.",
    advisorVerdict: "Northern Shoveller solves this by providing pre-arranged private station pickup cabs."
  }
];

export const stationTransferLogistics = [
  {
    station: "Srinagar Nowgam (SINA)",
    nearestDestinations: [
      { name: "Dal Lake / Boulevard Road Ghats", distanceKm: 12, travelTimeMin: 25, sedanFareApprox: "₹700 - ₹900", innovaFareApprox: "₹1,200 - ₹1,400" },
      { name: "Lal Chowk / City Center", distanceKm: 8, travelTimeMin: 20, sedanFareApprox: "₹600 - ₹750", innovaFareApprox: "₹1,000 - ₹1,200" },
      { name: "Nigeen Lake Houseboats", distanceKm: 15, travelTimeMin: 35, sedanFareApprox: "₹850 - ₹1,050", innovaFareApprox: "₹1,400 - ₹1,600" },
      { name: "Srinagar Airport (SXR)", distanceKm: 10, travelTimeMin: 20, sedanFareApprox: "₹700 - ₹850", innovaFareApprox: "₹1,100 - ₹1,300" }
    ],
    taxiRules: "Srinagar Station has a designated Tourist Taxi Stand. Prepaid vouchers are available. Northern Shoveller clients should look for their private driver holding the NST placard at Gate 1."
  },
  {
    station: "Mazhom Railway Station (MZMA) - The Gulmarg Shortcut",
    nearestDestinations: [
      { name: "Tangmarg Foothills", distanceKm: 16, travelTimeMin: 25, sedanFareApprox: "₹700 - ₹900" },
      { name: "Gulmarg Meadow", distanceKm: 28, travelTimeMin: 45, sedanFareApprox: "₹1,400 - ₹1,800 (Summer)" }
    ],
    taxiRules: "Local cabs available outside Mazhom. Note: In winter (Jan-Feb), chain vehicles are required from Tangmarg to Gulmarg."
  },
  {
    station: "Anantnag Railway Station (ANT) - The Pahalgam Shortcut",
    nearestDestinations: [
      { name: "Pahalgam Main Market", distanceKm: 42, travelTimeMin: 75, sedanFareApprox: "₹1,400 - ₹1,800", innovaFareApprox: "₹2,200 - ₹2,600" },
      { name: "Betaab / Aru Valley Point", distanceKm: 48, travelTimeMin: 90, sedanFareApprox: "Transferred via Pahalgam cab" }
    ],
    taxiRules: "Anantnag has an active taxi stand. Seamless highway connection via KP Road straight into Pahalgam without city traffic."
  }
];

export const railSalesWhatsAppTemplates = [
  {
    id: "script_vb_kashmir_combo",
    title: "Vande Bharat + Kashmir Dream Combo Pitch",
    context: "Client interested in combining Mata Vaishno Devi Darshan with Kashmir Valley holiday",
    snippet: `Namaste *[Client Name]*, 

We have designed a special *Vande Bharat + Kashmir Valley Experience* for your upcoming holiday! 🚄🏔️

✨ *Why our guests love this journey:*
1. *Vande Bharat Express (Delhi ➔ Katra)* in just 8 hours with comfortable executive seating and scenic foothills views.
2. *Sacred Darshan at Mata Vaishno Devi* with pre-arranged hotel stay and smooth transit.
3. *USBRL Mountain Train to Kashmir*: Cruise across the world's highest *Chenab Rail Arch Bridge (359m high)* — 35m taller than the Eiffel Tower!
4. Slices road travel by 6 hours and saves you from highway traffic and mountain nausea.
5. Private luxury cab pickup waiting right at Srinagar Station to take you to your Dal Lake houseboat!

Would you prefer a 6 Nights / 7 Days or 7 Nights / 8 Days itinerary for this package?`
  },
  {
    id: "script_winter_snow_train",
    title: "Snow-Proof Winter Travel Pitch (Beating Flight Cancellations)",
    context: "Client concerned about winter flight cancellations or road blockades",
    snippet: `Dear *[Client Name]*, 

Visiting Kashmir in winter (Dec - Feb) is pure magic, but flights often face weather delays due to heavy snowfall and dense fog. ❄️✈️

Here is our secret insider recommendation:
🚆 *The All-Weather Mountain Rail Option!*
• The new mountain rail link connects Jammu/Katra straight to Srinagar in just ~3.5 hours.
• Unlike flights or highway NH-44, the train has *heated windshields, enclosed tunnels, and snow-clearing tech* that runs on schedule.
• Plus, you get an enchanting *Swiss-style snow corridor view* passing through snow-blanketed apple orchards and pine valleys.

We have included a guaranteed private cab pickup at Srinagar Railway Station for your smooth transfer to the hotel. Shall I send over the day-wise cost sheet?`
  },
  {
    id: "script_budget_smart_mazhom",
    title: "The Smart Mazhom Shortcut Pitch for Skiers & Backpackers",
    context: "Budget-conscious traveler or skiing enthusiast wanting Gulmarg without high cab costs",
    snippet: `Hello *[Client Name]*, 

Looking to maximize your skiing time in Gulmarg without wasting hours in Srinagar road traffic? 🎿

💡 *Smart Insider Shortcut:*
Take the morning scenic local train from Srinagar to *Mazhom Station* (just 20 mins / ₹15!). 
Our private cab will receive you at Mazhom Station and whisk you up to Tangmarg/Gulmarg in just 35 minutes! 

This saves you 1.5 hours of road congestion and ₹1,500 in transfer costs! Let me know if you'd like us to customize your Gulmarg ski package this way!`
  }
];

export const openRailwayMapData = {
  provider: "OpenRailwayMap / OpenStreetMap",
  baseUrl: "https://www.openrailwaymap.org/",
  viewPresets: [
    {
      id: "full_corridor",
      name: "Entire Kashmir & USBRL Corridor",
      subtitle: "Baramulla ➔ Srinagar ➔ Banihal ➔ Katra ➔ Jammu",
      lat: 33.4500,
      lon: 74.9500,
      zoom: 9,
      style: "standard",
      description: "Complete 272 km all-weather electrified Broad Gauge railway linking the Kashmir Valley to the rest of India across the Pir Panjal mountains."
    },
    {
      id: "chenab_bridge",
      name: "Chenab Rail Arch Bridge (359m)",
      subtitle: "World's Highest Arch Bridge (Bakkal - Kauri)",
      lat: 33.1530,
      lon: 74.8810,
      zoom: 13,
      style: "standard",
      description: "Soaring 359 m (1,178 ft) over the roaring Chenab gorge between Bakkal and Kauri in Reasi district. 35m taller than the Eiffel Tower."
    },
    {
      id: "anji_khad",
      name: "Anji Khad Cable-Stayed Bridge",
      subtitle: "India's 1st Cable-Stayed Railway Bridge",
      lat: 33.0420,
      lon: 74.9210,
      zoom: 13,
      style: "standard",
      description: "Cable-stayed bridge suspended by 96 high-tensile stay cables spanning the deep Anji Khad canyon between Katra and Reasi."
    },
    {
      id: "pir_panjal_tunnel",
      name: "Pir Panjal Railway Tunnel (T-80 / 11.2 km)",
      subtitle: "Banihal Portal ➔ Qazigund Portal",
      lat: 33.5250,
      lon: 75.1950,
      zoom: 12,
      style: "standard",
      description: "11.215 km straight track boring straight through the Pir Panjal mountain range under the snow-blocked Jawahar Pass."
    },
    {
      id: "srinagar_nowgam",
      name: "Srinagar Central Station (Nowgam)",
      subtitle: "Capital Terminal & Passenger Yard (SINA)",
      lat: 34.0260,
      lon: 74.8340,
      zoom: 13,
      style: "standard",
      description: "The primary passenger terminal for Srinagar city, Dal Lake, Boulevard road, and airport transfers."
    },
    {
      id: "mazhom_gulmarg",
      name: "Mazhom Station (Gulmarg Shortcut)",
      subtitle: "The Skiers & Meadow Gateway (MZMA)",
      lat: 34.1080,
      lon: 74.6320,
      zoom: 13,
      style: "standard",
      description: "Junction station just 25 km from Tangmarg foothills, saving 1.5 hours of Srinagar highway traffic."
    },
    {
      id: "svdk_katra",
      name: "SMVD Katra Railway Terminal",
      subtitle: "Vande Bharat Terminus & Pilgrim Base (SVDK)",
      lat: 32.9850,
      lon: 74.9380,
      zoom: 13,
      style: "standard",
      description: "State-of-the-art terminal serving millions of Mata Vaishno Devi pilgrims and connecting directly to the USBRL mountain line."
    }
  ],
  mapStyles: [
    { id: "standard", name: "Standard Infrastructure", desc: "Tracks, signals, stations, platforms & sidings" },
    { id: "maxspeed", name: "Speed Limits (km/h)", desc: "Line speeds (100–160 km/h zones)" },
    { id: "electrification", name: "Electrification", desc: "25 kV AC overhead catenary lines" },
    { id: "gauge", name: "Track Gauge", desc: "1,676 mm Indian Broad Gauge (5 ft 6 in)" }
  ]
};

