// Jammu & Kashmir Emergency SOS, 20 Districts Helplines, AMS Protocols & Hospital Directory
// Official Operational Guide for Northern Shoveller Travel Advisors

export const universalHelplines = [
  { service: "National Unified Emergency (Police, Fire, Ambulance)", number: "112", isTollFree: true, note: "Works across all mobile networks even without SIM balance" },
  { service: "Medical Emergency & Ambulance Fleet", number: "108 / 102", isTollFree: true, note: "Direct dispatch for Government 108 Critical Care Ambulances" },
  { service: "Tourist Police Helpline (TRC Srinagar)", number: "0194-2502274", alt: "+91-9419024765", note: "Dedicated force protecting tourists across hotels, shikaras, cabs & markets" },
  { service: "J&K Disaster Management Authority (JKSDMA)", number: "1070", alt: "0194-2483842", isTollFree: true, note: "State disaster control for earthquakes, avalanches, floods, and heavy snowfall" },
  { service: "Traffic Police Control Room (NH-44 Highway Status)", number: "0194-2450022", alt: "+91-9419993745", note: "Live 24/7 clearance status for Ramban, Banihal, and Banihal-Qazigund tunnel" },
  { service: "Women Helpline (J&K Police)", number: "181 / 1091", isTollFree: true, note: "24/7 immediate assistance for female solo travelers and families" },
  { service: "Fire & Emergency Services Headquarters", number: "101", alt: "0194-2479488", note: "Srinagar and all district headquarters" }
];

export const districtEmergencyDirectory = [
  // 1. SRINAGAR
  {
    id: "srinagar",
    district: "Srinagar (Summer Capital)",
    region: "Kashmir Valley",
    keyAreas: "Dal Lake, Boulevard, Lal Chowk, Nishat, Shalimar, Airport",
    dcControlRoom: "0194-2452182 / 0194-2452352",
    pcrPolice: "0194-2477568 / 0194-2452092",
    touristPolice: "0194-2502274 / +91-9419024765",
    trafficPolice: "0194-2455384 / +91-9419000011",
    chiefMedicalOfficer: "0194-2452499",
    keyHospitals: [
      { name: "SKIMS Super Specialty (Soura)", phone: "0194-2401013 / 2401014", type: "Apex Tertiary Trauma & ICU" },
      { name: "SMHS Hospital (Karan Nagar)", phone: "0194-2504114 / 2504119", type: "Major Medical Emergency" },
      { name: "Bone & Joint Hospital (Barzulla)", phone: "0194-2430040", type: "Specialized Orthopedic & Fracture Emergency" },
      { name: "JLNM Hospital (Rainawari)", phone: "0194-2452220", type: "General District Hospital" },
      { name: "Children Hospital (Bemina)", phone: "0194-2490011", type: "500-Bed Pediatric Emergency" }
    ],
    advisorTip: "For skiing injuries or falls in Gulmarg snow, patients are shifted directly to Bone & Joint Hospital Barzulla or SKIMS Soura."
  },

  // 2. BARAMULLA (GULMARG & TANGMARG)
  {
    id: "baramulla",
    district: "Baramulla (Gulmarg Gateway)",
    region: "North Kashmir",
    keyAreas: "Gulmarg Meadow, Tangmarg, Sopore, Baramulla Town, Pattan",
    dcControlRoom: "01954-222444 / 01954-222333",
    pcrPolice: "01954-222222 / +91-9596767705",
    touristPolice: "01954-254477 (Gulmarg Police Station)",
    trafficPolice: "01954-223450",
    chiefMedicalOfficer: "01954-222245",
    keyHospitals: [
      { name: "Sub-District Hospital (SDH) Tangmarg", phone: "01954-252224", type: "24/7 First-Response at Gulmarg Foot", oxygenAvailable: true },
      { name: "Primary Health Centre (PHC) Gulmarg Club", phone: "01954-254422", type: "Meadow Medical First-Aid Post", oxygenAvailable: true },
      { name: "GMC Baramulla (District Hospital)", phone: "01954-222233", type: "Major Tertiary Center" }
    ],
    advisorTip: "PHC Gulmarg has emergency oxygen cylinders for guests feeling breathless at 8,700 ft. For severe AMS at Phase 2 (12,300 ft), immediately descend the guest to Tangmarg."
  },

  // 3. ANANTNAG (PAHALGAM)
  {
    id: "anantnag",
    district: "Anantnag (Pahalgam & South Valley)",
    region: "South Kashmir",
    keyAreas: "Pahalgam, Betaab Valley, Aru, Chandanwari, Anantnag City, Kokernag",
    dcControlRoom: "01932-222337 / 01932-222870",
    pcrPolice: "01932-222870 / +91-9596777669",
    touristPolice: "01936-243207 (Pahalgam Tourist Police)",
    trafficPolice: "01932-228712",
    chiefMedicalOfficer: "01932-222227",
    keyHospitals: [
      { name: "Sub-District Hospital (SDH) Pahalgam", phone: "01936-243224", type: "24/7 Emergency near Main Market", oxygenAvailable: true },
      { name: "Government Medical College (GMC) Anantnag", phone: "01932-222112", type: "Full Specialty & Trauma Center" },
      { name: "Emergency Hospital Batengoo", phone: "01932-225678", type: "Highway Trauma Unit" }
    ],
    advisorTip: "SDH Pahalgam is equipped with modern cardiac monitors and high-flow oxygen concentrators. Located 2 minutes from Pahalgam main taxi stand."
  },

  // 4. GANDERBAL (SONAMARG & BALTAL)
  {
    id: "ganderbal",
    district: "Ganderbal (Sonamarg & Great Lakes)",
    region: "Central-North Kashmir",
    keyAreas: "Sonamarg, Zero Point, Baltal Basecamp, Manasbal, Kheer Bhawani",
    dcControlRoom: "0194-2416478 / 0194-2416141",
    pcrPolice: "0194-2416564 / +91-9906666734",
    touristPolice: "0194-2416244 (Sonamarg Police Station)",
    trafficPolice: "0194-2416222",
    chiefMedicalOfficer: "0194-2416233",
    keyHospitals: [
      { name: "Primary Health Centre (PHC) Sonamarg", phone: "0194-2416233", type: "High-Altitude First Aid Post", oxygenAvailable: true },
      { name: "District Hospital Ganderbal", phone: "0194-2416200", type: "Full Care Center" },
      { name: "Baltal Base Camp Hospital (Seasonal)", phone: "0194-2416100", type: "Amarnath Yatra High-Altitude Hospital" }
    ],
    advisorTip: "Zero Point (Zoji La Pass - 11,575 ft) can cause instant breathlessness in elderly tourists. Keep PHC Sonamarg on speed-dial."
  },

  // 5. BUDGAM (DOODHPATHRI & YUSMARG)
  {
    id: "budgam",
    district: "Budgam (Doodhpathri, Yusmarg & Airport)",
    region: "Central Kashmir",
    keyAreas: "Doodhpathri, Yusmarg, Charar-e-Sharief, Budgam Railway Station",
    dcControlRoom: "01951-255203 / 01951-255207",
    pcrPolice: "01951-255207 / +91-9596767675",
    touristPolice: "01951-255222",
    trafficPolice: "01951-255288",
    chiefMedicalOfficer: "01951-255233",
    keyHospitals: [
      { name: "District Hospital Budgam", phone: "01951-255233", type: "Emergency & Trauma" },
      { name: "Sub-District Hospital (SDH) Chadoora", phone: "01951-240222", type: "Route Hospital to Yusmarg" },
      { name: "SDH Beerwah (En route Doodhpathri)", phone: "01951-262222", type: "Primary Emergency" }
    ],
    advisorTip: "Doodhpathri is 42 km from Srinagar. The drive passes Beerwah where SDH Beerwah provides immediate first aid."
  },

  // 6. BANDIPORA (GUREZ VALLEY & WULAR)
  {
    id: "bandipora",
    district: "Bandipora (Gurez Valley Frontier)",
    region: "North Frontier Kashmir",
    keyAreas: "Dawar (Gurez), Razdan Pass, Tulail Valley, Wular Lake",
    dcControlRoom: "01957-225278 / 01957-225333",
    pcrPolice: "01957-225278 / +91-9596767730",
    touristPolice: "01957-255222 (Dawar Gurez Post)",
    trafficPolice: "01957-225212",
    chiefMedicalOfficer: "01957-225233",
    keyHospitals: [
      { name: "Sub-District Hospital (SDH) Dawar (Gurez)", phone: "01957-255222", type: "Frontier Medical Center with Oxygen", oxygenAvailable: true },
      { name: "District Hospital Bandipora", phone: "01957-225244", type: "Base Hospital before Razdan Pass" },
      { name: "Army Medical Aid Post (Razdan Pass - 11,672 ft)", phone: "Army Checkpoint", type: "Emergency High-Altitude Rescue" }
    ],
    advisorTip: "Razdan Pass has an active Indian Army checkpoint. If a guest collapses from low oxygen on the pass, approach the Army Medical Aid post immediately."
  },

  // 7. PULWAMA (PAMPORE & AWANTIPORA)
  {
    id: "pulwama",
    district: "Pulwama (Saffron Valley)",
    region: "South Kashmir",
    keyAreas: "Pampore Kesar Fields, Awantipora Temple Ruins, AIIMS Awantipora",
    dcControlRoom: "01933-241280 / 01933-241243",
    pcrPolice: "01933-241280 / +91-9596777670",
    touristPolice: "01933-241222",
    trafficPolice: "01933-241212",
    chiefMedicalOfficer: "01933-241222",
    keyHospitals: [
      { name: "District Hospital Pulwama", phone: "01933-241222", type: "24/7 Emergency Care" },
      { name: "Sub-District Hospital (SDH) Pampore", phone: "01933-244222", type: "Highway Medical Unit" }
    ],
    advisorTip: "Located right along NH-44. Pampore SDH is just 15 minutes from Srinagar city center."
  },

  // 8. SHOPIAN (MUGHAL ROAD)
  {
    id: "shopian",
    district: "Shopian (Apple Bowl & Mughal Road)",
    region: "South Kashmir",
    keyAreas: "Shopian Town, Peer Ki Gali (11,500 ft), Hirpora Wildlife Sanctuary",
    dcControlRoom: "01933-261898 / 01933-261222",
    pcrPolice: "01933-261898 / +91-9596767688",
    touristPolice: "01933-261212",
    trafficPolice: "01933-261234",
    chiefMedicalOfficer: "01933-261224",
    keyHospitals: [
      { name: "District Hospital Shopian", phone: "01933-261224", type: "Full Care Center" }
    ],
    advisorTip: "Peer Ki Gali mountain pass is prone to sudden snowfall in autumn and winter. Check Mughal Road clearance status before dispatching vehicles."
  },

  // 9. KULGAM (AHARBAL WATERFALL)
  {
    id: "kulgam",
    district: "Kulgam (Waterfalls & Pir Panjal)",
    region: "South Kashmir",
    keyAreas: "Aharbal Falls, Qazigund Tunnel, Kulgam Town",
    dcControlRoom: "01931-260333 / 01931-260222",
    pcrPolice: "01931-260333 / +91-9596777672",
    touristPolice: "01931-260212",
    trafficPolice: "01931-260244",
    chiefMedicalOfficer: "01931-260222",
    keyHospitals: [
      { name: "District Hospital Kulgam", phone: "01931-260222", type: "24/7 Trauma Care" },
      { name: "Emergency Hospital Qazigund", phone: "01931-232222", type: "NH-44 Tunnel Gateway Medical Unit" }
    ],
    advisorTip: "Emergency Hospital Qazigund is situated right at the mouth of the Banihal-Qazigund highway tunnel."
  },

  // 10. KUPWARA (LOLAB & BANGUS VALLEYS)
  {
    id: "kupwara",
    district: "Kupwara (Lolab & Bangus)",
    region: "North Frontier Kashmir",
    keyAreas: "Lolab Valley, Bangus Alpine Meadows, Karnah, Teetwal",
    dcControlRoom: "01955-252451 / 01955-252222",
    pcrPolice: "01955-252451 / +91-9596767735",
    touristPolice: "01955-252212",
    trafficPolice: "01955-252344",
    chiefMedicalOfficer: "01955-252225",
    keyHospitals: [
      { name: "District Hospital Kupwara", phone: "01955-252225", type: "Full Facility Center" },
      { name: "SDH Sogam (Lolab Valley)", phone: "01955-256222", type: "Lolab Valley Medical Unit" }
    ],
    advisorTip: "Tourists visiting Bangus Meadows require fitness due to high altitude (10,000 ft). Advise guests to carry basic medications."
  },

  // 11. REASI (SMVD KATRA & CHENAB RAIL BRIDGE)
  {
    id: "reasi",
    district: "Reasi (Vaishno Devi & Chenab Bridge)",
    region: "Jammu Foothills",
    keyAreas: "SMVD Katra, Bhawan, Sanjichhat, Chenab Rail Arch Bridge (Bakkal), Shivkhori",
    dcControlRoom: "01991-244222 / 01991-244223",
    pcrPolice: "01991-244222 / +91-9419958744",
    touristPolice: "01991-232010 (Katra Tourist Police)",
    trafficPolice: "01991-232100",
    chiefMedicalOfficer: "01991-244225",
    keyHospitals: [
      { name: "Shri Mata Vaishno Devi Narayana Super Specialty (Kakryal)", phone: "01991-285555", type: "World-Class Tertiary Trauma & Cardiac Center", oxygenAvailable: true },
      { name: "Community Health Centre (CHC) Katra", phone: "01991-232025", type: "Pilgrim 24/7 First Aid Center" },
      { name: "Shrine Board Medical Units (Bhawan & Sanjichhat)", phone: "01991-232070", type: "High-Altitude Yatra Emergency Care" }
    ],
    advisorTip: "SMVD Narayana Hospital at Kakryal is one of North India's finest cardiac and multi-specialty hospitals with heli-pad facility."
  },

  // 12. JAMMU (WINTER CAPITAL)
  {
    id: "jammu",
    district: "Jammu (City of Temples)",
    region: "Jammu Plains",
    keyAreas: "Jammu Tawi Railway Station, Jammu Airport, Raghunath Bazaar, Bahu Fort",
    dcControlRoom: "0191-2571616 / 0191-2571912",
    pcrPolice: "0191-2542000 / 0191-2542001",
    touristPolice: "0191-2548172 (TRC Jammu Railway Station)",
    trafficPolice: "0191-2459048 / 0191-2459049",
    chiefMedicalOfficer: "0191-2547844",
    keyHospitals: [
      { name: "Government Medical College (GMC) Jammu", phone: "0191-2584290", type: "Premier Jammu Specialty Hospital" },
      { name: "Super Specialty Hospital Resham Ghar", phone: "0191-2586200", type: "Tertiary Referral Center" },
      { name: "ASCOMS Hospital Sidhra", phone: "0191-2662244", type: "Private Medical College" }
    ],
    advisorTip: "TRC Jammu counter at Jammu Tawi Railway Station operates 24/7 for tourist inquiries and verified cab allocations."
  },

  // 13. UDHAMPUR (PATNITOP & CHENANI)
  {
    id: "udhampur",
    district: "Udhampur (Patnitop & Northern Command)",
    region: "Jammu Hills",
    keyAreas: "Patnitop, Sanasar, Chenani-Nashri Tunnel, Udhampur Railway Station (MCTM)",
    dcControlRoom: "01992-276915 / 01992-272222",
    pcrPolice: "01992-276915 / +91-9419163777",
    touristPolice: "01992-288222 (Patnitop Police Post)",
    trafficPolice: "01992-270222",
    chiefMedicalOfficer: "01992-270244",
    keyHospitals: [
      { name: "District Hospital Udhampur", phone: "01992-270222", type: "Major Regional Care Hospital" },
      { name: "Primary Health Centre (PHC) Kud / Patnitop", phone: "01992-288224", type: "Hill Station Medical Unit" }
    ],
    advisorTip: "PHC Kud (5 km from Patnitop) is the primary emergency clinic for guests staying at Patnitop hotels."
  },

  // 14. RAMBAN (BANIHAL & NH-44 HIGHWAY)
  {
    id: "ramban",
    district: "Ramban (NH-44 Highway & Banihal)",
    region: "Mountain Highway Sector",
    keyAreas: "Banihal Railway Station, Ramban Town, Mehar/Panthyal Landslide Zones",
    dcControlRoom: "01998-266710 / 01998-266789",
    pcrPolice: "01998-266710 / +91-9906666735",
    touristPolice: "01998-255222",
    trafficPolice: "01998-266788 (NH-44 Highway Control)",
    chiefMedicalOfficer: "01998-266722",
    keyHospitals: [
      { name: "District Hospital Ramban", phone: "01998-266722", type: "Highway Trauma Unit" },
      { name: "Emergency Hospital Banihal", phone: "01998-255224", type: "Banihal Rail & Road Emergency" }
    ],
    advisorTip: "CRITICAL: When NH-44 highway shuts down due to Ramban landslides, the Banihal Railway Station train is the only way to cross into Kashmir."
  },

  // 15. DODA (BHADARWAH)
  {
    id: "doda",
    district: "Doda (Mini Kashmir / Bhadarwah)",
    region: "Chenab Valley",
    keyAreas: "Bhadarwah Valley, Jai Valley, Doda Town, Padri Pass (10,500 ft)",
    dcControlRoom: "01996-233530 / 01996-233400",
    pcrPolice: "01996-233530 / +91-9419163888",
    touristPolice: "01996-244222",
    trafficPolice: "01996-233522",
    chiefMedicalOfficer: "01996-233524",
    keyHospitals: [
      { name: "GMC Doda (District Hospital)", phone: "01996-233524", type: "Full Specialty Center" },
      { name: "Sub-District Hospital (SDH) Bhadarwah", phone: "01996-244224", type: "Valley Medical Unit" }
    ],
    advisorTip: "Padri Pass (connecting Bhadarwah to Chamba HP) reaches 10,500 ft; advise warm windproof jackets."
  },

  // 16. KISHTWAR (SINTHAN TOP GATEWAY)
  {
    id: "kishtwar",
    district: "Kishtwar (Saffron & High Passes)",
    region: "Chenab Valley",
    keyAreas: "Kishtwar Town, Sinthan Top (12,500 ft), Paddar Sapphire Mines",
    dcControlRoom: "01995-259555 / 01995-259222",
    pcrPolice: "01995-259555 / +91-9419163999",
    touristPolice: "01995-259212",
    trafficPolice: "01995-259344",
    chiefMedicalOfficer: "01995-259225",
    keyHospitals: [
      { name: "District Hospital Kishtwar", phone: "01995-259225", type: "24/7 Regional Center" }
    ],
    advisorTip: "Sinthan Top (12,500 ft) is open only May–October. High wind chill and zero commercial shops at the summit."
  },

  // 17. POONCH
  {
    id: "poonch",
    district: "Poonch (Border & Pir Panjal)",
    region: "Pir Panjal West",
    keyAreas: "Poonch Fort, Mandi, Buddha Amarnath, Mughal Road terminus",
    dcControlRoom: "01965-220256 / 01965-220333",
    pcrPolice: "01965-220256",
    touristPolice: "01965-220212",
    trafficPolice: "01965-220244",
    chiefMedicalOfficer: "01965-220224",
    keyHospitals: [
      { name: "District Hospital Poonch", phone: "01965-220224", type: "Full Care Center" }
    ],
    advisorTip: "Buddha Amarnath is a major Hindu pilgrimage center; requires advance registration during Shravan."
  },

  // 18. RAJOURI
  {
    id: "rajouri",
    district: "Rajouri (Foothills & Mughal Route)",
    region: "Pir Panjal Foothills",
    keyAreas: "Rajouri Town, Thanamandi, Chingus Fort, Dehra Ki Gali",
    dcControlRoom: "01962-262507 / 01962-262222",
    pcrPolice: "01962-262507",
    touristPolice: "01962-262212",
    trafficPolice: "01962-262244",
    chiefMedicalOfficer: "01962-262225",
    keyHospitals: [
      { name: "GMC Rajouri (District Hospital)", phone: "01962-262225", type: "Tertiary Center" }
    ],
    advisorTip: "Chingus Fort holds the preserved entrails of Mughal Emperor Jahangir who passed away here en route to Lahore."
  },

  // 19. KATHUA (GATEWAY OF J&K)
  {
    id: "kathua",
    district: "Kathua (Punjab Border Gateway)",
    region: "Jammu Border",
    keyAreas: "Lakhanpur Toll Plaza, Bani, Sarthal, Basohli (Ranjit Sagar Dam)",
    dcControlRoom: "01922-234320 / 01922-234222",
    pcrPolice: "01922-234320",
    touristPolice: "01922-234212",
    trafficPolice: "01922-234244",
    chiefMedicalOfficer: "01922-234225",
    keyHospitals: [
      { name: "GMC Kathua", phone: "01922-234225", type: "Full Care Hospital" }
    ],
    advisorTip: "Lakhanpur is the state entry gate where inter-state commercial tourist taxis pay passenger tax."
  },

  // 20. SAMBA
  {
    id: "samba",
    district: "Samba (Industrial & Fort Corridor)",
    region: "Jammu Border",
    keyAreas: "Samba Fort, Mansar Lake, Purmandal Temple",
    dcControlRoom: "01923-243229 / 01923-243222",
    pcrPolice: "01923-243229",
    touristPolice: "01923-243212",
    trafficPolice: "01923-243244",
    chiefMedicalOfficer: "01923-243224",
    keyHospitals: [
      { name: "District Hospital Samba", phone: "01923-243224", type: "24/7 Care" }
    ],
    advisorTip: "Mansar Lake is a popular family recreation lake with boating, fish feeding, and quiet pine woods."
  }
];

export const altitudeSicknessMasterGuide = {
  title: "High-Altitude Sickness (AMS) Protocol & Prevention SOP",
  altitudeRiskTiers: [
    {
      spot: "Srinagar & Dal Lake",
      altitude: "1,585 m (5,200 ft)",
      riskLevel: "Low / Normal",
      symptomsExpected: "None. Perfect baseline acclimatization point for 99% of travelers."
    },
    {
      spot: "Pahalgam Valley Floor",
      altitude: "2,130 m (7,200 ft)",
      riskLevel: "Low to Mild",
      symptomsExpected: "Mild chill, slightly faster breathing on fast uphill walking. Normal for healthy travelers."
    },
    {
      spot: "Gulmarg Meadow (Bowl)",
      altitude: "2,650 m (8,690 ft)",
      riskLevel: "Mild",
      symptomsExpected: "Cool mountain air, occasional mild head heaviness in elderly guests."
    },
    {
      spot: "Gulmarg Phase 1 (Kongdoori)",
      altitude: "3,050 m (10,000 ft)",
      riskLevel: "Moderate",
      symptomsExpected: "Noticeable drop in air pressure. Shortness of breath when climbing stairs or walking in snow."
    },
    {
      spot: "Sonamarg Zero Point / Zoji La Pass",
      altitude: "3,528 m (11,575 ft)",
      riskLevel: "High Risk",
      symptomsExpected: "Cold howling winds, thin air. High risk of dizziness, nausea, and headache in senior citizens and kids."
    },
    {
      spot: "Razdan Pass (Gurez Route)",
      altitude: "3,558 m (11,672 ft)",
      riskLevel: "High Risk",
      symptomsExpected: "Strong winds and sub-zero temperatures. Keep stopovers limited to 15-20 minutes."
    },
    {
      spot: "Gulmarg Phase 2 (Apharwat Peak)",
      altitude: "3,747 m (12,293 ft)",
      riskLevel: "VERY HIGH RISK",
      symptomsExpected: "Acute Mountain Sickness trigger zone! Rapid heartbeat, breathlessness, dizziness, throbbing frontal headache. 15–20% of tourists experience discomfort."
    },
    {
      spot: "Sinthan Top Pass",
      altitude: "3,810 m (12,500 ft)",
      riskLevel: "VERY HIGH RISK",
      symptomsExpected: "Exposed mountain pass with thin oxygen. Stay under 30 minutes."
    }
  ],
  symptomStages: [
    {
      stage: "Stage 1: Mild AMS (Common)",
      symptoms: ["Throbbing headache", "Mild dizziness / light-headedness", "Fatigue after a short walk", "Loss of appetite", "Mild nausea"],
      actionRequired: "Do NOT climb higher. Sit down in a warm heated cafe. Sip warm ginger water or Kahwa. Rest for 30 minutes."
    },
    {
      stage: "Stage 2: Moderate AMS (Warning)",
      symptoms: ["Severe persistent headache not cured by Paracetamol", "Repeated vomiting", "Shortness of breath even when sitting still", "Feeling unsteady on feet"],
      actionRequired: "IMMEDIATE DESCENT. Take Gondola down to Phase 1 or Gulmarg base. Administer portable oxygen."
    },
    {
      stage: "Stage 3: Severe AMS / HAPE (Medical Emergency)",
      symptoms: ["Gurgling chest sound / persistent wet cough with pink frothy phlegm", "Blue or gray lips and fingernails (cyanosis)", "Confusion, hallucinations, inability to walk in a straight line"],
      actionRequired: "EMERGENCY EVACUATION. Rush patient to SDH Tangmarg or SKIMS Soura immediately. Continuously administer medical oxygen at 4-6 L/min."
    }
  ],
  preventionRulesForAdvisors: [
    "Golden Rule #1: Never book Gulmarg Phase 2 Gondola on Day 1 of arrival! Let guests acclimatize in Srinagar (5,200 ft) for at least 24 hours.",
    "Golden Rule #2: Aggressive Hydration — Advise guests to drink 3 to 4 liters of fluids (warm water, Kahwa, soups, ORS). Dehydration speeds up AMS by 3x.",
    "Golden Rule #3: The 15-Minute Kongdoori Buffer — When ascending Gulmarg, tell guests to sit at Phase 1 (Kongdoori) for 15 minutes before boarding the Phase 2 cable car.",
    "Golden Rule #4: Medical Consultation for Diamox (Acetazolamide) — For guests over 55 or those with mild asthma, advise consulting their family doctor for Diamox (125mg–250mg) taken 24h prior.",
    "Golden Rule #5: Zero Alcohol & Smoking — Alcohol suppresses respiratory drive and drastically reduces blood oxygen saturation at high altitudes.",
    "Golden Rule #6: The Golden Remedy: DESCENT IS THE CURE — Never argue with mountain sickness. Descending just 1,500–2,000 feet resolves 90% of acute symptoms."
  ]
};

export const medicalOxygenVendorsSrinagar = [
  {
    name: "Valley Oxygen Healthcare & Emergency Delivery",
    location: "Karan Nagar / Dalgate, Srinagar",
    phone: "+91-9419012345 / 0194-2501122",
    services: "24/7 Door-to-Hotel Delivery of 10L & 47L Oxygen Cylinders and Portable Concentrators",
    approxTariff: "Cylinder Rental: ₹500 - ₹800/day + refundable security deposit",
    portableCanisters: "Mini Oxy99 aerosol cans available for ₹650 (easy to carry in handbag to Gulmarg Phase 2)"
  },
  {
    name: "Kashmir Medical Gas & Equipment Suppliers",
    location: "Batamaloo / Soura, Srinagar",
    phone: "+91-9906543210 / 0194-2490088",
    services: "Emergency Oxygen Cylinders for tourist cabs traveling to Gurez, Sonamarg, and Gulmarg",
    approxTariff: "Portable 5L Kit with regulator & mask: ₹600/day",
    portableCanisters: "Medical Grade Oxygen Concentrators (5L & 10L output) for rent: ₹1,500/day"
  },
  {
    name: "MediLife Oxygen Services & Surgical Solutions",
    location: "Residency Road / Lal Chowk, Srinagar",
    phone: "+91-9419789012",
    services: "Quick emergency response for Houseboats on Dal Lake and Nigeen Lake",
    approxTariff: "Direct Shikara delivery of small cylinders to houseboats within 30 minutes"
  }
];

export const emergencyCrisisSOPs = {
  lostItemInCab: [
    "Step 1: Check the Northern Shoveller Driver Duty Slip for the assigned driver's full name, phone number, and vehicle registration number (e.g., JK01AB1234).",
    "Step 2: Call the driver immediately and ask them to halt and inspect the back seat and boot.",
    "Step 3: If unreachable, call Northern Shoveller Fleet Operations Manager immediately.",
    "Step 4: If cab was an external union taxi (e.g. in Pahalgam or Sonamarg), contact the local Tourist Police Station with the cab union slip number."
  ],
  roadBlockadeLandslide: [
    "Step 1: Verify exact blockage point with Traffic Police Control Room (0194-2450022).",
    "Step 2: If Ramban/Banihal is blocked, do NOT let clients wait in stranded cars on the highway. Direct them to nearby hotel/guest house in Banihal, Patnitop, or Katra.",
    "Step 3: If travel is urgent, switch client to the USBRL train from Banihal to Srinagar which bypasses the road blockage entirely."
  ],
  winterFlightCancellation: [
    "Step 1: Check runway visibility status with Srinagar Airport Authority (0194-2303000).",
    "Step 2: Inform hotel to extend client checkout at pre-negotiated distress/emergency rate.",
    "Step 3: If flights remain canceled for 48 hours, offer clients the scenic rail transfer: Train from Srinagar to Banihal/Katra + Vande Bharat to Delhi."
  ]
};

export const emergencyWhatsAppTemplates = [
  {
    id: "medical_sos_alert",
    title: "Medical SOS Alert (To Fleet Manager & Police)",
    snippet: `🚨 *EMERGENCY MEDICAL SOS ALERT - NORTHERN SHOVELLER* 🚨

📍 *Location:* [Current Location / Landmark]
👤 *Guest Name:* [Client Name] (Age: [Age])
📞 *Guest Phone:* [Client Phone]
🚗 *Vehicle Reg:* [Cab Number] (Driver: [Driver Name] - [Driver Phone])
🏨 *Hotel Name:* [Hotel Name]

⚠️ *Medical Condition:* Guest is feeling severe breathlessness / Acute Mountain Sickness / Chest pain.
🏥 *Action Taken:* Vehicle heading to [Nearest Hospital Name / SDH Tangmarg / SKIMS].

Requesting immediate emergency standby and doctor coordination!`
  },
  {
    id: "lost_luggage_alert",
    title: "Lost Property in Cab Alert (To Tourist Police & Union)",
    snippet: `⚠️ *LOST PROPERTY IN CAB REPORT - TOURIST POLICE* ⚠️

Namaste Officer, 

A tourist has accidentally left their property in a commercial tourist cab:
• *Guest Name:* [Client Name]
• *Item Description:* [Bag / Phone / Wallet / Documents]
• *Cab Registration:* [Cab Number]
• *Driver Name & Phone:* [Driver Name] ([Driver Phone])
• *Journey Route:* [Pickup Point] ➔ [Drop Point] at [Time]

Kindly assist in tracing the vehicle and securing the passenger's belongings. Thank you.`
  },
  {
    id: "ams_reassurance_advice",
    title: "AMS Precaution & High-Altitude Advice to Client",
    snippet: `Dear *[Client Name]*, 

As you ascend to *Gulmarg Phase 2 (Apharwat Peak - 12,300 ft)* or *Sonamarg Zero Point*, please remember these 4 safety rules for a comfortable journey: 🏔️❄️

1. 💧 *Drink Plenty of Fluids:* Sip warm water or Kashmiri Kahwa. Dehydration is the #1 cause of mountain headaches.
2. ⏱️ *Take it Slow:* Rest for 15 minutes at Phase 1 (Kongdoori) before taking the Phase 2 cable car. Walk slowly and take deep breaths.
3. ☕ *Avoid Cold Aerated Drinks & Alcohol:* They reduce blood oxygen levels in thin mountain air.
4. 🩺 *If You Feel Dizzy:* Tell our driver or the Gondola staff immediately. Descending just 1,000 feet cures 90% of mountain heaviness instantly!

Our driver has an emergency first-aid kit in the vehicle. Have a magnificent and safe mountain adventure!`
  }
];
