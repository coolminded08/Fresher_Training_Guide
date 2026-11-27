export const hotelTierRates = {
  standard: {
    name: "Standard (2-Star / Budget)",
    desc: "Clean verified budget hotels with basic amenities, warm water & heaters.",
    rates: {
      srinagar: 2400,
      gulmarg: 3200,
      pahalgam: 2800,
      sonamarg: 2600,
      houseboat: 3200,
      katra: 2000,
      patnitop: 2400
    }
  },
  deluxe: {
    name: "3-Star Deluxe (Most Popular)",
    desc: "Quality boutique hotels with mountain/lake view, power backup, central heating & buffet dining.",
    rates: {
      srinagar: 3800,
      gulmarg: 5200,
      pahalgam: 4400,
      sonamarg: 4000,
      houseboat: 4500,
      katra: 3000,
      patnitop: 3600
    }
  },
  super_deluxe: {
    name: "4-Star Super Deluxe (Premium)",
    desc: "Upscale 4-star properties, luxury interiors, electric bed-warmers, lawn gardens & multi-cuisine restaurants.",
    rates: {
      srinagar: 6500,
      gulmarg: 9500,
      pahalgam: 7500,
      sonamarg: 6800,
      houseboat: 6500,
      katra: 4800,
      patnitop: 5500
    }
  },
  luxury: {
    name: "5-Star Luxury (Ultra Premium)",
    desc: "Top luxury resorts (Khyber, Vivanta, Radisson, Nedous), heated indoor pools, fine dining, world-class spas.",
    rates: {
      srinagar: 18000,
      gulmarg: 32000,
      pahalgam: 22000,
      sonamarg: 16000,
      houseboat: 12000,
      katra: 8500,
      patnitop: 10500
    }
  }
};

export const vehicleTypes = [
  {
    id: "sedan",
    name: "Sedan (Swift Dzire / Toyota Etios)",
    maxPax: 3,
    dailyRate: 2800,
    bestFor: "Couples, Honeymooners, Solo (Max 3 Pax + 2 Bags)"
  },
  {
    id: "suv_ertiga",
    name: "MUV / SUV (Maruti Ertiga / Scorpio)",
    maxPax: 5,
    dailyRate: 3600,
    bestFor: "Small Families or 4 Adults with luggage"
  },
  {
    id: "suv_crysta",
    name: "Luxury SUV (Toyota Innova Crysta)",
    maxPax: 6,
    dailyRate: 4600,
    bestFor: "Families & Premium Clients seeking maximum legroom & comfort"
  },
  {
    id: "tempo",
    name: "Tempo Traveller (12 to 17 Seater)",
    maxPax: 14,
    dailyRate: 7200,
    bestFor: "Joint Families, Corporate Groups, GIT Departures"
  }
];

export const unionAddons = [
  {
    id: "pahalgam_abc",
    name: "Pahalgam Local Taxi Union (Aru, Betaab & Chandanwari)",
    costPerVehicle: 2400,
    desc: "Outside cabs not permitted for internal ABC tour. Local Pahalgam union vehicle required."
  },
  {
    id: "sonamarg_zero",
    name: "Sonamarg Zero Point & Zoji La Pass Local Union Cab",
    costPerVehicle: 4200,
    desc: "High-altitude border pass sightseeing. Local union 4x4 or Tavera required."
  },
  {
    id: "gulmarg_snow_chains",
    name: "Gulmarg Winter Snow Chain 4x4 Vehicle (Dec to Feb)",
    costPerVehicle: 2000,
    desc: "Tangmarg to Gulmarg ascent during heavy snowfall. Police mandates chain-fitted 4x4."
  },
  {
    id: "shikara_ride",
    name: "Dal Lake Private Sunset Shikara Ride (1 Hour)",
    costPerVehicle: 800,
    desc: "Covers Char Chinar, Nehru Park, floating gardens. Seats up to 4 adults per Shikara."
  }
];

export const mealPlanModifiers = {
  cp: { name: "CP (Continental Plan - Breakfast Only)", costPerPaxPerNight: -300 },
  map: { name: "MAP (Modified American Plan - Breakfast + Dinner)", costPerPaxPerNight: 0 },
  ap: { name: "AP (American Plan - All 3 Meals)", costPerPaxPerNight: 400 }
};
