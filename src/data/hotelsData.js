export const hospitalityConcepts = {
  hotel: {
    term: "Hotel",
    definition: "A commercial establishment providing lodging, meals, and other guest services on a short-term basis. In Kashmir, hotels range from family-run 2-star properties to high-end 5-star international chains.",
    keyTrait: "Standardized room inventory, front desk reception, in-house restaurant, and daily housekeeping."
  },
  property: {
    term: "Property",
    definition: "An umbrella industry term used by travel agents and hoteliers referring to any commercial lodging establishment — whether it is a hotel, luxury resort, floating houseboat, hillside cottage, or luxury tented camp.",
    keyTrait: "Used in business communication: e.g. 'We have contracted 10 verified properties across Pahalgam and Gulmarg.'"
  },
  resort: {
    term: "Resort",
    definition: "A full-service hospitality destination that provides not just a room, but expansive recreational grounds, mountain gardens, spa facilities, heated pools, and indoor entertainment. In Kashmir, resorts dominate scenic hill spots like Gulmarg and Pahalgam.",
    keyTrait: "Sprawling landscaped lawns, panoramic mountain/river frontage, wellness spa, and secluded leisure ambiance."
  },
  boutiqueStay: {
    term: "Boutique Stay / Heritage Hotel",
    definition: "Small, intimate properties (typically 8 to 25 rooms) featuring distinctive architectural character, personalized concierge service, and customized cultural decor (e.g. traditional Kashmiri Khatamband wood ceilings and hand-knotted silk rugs).",
    keyTrait: "High aesthetic appeal, unique personality, premium tariffs, and tranquil privacy."
  },
  houseboat: {
    term: "Deluxe Heritage Houseboat",
    definition: "Kashmir's world-famous floating palaces anchored along Dal Lake and Nigeen Lake. Handcrafted entirely from fragrant Himalayan cedar wood (Deodar), featuring carved wooden verandahs, crystal chandeliers, royal dining halls, and a dedicated butler/cook (Khansama).",
    keyTrait: "A once-in-a-lifetime heritage experience. Accessed exclusively by private Shikara boats."
  },
  category: {
    term: "Category / Tier",
    definition: "The classification tier assigned to a property based on room dimensions, heating infrastructure, dining facilities, service standards, and price points (e.g. 3-Star Deluxe, 4-Star Super Deluxe, 5-Star Luxury).",
    keyTrait: "Allows travel advisors to match client budgets and expectations accurately."
  }
};

export const starTiersBreakdown = [
  {
    tier: "3-Star Deluxe (Standard Comfort)",
    badge: "Budget & Value Bestseller",
    roomSize: "120 – 160 sq ft",
    heatingSystem: "Electric bed blankets, oil radiators, or room blowers in winter",
    bathroom: "Attached private bathroom with 24/7 running hot water geysers",
    dining: "In-house multi-cuisine restaurant serving buffet breakfast and dinner (MAP)",
    bestFor: "Budget-minded families, group tours, first-time tourists",
    whatToVerify: "Ask hotel whether heating is 24 hours, confirm location (central town vs outer highway), verify Wi-Fi and power generator backup."
  },
  {
    tier: "4-Star Super Deluxe (Superior Premium)",
    badge: "Premium Family & Couple Choice",
    roomSize: "180 – 240 sq ft",
    heatingSystem: "Centralized boiler radiator heating or high-capacity hot/cold ACs",
    bathroom: "Modern premium fixtures, luxury toiletries, glass shower partitions",
    dining: "Lavish multi-cuisine restaurant, 24-hour room service, live Kashmiri Kahwa counter",
    bestFor: "Honeymoon couples, families seeking superior comfort, corporate executives",
    whatToVerify: "Confirm if valley/river view room is allocated; verify lift/elevator availability for elderly parents."
  },
  {
    tier: "5-Star Luxury (Ultra-Premium)",
    badge: "Executive VIP Luxury",
    roomSize: "260 – 400+ sq ft with dedicated foyer",
    heatingSystem: "Centralized HVAC climate control, heated bathroom flooring",
    bathroom: "Soaking bathtubs, premium rain showers, luxury organic toiletries, plush bathrobes",
    dining: "Multiple gourmet restaurants, fine dining, 24-hour in-room dining, lounge cafe",
    amenities: "Heated indoor glass-walled swimming pools, luxury wellness spa, gymnasium, private concierge",
    bestFor: "High-net-worth individuals, luxury honeymooners, VIP delegations, celebrities",
    whatToVerify: "Check peak winter snowfall accessibility, verify spa booking slots, and check strict cancellation policies."
  },
  {
    tier: "Deluxe Heritage Houseboat",
    badge: "Authentic Kashmir Icon",
    roomSize: "140 – 200 sq ft cedar-wood cabins with attached tiled baths",
    heatingSystem: "Traditional Bukhari wood stoves (in winter) and electric bed warmers",
    dining: "Home-style freshly prepared Kashmiri and Indian buffet meals served in royal cedar dining hall",
    locationCompare: "Dal Lake: Lively, bustling, colorful Shikara markets. Nigeen Lake: Quiet, peaceful, serene reflections, premium boutique boats.",
    bestFor: "Every traveler visiting Kashmir (must include at least 1 Night stay)",
    whatToVerify: "Verify whether Shikara crossing is complimentary, confirm power backup, and verify 24/7 hot water supply."
  }
];

export const verifiedHotelsDatabase = {
  srinagar: [
    {
      id: "lalit_srinagar",
      name: "The Lalit Grand Palace",
      tier: "5-Star Luxury Heritage",
      location: "Gupkar Road (Overlooking Dal Lake)",
      totalRooms: 112,
      priceRange: "₹24,000 – ₹45,000 / night",
      amenities: ["Historic Royal Palace", "Indoor Heated Pool", "Sprawling Chinar Lawns", "Rejuve Luxury Spa", "Central Heating"],
      overview: "Built in 1910 by Maharaja Pratap Singh and former residence of Maharaja Hari Singh. Spans majestic manicured gardens with centuries-old Chinar trees overlooking Dal Lake.",
      advisorTip: "The ultimate royal heritage choice. Pitch to high-spending luxury couples and VIP guests."
    },
    {
      id: "vivanta_srinagar",
      name: "Vivanta Dal View by Taj",
      tier: "5-Star Luxury",
      location: "Kralsangri Hill (Top of Boulevard)",
      totalRooms: 84,
      priceRange: "₹22,000 – ₹40,000 / night",
      amenities: ["Panoramic Dal Lake Valley View", "Infinity Pool", "Multi-cuisine Fine Dining", "Private Balconies", "Central HVAC"],
      overview: "Perched high on Kralsangri hillock, offering the most dramatic bird's eye panoramic views of Dal Lake, snow-clad Pir Panjal peaks, and royal sunsets.",
      advisorTip: "Every room has a private balcony with lake views. Prime recommendation for affluent honeymooners."
    },
    {
      id: "radisson_srinagar",
      name: "Radisson Collection Hotel & Spa",
      tier: "5-Star Luxury",
      location: "Rajbagh, Central Srinagar",
      totalRooms: 130,
      priceRange: "₹16,000 – ₹28,000 / night",
      amenities: ["Central Heating", "Luxury Wellness Spa", "Heated Pool", "Modern Architecture", "Fine Dining"],
      overview: "Contemporary 5-star hotel in the upscale Rajbagh district. State-of-the-art climate control, exquisite Kashmiri artisanal woodwork, and seamless service.",
      advisorTip: "Excellent for corporate delegations and luxury families desiring city center convenience."
    },
    {
      id: "grand_mamta_srinagar",
      name: "Hotel Grand Mamta",
      tier: "4-Star Super Deluxe",
      location: "Dalgate / Boulevard Road",
      totalRooms: 54,
      priceRange: "₹5,500 – ₹8,500 / night",
      amenities: ["Central Radiator Heating", "Lift / Elevator", "Buffet Restaurant", "Wi-Fi", "Lawn Garden"],
      overview: "Our most trusted 4-star property near Dal Lake. Features spacious wooden rooms, elevator access, consistent hot water, and pure vegetarian / Jain meal kitchens.",
      advisorTip: "Northern Shoveller bestseller for premium families. Walkable to Shikara Ghat 1."
    },
    {
      id: "solar_residency_srinagar",
      name: "Solar Residency",
      tier: "4-Star Super Deluxe",
      location: "Rajbagh, Srinagar",
      totalRooms: 40,
      priceRange: "₹5,000 – ₹7,500 / night",
      amenities: ["Central Heating", "Rooftop Restaurant", "Lift", "Contemporary Rooms", "Power Backup"],
      overview: "Upscale boutique property located in peaceful Rajbagh. Modern amenities, comfortable spring mattresses, and exquisite dining.",
      advisorTip: "Reliable heating and exceptional service standards during winter."
    },
    {
      id: "city_grace_srinagar",
      name: "Hotel City Grace / Mirage",
      tier: "3-Star Deluxe (Standard)",
      location: "Rajbagh / Dalgate link",
      totalRooms: 28,
      priceRange: "₹3,200 – ₹4,800 / night",
      amenities: ["Electric Bed Warmers", "24/7 Hot Water", "In-house Restaurant", "Wi-Fi", "Doctor on Call"],
      overview: "Clean, cozy, and highly dependable 3-star property. Friendly staff, hot running water, and wholesome buffet dining on MAP plan.",
      advisorTip: "Perfect balance of comfort and budget for standard Northern Shoveller 5N/6D packages."
    },
    {
      id: "chicago_houseboats",
      name: "Chicago Group of Heritage Houseboats",
      tier: "Deluxe Heritage Houseboat",
      location: "Nigeen Lake (Serene Waters)",
      totalRooms: "3 to 4 Bedrooms per Houseboat",
      priceRange: "₹4,500 – ₹7,500 / night (MAP)",
      amenities: ["Carved Cedar Wood", "Private Shikara Transfer", "Dedicated Khansama Cook", "Royal Verandah", "Khatamband Ceiling"],
      overview: "Anchored in the peaceful, crystal waters of Nigeen Lake. Exquisite walnut wood furniture, Kashmiri silk carpets, and peaceful mountain reflections.",
      advisorTip: "The gold standard for honeymooners. Guaranteed peaceful night with authentic Kashmiri hospitality."
    }
  ],

  gulmarg: [
    {
      id: "khyber_gulmarg",
      name: "The Khyber Himalayan Resort & Spa",
      tier: "5-Star Ultra-Luxury",
      location: "Near Gulmarg Gondola Base (Circular Road)",
      totalRooms: 85,
      priceRange: "₹32,000 – ₹65,000+ / night",
      amenities: ["Heated Glass Indoor Pool facing Apharwat", "L'Occitane Spa", "Floor Heating", "Ski Concierge", "Multi-Cuisine Restaurants"],
      overview: "India's premier luxury ski resort. Set amidst towering pine forests with floor-to-ceiling glass windows framing Mount Apharwat. Features world-class dining and a heated indoor swimming pool.",
      advisorTip: "Sells out 2 to 3 months in advance for snow season. Direct ski-in ski-out access."
    },
    {
      id: "nedous_gulmarg",
      name: "Nedous Hotel Gulmarg",
      tier: "Heritage Luxury",
      location: "Main Gulmarg Meadow",
      totalRooms: 35,
      priceRange: "₹18,000 – ₹32,000 / night",
      amenities: ["130-Year-Old Historic Heritage", "Log Wood Fireplaces", "Sprawling Snow Lawns", "Central Radiators"],
      overview: "Established in 1888 by Michael Nedou. Timeless British colonial architecture, polished wooden floors, cozy working fireplaces, and sweeping meadow views.",
      advisorTip: "Offers authentic old-world colonial charm. Ideal for heritage and romance lovers."
    },
    {
      id: "kolahoi_green_gulmarg",
      name: "Kolahoi Green Heights",
      tier: "4-Star Super Deluxe",
      location: "Near Golf Course, Gulmarg",
      totalRooms: 38,
      priceRange: "₹8,500 – ₹14,000 / night",
      amenities: ["Central Radiator Heating", "Mountain View Rooms", "Elevator", "Buffet Dining", "Free Wi-Fi"],
      overview: "Modern 4-star property featuring alpine-style wooden interiors, powerful heating, and prime location close to the market and ski slopes.",
      advisorTip: "Excellent heating performance in sub-zero January/February snow conditions."
    },
    {
      id: "green_park_gulmarg",
      name: "Hotel Green Park / Royal Park",
      tier: "3-Star Deluxe (Standard)",
      location: "Near Main Market / Gondola Road",
      totalRooms: 26,
      priceRange: "₹5,000 – ₹7,500 / night",
      amenities: ["Electric Bed Warmers", "Hot Water Geysers", "In-house Restaurant", "Room Blowers"],
      overview: "Well-maintained 3-star property offering warm rooms, friendly service, and good food. Located close to the sledge stand and market.",
      advisorTip: "Northern Shoveller bestseller for 1-night stay in standard Gulmarg tour packages."
    }
  ],

  pahalgam: [
    {
      id: "pine_n_peak_pahalgam",
      name: "Welcomhotel Pine N Peak (by ITC)",
      tier: "5-Star Luxury",
      location: "Aru Road (Aru Ridge overlooking Lidder)",
      totalRooms: 66,
      priceRange: "₹20,000 – ₹38,000 / night",
      amenities: ["Dramatic Lidder Valley View", "Central HVAC", "Wellness Spa", "Fine Dining", "Lawn Gardens"],
      overview: "Perched on the scenic Rajwas plateau overlooking the Lidder River. Features cedar-paneled suites, private cottages, and signature ITC culinary standards.",
      advisorTip: "Top luxury resort in Pahalgam. Mesmerizing sunset views over pine ridges."
    },
    {
      id: "mount_view_pahalgam",
      name: "Hotel Mount View Pahalgam",
      tier: "4-Star Super Deluxe",
      location: "Near Lidder Riverbank (Club Road)",
      totalRooms: 56,
      priceRange: "₹7,500 – ₹12,000 / night",
      amenities: ["Direct Lidder River Views", "Central Radiators", "Lush Lawns", "Elevator", "Buffet Restaurant"],
      overview: "Prime riverside location in central Pahalgam. Guests can step right into the riverfront lawn and listen to the soothing murmur of the Lidder stream.",
      advisorTip: "Our #1 most requested property for family vacations in Pahalgam. Walkable to market."
    },
    {
      id: "baisaran_pahalgam",
      name: "Hotel Baisaran / Fifth Season",
      tier: "3-Star Deluxe",
      location: "Opposite River Park, Pahalgam",
      totalRooms: 32,
      priceRange: "₹4,200 – ₹6,500 / night",
      amenities: ["Room Heating", "Running Hot Water", "Multi-cuisine Dining", "Lawn Garden"],
      overview: "Cozy mountain hotel with warm hospitality, tasty North Indian and Kashmiri buffet meals, and picturesque pine hill views.",
      advisorTip: "Great value and prime location for standard Northern Shoveller itineraries."
    }
  ],

  sonamarg: [
    {
      id: "rah_villas_sonamarg",
      name: "Hotel Rah Villas / Villa Himalaya",
      tier: "4-Star Premium Boutique",
      location: "Sindh Riverside, Sonamarg",
      totalRooms: 30,
      priceRange: "₹8,000 – ₹14,000 / night",
      amenities: ["Riverfront Deck", "Central Heating", "Handcrafted Wooden Decor", "Mountain View Lawns"],
      overview: "Stunning boutique luxury on the banks of the Sindh River. Traditional stone and timber architecture with sweeping views of snow glaciers.",
      advisorTip: "Unmatched aesthetic retreat for peace-lovers and photography buffs."
    },
    {
      id: "glacier_heights_sonamarg",
      name: "Hotel Glacier Heights / Snowland",
      tier: "3-Star Deluxe",
      location: "Main Highway, Sonamarg",
      totalRooms: 24,
      priceRange: "₹4,000 – ₹6,000 / night",
      amenities: ["Attached Bath with Geyser", "In-house Dining", "Mountain View", "Parking"],
      overview: "Reliable comfort for tourists taking an overnight halt in Sonamarg before heading to Ladakh or exploring Thajiwas glacier.",
      advisorTip: "Best option for early morning departures to Zero Point / Zoji La Pass."
    }
  ],

  gurez: [
    {
      id: "wood_vibe_gurez",
      name: "Hotel Wood Vibe / TRC Wooden Cottages",
      tier: "Boutique Wooden Homestay / Hotel",
      location: "Dawar, Gurez Valley",
      totalRooms: 16,
      priceRange: "₹3,500 – ₹5,500 / night (MAP)",
      amenities: ["All-Wood Pinewood Rooms", "Attached Bath", "Home-cooked Meals", "Habba Khatoon View"],
      overview: "Cozy pine-wood rooms overlooking Habba Khatoon Peak. Wholesome home-cooked food and warm local Shina hospitality.",
      advisorTip: "Clean, authentic, and the best stay option in the remote frontier valley of Gurez."
    }
  ],

  katra: [
    {
      id: "white_hotel_katra",
      name: "The White Hotel Katra",
      tier: "5-Star Luxury",
      location: "Railway Station Road, Katra",
      totalRooms: 200,
      priceRange: "₹7,500 – ₹14,000 / night",
      amenities: ["Trikuta Mountain View", "Pure Veg Gourmet Dining", "Swimming Pool", "Spa", "Central AC"],
      overview: "Premier luxury hotel in Katra basecamp with views of the holy Trikuta mountain and Vaishno Devi track.",
      advisorTip: "Offers pick & drop to Banganga / Helipad. Pure vegetarian kitchen."
    },
    {
      id: "devi_grand_katra",
      name: "Hotel Devi Grand",
      tier: "4-Star Deluxe",
      location: "Near Yatra Registration Counter, Katra",
      totalRooms: 78,
      priceRange: "₹4,000 – ₹6,500 / night",
      amenities: ["Pure Vegetarian Buffet", "Pick & Drop to Banganga", "Spacious Rooms", "24/7 Hot Water"],
      overview: "Popular family hotel with prompt Yatra transfer shuttles and comfortable rooms.",
      advisorTip: "Ideal for senior citizens with ground floor rooms and elevator."
    }
  ]
};
