export const hotelTierRates = {
  standard: {
    id: "standard",
    name: "Standard (2-Star / Budget)",
    badge: "Budget Friendly",
    desc: "Clean verified budget hotels with basic amenities, warm water & heaters.",
    rates: {
      srinagar: 2400,
      gulmarg: 3200,
      pahalgam: 2800,
      sonamarg: 2600,
      houseboat: 3200,
      katra: 2000,
      patnitop: 2400,
      doodhpathri: 2600,
      gurez: 2800
    }
  },
  deluxe: {
    id: "deluxe",
    name: "3-Star Deluxe (Most Popular)",
    badge: "Top Bestseller",
    desc: "Quality boutique hotels with mountain/lake view, power backup, central heating & buffet dining.",
    rates: {
      srinagar: 3800,
      gulmarg: 5200,
      pahalgam: 4400,
      sonamarg: 4000,
      houseboat: 4500,
      katra: 3000,
      patnitop: 3600,
      doodhpathri: 3800,
      gurez: 4200
    }
  },
  super_deluxe: {
    id: "super_deluxe",
    name: "4-Star Super Deluxe (Premium)",
    badge: "Executive Comfort",
    desc: "Upscale 4-star properties, luxury interiors, electric bed-warmers, lawn gardens & multi-cuisine restaurants.",
    rates: {
      srinagar: 6500,
      gulmarg: 9500,
      pahalgam: 7500,
      sonamarg: 6800,
      houseboat: 6500,
      katra: 4800,
      patnitop: 5500,
      doodhpathri: 6000,
      gurez: 6500
    }
  },
  luxury: {
    id: "luxury",
    name: "5-Star Luxury (Ultra Premium)",
    badge: "VIP & Honeymoon",
    desc: "Top luxury resorts (Khyber, Vivanta, Radisson, Nedous), heated indoor pools, fine dining, world-class spas.",
    rates: {
      srinagar: 18000,
      gulmarg: 32000,
      pahalgam: 22000,
      sonamarg: 16000,
      houseboat: 12000,
      katra: 8500,
      patnitop: 10500,
      doodhpathri: 15000,
      gurez: 18000
    }
  }
};

export const vehicleTypes = [
  {
    id: "sedan",
    name: "Sedan (Swift Dzire / Toyota Etios)",
    maxPax: 3,
    dailyRate: 2800,
    tag: "Economy",
    bestFor: "Couples, Honeymooners, Solo (Max 3 Pax + 2 Bags)"
  },
  {
    id: "suv_ertiga",
    name: "MUV / SUV (Maruti Ertiga / Triber)",
    maxPax: 5,
    dailyRate: 3600,
    tag: "Family Favorite",
    bestFor: "Small Families or 4 Adults with luggage"
  },
  {
    id: "suv_crysta",
    name: "Luxury SUV (Toyota Innova Crysta)",
    maxPax: 6,
    dailyRate: 4600,
    tag: "Executive Comfort",
    bestFor: "Families & Premium Clients seeking maximum legroom & comfort"
  },
  {
    id: "tempo",
    name: "Tempo Traveller (12 to 17 Seater)",
    maxPax: 15,
    dailyRate: 7200,
    tag: "Group Travel",
    bestFor: "Joint Families, Corporate Groups, GIT Departures"
  },
  {
    id: "urbania",
    name: "Luxury Force Urbania (10 to 14 Seater)",
    maxPax: 14,
    dailyRate: 9500,
    tag: "VIP Luxury Coach",
    bestFor: "Ultra-luxury VIP groups, corporate heads, panoramic reclining seats"
  }
];

export const unionAddons = [
  {
    id: "pahalgam_abc",
    name: "Pahalgam Local Taxi Union (Aru, Betaab & Chandanwari)",
    costPerVehicle: 2400,
    category: "Taxi Union",
    desc: "Outside cabs not permitted for internal ABC tour. Local Pahalgam union vehicle required."
  },
  {
    id: "sonamarg_zero",
    name: "Sonamarg Zero Point & Zoji La Pass Local Union Cab",
    costPerVehicle: 4200,
    category: "Taxi Union",
    desc: "High-altitude border pass sightseeing. Local union 4x4 or Tavera required."
  },
  {
    id: "gulmarg_snow_chains",
    name: "Gulmarg Winter Snow Chain 4x4 Vehicle (Dec to Feb)",
    costPerVehicle: 2000,
    category: "Winter Safety",
    desc: "Tangmarg to Gulmarg ascent during heavy snowfall. Police mandates chain-fitted 4x4."
  },
  {
    id: "shikara_ride",
    name: "Dal Lake Private Sunset Shikara Ride (1 Hour)",
    costPerVehicle: 800,
    category: "Experience",
    desc: "Covers Char Chinar, Nehru Park, floating gardens. Seats up to 4 adults per Shikara."
  },
  {
    id: "gondola_phase1",
    name: "Gulmarg Gondola Phase 1 Cable Car Tickets (Kongdoori - 8,530 ft)",
    costPerPerson: 810,
    category: "Activities",
    desc: "Official J&K Cable Car Corporation rate. High demand, booked via jammukashmircablecar.com."
  },
  {
    id: "gondola_phase2",
    name: "Gulmarg Gondola Phase 2 Cable Car Tickets (Apharwat - 12,293 ft)",
    costPerPerson: 1010,
    category: "Activities",
    desc: "High-altitude snow bowl. Subject to clear weather and early online booking."
  },
  {
    id: "honeymoon_inclusions",
    name: "Honeymoon Special Kit (Flower Bed, Candlelight Dinner, Badam Kahwa & Cake)",
    costFlat: 3500,
    category: "Honeymoon",
    desc: "Romantic room decoration in Gulmarg/Houseboat + anniversary/honeymoon celebration cake."
  }
];

export const mealPlanModifiers = {
  ep: { id: "ep", name: "EP (European Plan - Room Only)", costPerPaxPerNight: -500 },
  cp: { id: "cp", name: "CP (Continental Plan - Breakfast Only)", costPerPaxPerNight: -250 },
  map: { id: "map", name: "MAP (Breakfast + Dinner) - Recommended", costPerPaxPerNight: 0 },
  ap: { id: "ap", name: "AP (American Plan - Breakfast + Lunch + Dinner)", costPerPaxPerNight: 450 }
};

// 1-Click Itinerary Presets for Instant Automatic Costing
export const costingPresets = [
  {
    id: "jewels_5n6d",
    name: "5N/6D Jewels of Kashmir",
    badge: "Bestseller #1",
    tagline: "The gold-standard classic: Srinagar, Gulmarg, Pahalgam & Dal Lake Houseboat",
    pax: 2,
    hotelTier: "deluxe",
    mealPlan: "map",
    vehicleId: "suv_ertiga",
    nights: {
      srinagar: 2,
      gulmarg: 1,
      pahalgam: 1,
      sonamarg: 0,
      houseboat: 1,
      katra: 0,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 0
    },
    addons: {
      pahalgam_abc: true,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: false,
      gondola_phase2: false,
      honeymoon_inclusions: false
    },
    markupType: "fixed",
    markupValue: 3000
  },
  {
    id: "quick_3n4d",
    name: "3N/4D Quick Kashmir Escape",
    badge: "Weekend Special",
    tagline: "High-velocity short holiday: Dal Lake, Mughal Gardens & day trip to Gulmarg",
    pax: 2,
    hotelTier: "deluxe",
    mealPlan: "map",
    vehicleId: "sedan",
    nights: {
      srinagar: 2,
      gulmarg: 0,
      pahalgam: 0,
      sonamarg: 0,
      houseboat: 1,
      katra: 0,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 0
    },
    addons: {
      pahalgam_abc: false,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: true,
      gondola_phase2: false,
      honeymoon_inclusions: false
    },
    markupType: "fixed",
    markupValue: 2000
  },
  {
    id: "grand_6n7d",
    name: "6N/7D Grand Kashmir & Doodhpathri",
    badge: "Family Favorite",
    tagline: "Comprehensive leisure tour with scenic meadows of Doodhpathri and 2 nights in Pahalgam",
    pax: 4,
    hotelTier: "deluxe",
    mealPlan: "map",
    vehicleId: "suv_crysta",
    nights: {
      srinagar: 2,
      gulmarg: 1,
      pahalgam: 2,
      sonamarg: 0,
      houseboat: 1,
      katra: 0,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 0
    },
    addons: {
      pahalgam_abc: true,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: false,
      gondola_phase2: false,
      honeymoon_inclusions: false
    },
    markupType: "fixed",
    markupValue: 3500
  },
  {
    id: "honeymoon_5n6d",
    name: "5N/6D Kashmir Honeymoon Royale",
    badge: "Romantic Luxury",
    tagline: "Premium stays, private sunset Shikara, flower bed decor, candlelight dinner & Innova Crysta",
    pax: 2,
    hotelTier: "super_deluxe",
    mealPlan: "map",
    vehicleId: "suv_crysta",
    nights: {
      srinagar: 1,
      gulmarg: 2,
      pahalgam: 1,
      sonamarg: 0,
      houseboat: 1,
      katra: 0,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 0
    },
    addons: {
      pahalgam_abc: true,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: true,
      gondola_phase2: true,
      honeymoon_inclusions: true
    },
    markupType: "fixed",
    markupValue: 5000
  },
  {
    id: "divine_7n8d",
    name: "7N/8D Holy Vaishno Devi + Kashmir Combo",
    badge: "Pilgrimage + Leisure",
    tagline: "Spiritual Darshan at Katra combined with full Kashmir valley scenic circuit",
    pax: 4,
    hotelTier: "deluxe",
    mealPlan: "map",
    vehicleId: "suv_ertiga",
    nights: {
      srinagar: 2,
      gulmarg: 1,
      pahalgam: 1,
      sonamarg: 0,
      houseboat: 1,
      katra: 2,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 0
    },
    addons: {
      pahalgam_abc: true,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: false,
      gondola_phase2: false,
      honeymoon_inclusions: false
    },
    markupType: "fixed",
    markupValue: 3200
  },
  {
    id: "gurez_5n6d",
    name: "5N/6D Offbeat Gurez & Frontier Kashmir",
    badge: "Adventure & Peace",
    tagline: "Cross Razdan Pass to Dawar, Habba Khatoon peak, Kishanganga river & pristine valleys",
    pax: 4,
    hotelTier: "standard",
    mealPlan: "map",
    vehicleId: "suv_ertiga",
    nights: {
      srinagar: 2,
      gulmarg: 0,
      pahalgam: 0,
      sonamarg: 0,
      houseboat: 1,
      katra: 0,
      patnitop: 0,
      doodhpathri: 0,
      gurez: 2
    },
    addons: {
      pahalgam_abc: false,
      shikara_ride: true,
      sonamarg_zero: false,
      gulmarg_snow_chains: false,
      gondola_phase1: false,
      gondola_phase2: false,
      honeymoon_inclusions: false
    },
    markupType: "fixed",
    markupValue: 3000
  }
];
