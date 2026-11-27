export const faqCategories = [
  { id: "all", label: "All FAQs", icon: "HelpCircle" },
  { id: "safety_sim", label: "Safety & SIM Cards", icon: "ShieldCheck" },
  { id: "gondola_permits", label: "Gulmarg Gondola & Activities", icon: "CableCar" },
  { id: "cabs_union", label: "Cabs, Hill AC & Unions", icon: "Car" },
  { id: "hotels_heating", label: "Hotels, Heating & Houseboats", icon: "Flame" },
  { id: "weather_packing", label: "Weather, Snow & Packing", icon: "Snowflake" },
  { id: "food_dining", label: "Pure Veg, Jain & Wazwan", icon: "Utensils" },
  { id: "payments_cancellation", label: "Advance, Flight Delay & Refund", icon: "CreditCard" },
  { id: "shopping_souvenirs", label: "Pashmina, Saffron & Shopping", icon: "ShoppingBag" },
  { id: "health_seniors", label: "Kids, Seniors & AMS/Health", icon: "HeartPulse" }
];

export const faqsData = [
  // 1. Safety & SIM Cards
  {
    id: "safety_general",
    category: "safety_sim",
    question: "Is Kashmir safe for families, couples, and solo travelers?",
    shortAnswer: "100% safe. Tourism is Kashmir's pride, over 2.5 Crore tourists visited last year, and dedicated Tourism Police protect tourist corridors 24/7.",
    detailedAnswer: "Jammu & Kashmir is one of the most welcoming and hospitable tourist regions in India. Local Kashmiris treat tourists as 'Mehmaan' (sacred guests). Tourist areas like Dal Lake, Gulmarg, Pahalgam, and Sonamarg have heavy tourist police presence and round-the-clock safety. Your dedicated private cab chauffeur remains with you from airport arrival to departure, providing local security and guidance at every turn.",
    whatsappPitch: `Namaste [Client Name] ji! 🙏\n\nI assure you 100% that Kashmir is completely peaceful and safe for families, honeymoon couples, and children! 🌸\n\nOver 2.5 Crore tourists visited Kashmir last year without any incident. The tourist corridors (Srinagar, Gulmarg, Pahalgam, Sonamarg) are heavily secured by J&K Tourism Police. Furthermore, our verified private chauffeur is with you 24x7 from airport arrival to departure. You will experience legendary Kashmiri warmth ('Mehmaan-Nawazi') everywhere you go! 🏔️✨`,
    proTip: "Never debate politics or sensitive topics. Always highlight that family travelers and honeymooners comprise 90% of current tourists in Kashmir."
  },
  {
    id: "prepaid_sim_issue",
    category: "safety_sim",
    question: "Will our mobile phones work in Kashmir? Do prepaid SIM cards work?",
    shortAnswer: "Prepaid SIM cards from outside J&K do NOT work due to central telecom security rules. Only Postpaid SIMs or J&K local prepaid SIMs work.",
    detailedAnswer: "Under Department of Telecom (DoT) regulations, prepaid mobile connections from other Indian states are automatically deactivated upon entering Jammu & Kashmir for security reasons. Postpaid connections from Jio, Airtel, and BSNL work smoothly across all major destinations. If guests only have prepaid SIMs, they can easily buy a local tourist prepaid SIM at Srinagar Airport arrival terminal in 10 minutes using their Aadhaar Card.",
    whatsappPitch: `⚠️ *Important Telecom Update for Your Kashmir Trip:*\n\n📱 *Mobile Network Guide:*\n• Outside J&K *Prepaid SIMs* will NOT work once you land in Srinagar due to government telecom security rules.\n• All *Postpaid SIMs* (Jio, Airtel, BSNL) work seamlessly with 4G/5G data.\n• If you have a prepaid connection, simply convert it to postpaid before flying, OR buy a local J&K tourist SIM at Srinagar airport arrival hall (takes 10 mins with Aadhaar Card)!\n\n📶 High-speed Wi-Fi is also provided complimentary in all our booked hotels and houseboats.`,
    proTip: "Remind clients 3 days before their departure date so they don't face sudden disconnection upon landing at Srinagar airport."
  },
  {
    id: "permits_passports",
    category: "safety_sim",
    question: "Do Indian tourists need any passport, visa, or special permit to visit Kashmir?",
    shortAnswer: "No passport or permit needed for Indian citizens. Only a valid government photo ID (Aadhaar/Voter ID/Driving License) is required.",
    detailedAnswer: "For domestic Indian citizens, Kashmir has no special inner line permit requirements for tourist destinations like Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, or Yusmarg. A standard Govt Photo ID (Aadhaar Card, Voter ID, Passport, or Driving License) is required for airport check-in and hotel registration. Note: Gurez Valley and certain border areas require Indian tourists to show Aadhaar at Army checkpoints (Razdan Pass). NRI / Foreign passport holders need valid Indian Visa and must register at tourist police desks.",
    whatsappPitch: `Good news [Client Name] ji! 🇮🇳\n\nNo passport, visa, or special permit is required for Indian citizens visiting Srinagar, Gulmarg, Pahalgam, or Sonamarg! Just carry your original government photo ID (Aadhaar Card or Driving License) for hotel and airport check-ins. If you are traveling with children under 5, carry their birth certificate or school ID.`,
    proTip: "For Gurez Valley or Bangus trips, remind guests to keep 4-5 hard copies of their Aadhaar Card and passport photos for Army transit registers."
  },

  // 2. Gulmarg Gondola & Activities
  {
    id: "gondola_counter_booking",
    category: "gondola_permits",
    question: "Can we purchase Gulmarg Gondola tickets directly at the counter on the spot?",
    shortAnswer: "NO! Physical ticket counters at Gulmarg are permanently closed. Tickets must be booked 100% online in advance on the official government portal.",
    detailedAnswer: "The J&K Cable Car Corporation has completely abolished on-the-spot physical ticket sales at Gulmarg to eradicate black-marketing and long chaotic queues. All tickets for Phase 1 (Kongdoori) and Phase 2 (Apharwat Peak) must be booked online at the official portal (jammuandkashmircablecar.com). Phase 2 tickets frequently sell out 2 to 4 weeks in advance during peak season. Tourists without pre-booked online tickets cannot ride the Gondola.",
    whatsappPitch: `🚠 *Crucial Information regarding Gulmarg Gondola Cable Car:*\n\n🚫 *Please Note:* Physical on-spot ticket counters at Gulmarg are permanently CLOSED by the J&K Government.\n\n✅ 100% of Gondola tickets must be booked online in advance on the official Govt portal:\n🌐 *https://www.jammuandkashmircablecar.com*\n\n⚠️ *Urgent Tip:* Phase 2 (Apharwat Peak at 12,293 ft - Snow point) tickets get fully booked 15-30 days in advance. We will send you the direct booking link so you can secure your morning slots (10:00 AM - 12:00 PM) before they sell out!`,
    proTip: "Never include Gondola in your package price without clearly stating it requires client OTP and Aadhaar. Don't promise Phase 2 if travel is in 2 days and portal is sold out."
  },
  {
    id: "gondola_phase1_vs_phase2",
    category: "gondola_permits",
    question: "What is the difference between Gondola Phase 1 and Phase 2? Which one should we book?",
    shortAnswer: "Phase 1 reaches Kongdoori bowl (meadows/cafes). Phase 2 ascends to Apharwat Peak (12,293 ft) with guaranteed snow and glaciers. Book BOTH phases for snow!",
    detailedAnswer: "Phase 1 operates from Gulmarg base station (8,690 ft) to Kongdoori Valley (10,050 ft). Kongdoori is a beautiful alpine bowl with restaurants and snow activities. Phase 2 travels from Kongdoori to Apharwat Peak (12,293 ft) right near the Line of Control. Phase 2 offers breathtaking Himalayan panoramic views and snow practically year-round (even till June). We recommend booking both Phase 1 and Phase 2 for the complete Himalayan experience.",
    whatsappPitch: `🏔️ *Gulmarg Gondola: Phase 1 vs Phase 2 Explained:*\n\n• **Phase 1 (Kongdoori - 10,050 ft | Approx ₹800):** Takes you to the lush Kongdoori valley. Great for pine forest views, ski slopes in winter, and local cafes.\n• **Phase 2 (Apharwat Peak - 12,293 ft | Approx ₹1,000 extra):** Takes you above the cloud line to Apharwat Peak! This is where you get guaranteed snow, freezing alpine winds, and jaw-dropping views of Nanga Parbat and Pir Panjal peaks.\n\n💡 *Recommendation:* Always book **Phase 1 + Phase 2 combo** for the ultimate snow and mountain experience!`,
    proTip: "Senior citizens or guests with severe respiratory/cardiac ailments should consult a doctor before ascending Phase 2 (12,293 ft) due to lower oxygen levels."
  },
  {
    id: "horse_pony_mandatory",
    category: "gondola_permits",
    question: "Is hiring a pony (horse) mandatory in Gulmarg, Pahalgam, or Sonamarg?",
    shortAnswer: "Ponies are completely OPTIONAL. In Gulmarg, you can walk or hire an e-rickshaw/ATV. In Pahalgam, you need ponies only for steep trails like Baisaran.",
    detailedAnswer: "Pony operators often approach tourists saying walking is impossible. In Gulmarg, the Gondola boarding station is a paved 15-20 minute walk (1.2 km) from the parking lot, and government eco-buses / battery carts operate regularly. In Pahalgam, sightseeing spots like Betaab Valley and Aru are visited by union taxi cabs, NOT ponies. Ponies are only necessary if you choose to trek up muddy hillside trails to Baisaran (Mini Switzerland) or Kashmir Valley viewpoint.",
    whatsappPitch: `🐴 *Honest Advice on Horse / Pony Rides in Kashmir:*\n\n1️⃣ **Gulmarg:** Ponies are strictly OPTIONAL! The Gondola station is a pleasant 15-minute walk from the parking area. You do NOT have to hire a horse.\n2️⃣ **Pahalgam:** Aru Valley, Betaab Valley, and Chandanwari are covered by local Union Cabs, not horses! Horses are only needed if you wish to visit the off-road Baisaran meadow (Mini Switzerland).\n3️⃣ **Rate Caution:** Rates are officially regulated by J&K Tourism. Always negotiate firmly or check the government rate board before hiring any pony!`,
    proTip: "Warn clients to firmly say 'No, thank you' with a smile if they don't want a pony, and never let touts panic them into hiring horses."
  },

  // 3. Cabs, Hill AC & Taxi Unions
  {
    id: "mountain_cab_ac_policy",
    category: "cabs_union",
    question: "Why does the cab driver switch off the Air Conditioning (AC) while driving in hilly roads?",
    shortAnswer: "Running AC uphill overheats the vehicle engine and drains mountain torque. Outside mountain air is naturally 15°C–22°C, so AC is not needed.",
    detailedAnswer: "This is a universal commercial mountain transport standard across Himachal, Uttarakhand, and Jammu & Kashmir. When ascending steep winding ghat roads (such as Tangmarg to Gulmarg, or Srinagar to Sonamarg), the vehicle requires maximum engine power. Operating an AC compressor causes the radiator to boil, reducing braking response and risking breakdowns. Furthermore, Kashmir's mountain breeze is pure, chilled, and between 10°C to 22°C.",
    whatsappPitch: `🚗 *Transparent Cab & AC Advisory:*\n\n• In Kashmir, vehicles are booked on an **AC Private Basis**.\n• The AC will run comfortably in Srinagar plains and during highway transfers.\n• When ascending steep hill routes (such as Tangmarg to Gulmarg or Sonamarg mountain passes), drivers switch off the AC to prevent engine overheating and ensure safety on winding ghats.\n• The natural mountain breeze outside is crisp, refreshing, and cooler than any vehicle AC (12°C–20°C)! 🌲🌬️`,
    proTip: "Explaining this beforehand saves you from receiving an angry call on Day 2 saying 'The driver is not switching on the AC!'."
  },
  {
    id: "taxi_union_rule_explained",
    category: "cabs_union",
    question: "Why can't our Srinagar cab drive us to Betaab Valley, Aru Valley, or Sonamarg Zero Point?",
    shortAnswer: "Strict local Taxi Union bylaws prohibit outside Srinagar vehicles from internal sightseeing points to protect local valley livelihoods.",
    detailedAnswer: "In Pahalgam, the local taxi union reserves internal sight points (Betaab Valley, Aru Valley, Chandanwari) exclusively for Pahalgam-registered commercial cabs (Eeco, Sumo, Tavera). Your Srinagar cab is permitted to drop you at the Pahalgam taxi stand or your hotel, but internal spots must be visited via local union cabs. Similarly in Sonamarg, your Srinagar cab takes you to Sonamarg main town, but Thajiwas Glacier is reached by pony/walk and Zero Point/Zoji La by local 4x4 union cabs.",
    whatsappPitch: `📍 *Understanding Local Sightseeing Cab Unions in Kashmir:*\n\nTo protect local tribal livelihoods, the J&K administration enforces strict regional taxi union boundaries:\n\n1️⃣ **Pahalgam:** Outside Srinagar cabs are not allowed to enter internal eco-zones (Betaab Valley, Aru Valley, and Chandanwari). These 3 points are visited by local Pahalgam Union cabs (approx ₹2,200 - ₹2,800 per vehicle directly payable to the union counter).\n2️⃣ **Sonamarg:** Your Srinagar cab brings you to Sonamarg town. Zero Point / Zoji La Pass (if open) requires a local Union 4x4 cab.\n\n✨ *Our Promise:* We keep our pricing transparent so there are zero hidden surprises on your tour!`,
    proTip: "Always mention Pahalgam Union vehicle in your package 'Exclusions' line in bold, so the client is mentally prepared for the direct union fare."
  },
  {
    id: "tangmarg_chain_cab",
    category: "cabs_union",
    question: "What is a Tangmarg chain cab in winter? Why do we have to change vehicles?",
    shortAnswer: "During heavy snowfall (Dec–Feb), the 12 km Tangmarg-to-Gulmarg uphill ghat freezes into solid ice. Only 4x4 vehicles with tire snow-chains can safely climb.",
    detailedAnswer: "In winter, when heavy snow blankets the Pir Panjal mountains, normal 2WD commercial sedans and standard vehicles lose traction and skid on the frozen incline from Tangmarg to Gulmarg (12 km). The J&K Traffic Police sets up an inspection checkpoint at Tangmarg and restricts entry strictly to 4x4 Gypsy/Sumo vehicles fitted with iron tire chains. Clients transfer into a chain cab at Tangmarg for safe ascent and descent.",
    whatsappPitch: `❄️ *Winter Special Advisory: Tangmarg to Gulmarg Chain Cab*\n\nDuring snowfall months (December to February), the 12 km mountain road from Tangmarg to Gulmarg gets covered in slick sheet ice.\n\n🛡️ *Safety First:* The Traffic Police strictly mandates 4x4 vehicles fitted with heavy steel tire-chains to prevent dangerous skidding. Normal vehicles are halted at Tangmarg. You will take a local 4x4 chain cab (approx ₹1,500 - ₹2,500 round trip) to glide safely up to Gulmarg!`,
    proTip: "If you sold a luxury package, offer to include the Tangmarg chain cab pre-paid so the client enjoys VIP hassle-free transfer."
  },

  // 4. Hotels, Heating & Houseboats
  {
    id: "heating_infrastructure",
    category: "hotels_heating",
    question: "Do Kashmir hotels have heating in rooms? Will we feel cold at night?",
    shortAnswer: "Yes! 3-Star hotels provide electric bed warmers and blowers. 4-Star/5-Star properties feature 24/7 central radiator/HVAC heating.",
    detailedAnswer: "Every verified hotel in our network has winter heating suited to its star tier. In 3-Star Deluxe stays, rooms are equipped with electric bed-heating blankets (which warm your mattress warmly) plus portable electric blowers or oil radiators. In 4-Star and 5-Star properties (such as Radisson, Khyber, Pine N Peak), properties operate 24-hour central hot-water radiators or central HVAC climate control. Hot water geysers run 24x7 in all private bathrooms.",
    whatsappPitch: `🔥 *Room Warmth & Heating Guarantee:*\n\nYou will stay warm and cozy throughout your trip! 🛏️\n\n• **3★ Deluxe Hotels:** Equipped with dual-control electric bed warmers underneath your duvet plus portable electric/oil blowers.\n• **4★ & 5★ Luxury Hotels:** Feature 24/7 centralized steam radiator heating or HVAC climate control.\n• **Houseboats:** Authentic wood-burning *Bukhari* stoves with chimney pipes, creating that romantic heritage mountain warmth.\n• **Bathrooms:** 24-hour running hot water via geysers in all properties.`,
    proTip: "Always explain that electricity cuts in hill stations are handled by generator backups, but heavy blowers may switch off during DG operation while bed warmers stay on."
  },
  {
    id: "houseboat_dal_vs_nigeen",
    category: "hotels_heating",
    question: "What is the difference between staying on a houseboat in Dal Lake vs Nigeen Lake?",
    shortAnswer: "Dal Lake is lively, iconic, with floating markets and boulevard vibrancy. Nigeen Lake is quiet, secluded, ultra-peaceful, and surrounded by nature.",
    detailedAnswer: "Houseboats on Dal Lake are clustered along the Boulevard near bustling Ghats (Ghat 1 to 17). It is perfect for first-timers who want to experience floating vendors selling flowers, jewelry, and ice cream, and witness morning vegetable markets. Nigeen Lake, located 5 km north, is separated from traffic by weeping willow trees and lotus pads. It is serene, clean, and preferred by luxury seekers, honeymooners, and guests who dislike crowds and noise.",
    whatsappPitch: `🛶 *Dal Lake vs Nigeen Lake Houseboat Experience:*\n\n• **Dal Lake Houseboats:** Vibrant, lively, and right in the center of the action! Best for experiencing the famous morning floating vegetable market, shikara rides, and lively boulevard lights.\n• **Nigeen Lake Houseboats:** Known as the 'Jewel in the Ring'. It is extremely peaceful, clean, and quiet, surrounded by weeping willows and mountain reflections. Ideal for honeymooners and peace lovers.\n\n✨ Let us know your vibe, and we will place you in the perfect houseboat!`,
    proTip: "Never put elderly guests with walking difficulties in far interior houseboats that require 20 minutes of rowing to reach the shore."
  },
  {
    id: "houseboat_stability",
    category: "hotels_heating",
    question: "Do houseboats move or shake on the water? Can people with motion sickness stay on them?",
    shortAnswer: "Houseboats do NOT move or rock. They are permanently anchored into the lake bed with steady wooden pilings and remain 100% still.",
    detailedAnswer: "A Kashmiri houseboat is not a moving cruise ship or Kerala kettuvallam. They are stationary floating heritage villas built of aromatic Deodar cedar wood, permanently moored along the banks of Dal and Nigeen Lakes. The lake waters are calm without waves, so there is zero rolling or rocking motion. Even people prone to extreme sea or motion sickness feel as stable and secure as being inside a normal hotel room.",
    whatsappPitch: `🌊 *Good News About Houseboats:*\n\nKashmiri houseboats are **permanently anchored** along the lake shoreline with heavy cedar-wood pilings. They do **NOT** move, cruise, or sway in the water!\n\nThe lake water is completely still and calm, so there is zero rocking motion or sea-sickness. You will feel as stable as staying in a heritage wooden cottage on land, but with enchanting 360° water and mountain views from your cedar-wood balcony! 🏔️☕`,
    proTip: "Reassure nervous clients by sharing photos of the wide wooden cedar verandah and carpeted living room."
  },

  // 5. Weather, Snow & Packing
  {
    id: "when_snow_guaranteed",
    category: "weather_packing",
    question: "Which months offer guaranteed snow in Kashmir?",
    shortAnswer: "Dec–Feb gives heavy snowfall everywhere. March–May offers snow at Gulmarg Phase 2 & Sonamarg. June–July has snow at Apharwat & Zero Point.",
    detailedAnswer: "Snow conditions vary by altitude:\n• **Peak Snow Wonderland (Dec to Feb):** Srinagar, Gulmarg, Tangmarg, and Pahalgam are covered in thick fresh snow. Sub-zero temperatures, frozen waterfalls.\n• **Spring Snow (March to April):** Gulmarg Phase 1 & 2 have deep snow, while Srinagar valleys bloom with spring flowers.\n• **Summer Snow (May to July):** Snow melts in valley towns, but guaranteed thick snow remains at high-altitude passes: Gulmarg Gondola Phase 2 (Apharwat Peak at 12,293 ft) and Sonamarg Zero Point / Zoji La Pass.",
    whatsappPitch: `❄️ *When & Where to Find Snow in Kashmir:*\n\n• **Dec to Feb (Peak Winter):** Fresh snow everywhere! Srinagar, Gulmarg, and Pahalgam turn into a winter wonderland. Perfect for skiing and snow fights.\n• **March to April (Spring):** Snow in Gulmarg Phase 1 & 2, while Srinagar has mild weather and blooming Tulip gardens!\n• **May to July (Summer):** Valley is lush green, but you get guaranteed high-altitude snow at **Gulmarg Gondola Phase 2 (12,293 ft)** and **Sonamarg Zero Point**!\n\nNo matter what month you travel, we take you to the snow! ⛄🏔️`,
    proTip: "Always check the current month when the client asks and pitch the exact high-altitude point where snow is active."
  },
  {
    id: "clothing_packing_guide",
    category: "weather_packing",
    question: "What clothes should we pack for our Kashmir trip?",
    shortAnswer: "Winter: 3 layers (Thermals + Fleece + Heavy Down Jacket). Summer: Light cottons + 1 light jacket/cardigan for chilly evenings.",
    detailedAnswer: "Clothing recommendations depend strictly on the season:\n• **Winter (Nov–March):** Thermal inners (top + bottom), woolen sweaters, windproof waterproof down feather jacket, wool socks, gloves, and beanie cap. Waterproof boots can be rented at Tangmarg.\n• **Spring/Autumn (April, Sept, Oct):** Medium woolens, light thermals, comfortable denim, hoodies, and an all-weather jacket.\n• **Summer (May–August):** Comfortable cotton shirts, light pants, sunglasses, sunscreen, plus 1 light jacket or shawl because night temperatures in Gulmarg and Pahalgam drop to 12°C–15°C.",
    whatsappPitch: `🧳 *Kashmir Packing Checklist:*\n\n🧤 **For Winter (Nov - March):**\n• Good quality thermal innerwear (2-3 pairs)\n• Heavy fleece jacket & waterproof down parka\n• Woolen caps, mufflers, and thermal gloves\n• Heavy snow boots and jackets can be rented locally at Tangmarg for ₹250-₹350/day!\n\n👕 **For Summer (April - August):**\n• Comfortable everyday clothes / cotton wear\n• 1 light jacket or cardigan (mountain evenings get chilly!)\n• Good walking/sneaker shoes\n• Sunglasses, sun hat, and high-SPF sunscreen.`,
    proTip: "Remind clients that heavy winter boots and long trench coats (phiran/snow overcoats) can be rented easily for cheap at Tangmarg, saving suitcase space."
  },

  // 6. Food, Pure Veg & Jain Dining
  {
    id: "pure_veg_jain_food",
    category: "food_dining",
    question: "Is pure vegetarian or Jain food easily available in Kashmir?",
    shortAnswer: "Yes! 100% pure vegetarian and Jain food (no onion/garlic) is widely available in all tourist hotels, Dal Lake, Gulmarg, and Pahalgam.",
    detailedAnswer: "Despite Kashmir's fame for Wazwan meat feasts, thousands of vegetarian families from Gujarat, Maharashtra, Rajasthan, and across India visit weekly. Every reputable hotel in our verified portfolio provides dedicated vegetarian kitchen counters or separate cookware for Jain guests upon request. Pahalgam and Srinagar Boulevard are filled with pure veg restaurants serving Gujarati Thali, Punjabi, South Indian, and Jain meals (prepared without onion, garlic, or root vegetables).",
    whatsappPitch: `🥗 *Pure Vegetarian & Jain Food Assurance:*\n\nRest completely assured, [Client Name] ji! 🪷\n\n• Thousands of vegetarian and Jain families travel to Kashmir with us every month.\n• All our handpicked partner hotels have dedicated **Pure Veg & Jain** meal sections in their daily buffet spreads.\n• In Srinagar (Boulevard), Gulmarg, and Pahalgam, there are numerous famous pure-veg restaurants serving North Indian, Gujarati, Marwari, and Jain delicacies!\n• Special Jain food (without onion, garlic, or root vegetables) can be pre-arranged at all hotels with our advance voucher note.`,
    proTip: "Tag the booking voucher as 'STRICT JAIN FOOD' so the hotel operations desk informs the executive chef before the guest checks in."
  },
  {
    id: "kashmiri_wazwan_tasting",
    category: "food_dining",
    question: "What is Wazwan? Can we taste it during our tour?",
    shortAnswer: "Wazwan is Kashmir's legendary 36-course royal feast of aromatic lamb and chicken dishes cooked by master chefs (Wazas). A must-try experience!",
    detailedAnswer: "Wazwan is the pinnacle of Kashmiri culinary heritage. Served on large engraved copper platters called 'Trami' shared by four people. Signature dishes include Rogan Josh (rich lamb curry), Rista (pounded meatball in saffron red gravy), Gushtaba (velvety meatball in yogurt gravy), Tabak Maaz (crisp lamb ribs), and Kashmiri Pulao. We recommend trying a mini-Wazwan platter at iconic Srinagar restaurants like Mughal Darbar, Ahdoos, or Kareema on Residency Road.",
    whatsappPitch: `🍖 *The Royal Kashmiri Wazwan Experience:*\n\nWazwan is a 36-course royal feast prepared by traditional master chefs called *Wazas*! ✨\n\nMust-try signature dishes:\n• **Rogan Josh:** Tender lamb slow-cooked with aromatic Kashmiri spices\n• **Rista & Gushtaba:** Hand-pounded velvety meatballs in saffron and yogurt gravies\n• **Tabak Maaz:** Crisp, twice-cooked spiced ribs\n• **Kashmiri Pulao:** Fragrant basmati rice garnished with pomegranate and dry fruits\n\nWe will recommend the finest authentic restaurants in Srinagar like Ahdoos and Mughal Darbar for an unforgettable food journey! 🍛`,
    proTip: "Warn non-veg guests that authentic Wazwan is very rich; ordering a 4-dish mini platter is the safest portion for couples."
  },

  // 7. Payments, Flights & Cancellation
  {
    id: "booking_advance_policy",
    category: "payments_cancellation",
    question: "How much advance payment is required to book? When is the remaining balance paid?",
    shortAnswer: "Only 25% to 30% token advance is needed to lock hotels and cab. Remaining balance is paid upon arrival in Srinagar.",
    detailedAnswer: "At Northern Shoveller Tour and Travels, we maintain total financial transparency:\n• **Token Advance:** 25% to 30% of package cost at the time of booking to secure hotel room confirmations and cab block.\n• **Voucher Release:** Official hotel confirmation vouchers and chauffeur details are issued within 24 to 48 hours of advance receipt.\n• **Balance Payment:** The remaining balance is collected upon arrival in Srinagar during Day 1 or Day 2.",
    whatsappPitch: `💳 *Simple & Secure Payment Milestones:*\n\n1️⃣ **Token Advance (25% - 30%):** Paid to confirm your package, lock current discounted rates, and issue official Hotel Vouchers.\n2️⃣ **Official Vouchers Issued:** Hotel vouchers with your confirmation numbers sent within 24 hours.\n3️⃣ **Balance Payment (70% - 75%):** Paid comfortably upon your arrival in Srinagar!\n\n🔒 Payments accepted via official company Current Account (NEFT/RTGS/IMPS), UPI, and QR Code with instant digital receipts.`,
    proTip: "Never ask for 100% upfront payment from reluctant clients; offering 25% token advance closes 80% more hesitant leads!"
  },
  {
    id: "flight_cancellation_snow",
    category: "payments_cancellation",
    question: "What happens if our flight to Srinagar is delayed or cancelled due to snowfall?",
    shortAnswer: "We offer complimentary date adjustment without cancellation penalties whenever airlines cancel flights due to weather.",
    detailedAnswer: "In the event of severe weather or snow closures at Srinagar Airport, airlines offer full refunds or free rescheduling under their bad-weather policy. Northern Shoveller immediately coordinates with our contracted hotels to shift your stay dates to the next available days without forfeiture, subject to hotel availability, or adjust your itinerary to maximize your remaining holiday days safely.",
    whatsappPitch: `✈️ *Bad Weather & Flight Protection Policy:*\n\nIf your flight to Srinagar is cancelled or rescheduled by the airline due to snowfall or runway visibility:\n\n1️⃣ **Zero Penalty Rescheduling:** We work with our partner hotels to shift your check-in dates without cancellation charges.\n2️⃣ **Flexible Itinerary:** If you arrive a day late, our operations desk redesigns your circuit on the spot to ensure you don't miss major sights!\n3️⃣ **24x7 Ground Control:** Our local Srinagar desk monitors flight statuses daily to ensure seamless pickup even during delayed arrivals.`,
    proTip: "Assuring clients about flight-cancellation protection gives them immense peace of mind to book winter travel without fear."
  },

  // 8. Shopping, Saffron & Pashmina Truths
  {
    id: "saffron_pashmina_authenticity",
    category: "shopping_souvenirs",
    question: "How can we buy genuine Pashmina shawls and real Kashmiri Saffron without getting cheated?",
    shortAnswer: "Look for GI (Geographical Indication) tags and Govt Silk Board / Pashmina Testing Quality Marks. Buy Saffron directly from licensed farms in Pampore.",
    detailedAnswer: "Kashmir produces the world's most prized Saffron (Kong) and handwoven Pashmina shawls. However, roadside vendors often sell synthetic viscose/acrylic mixed shawls and chemically dyed corn-fiber saffron. For authentic Pashmina, look for the official GI Tag micro-stamp or buy from Govt-approved Handicraft Emporiums. Real saffron threads are deep trumpet-shaped crimson, release a golden-yellow hue slowly in warm water (never immediate red color), and smell sweet but taste bitter.",
    whatsappPitch: `🧣 *Smart Shopping Guide: Authentic Pashmina & Saffron:*\n\n1️⃣ **Pashmina Shawls:**\n• Look for the official **GI (Geographical Indication) Tag** certified by the Craft Development Institute (CDI) Srinagar.\n• Real Pashmina is hand-spun from Changthangi mountain goat fleece. It feels feather-light yet provides intense warmth.\n\n2️⃣ **Pure Kashmiri Saffron (Pampore Kesar):**\n• Real saffron strands are trumpet-shaped and dry.\n• *Water Test:* Real saffron turns water rich **golden-yellow** over 10-15 minutes. Fake saffron instantly turns water deep blood-red due to artificial dye!\n• We guide our guests to verified government-certified artisan centers where quality is 100% lab-tested! ✨`,
    proTip: "Tell clients our drivers can drop them at the official J&K Govt Arts Emporium where prices are fixed and quality is lab-certified."
  },

  // 9. Kids, Seniors & AMS/Health
  {
    id: "seniors_kids_health_ams",
    category: "health_seniors",
    question: "Is Kashmir suitable for elderly senior citizens and small kids? What about breathing issues or high altitude?",
    shortAnswer: "Very suitable! Srinagar (5,200 ft) and Pahalgam have mild elevation. Only high peaks like Gulmarg Phase 2 require basic altitude precautions.",
    detailedAnswer: "Srinagar (1,585 m / 5,200 ft) and Pahalgam (2,130 m / 7,000 ft) have comfortable elevation with normal oxygen levels, making them completely safe for grandparents and toddlers. Only Gulmarg Gondola Phase 2 (Apharwat at 12,293 ft) and Sonamarg Zero Point (11,500 ft) reach high altitudes where thin air can cause mild shortness of breath. We recommend staying hydrated, avoiding sudden sprints, and carrying portable medical oxygen cans (readily available at local pharmacies) for elderly travelers.",
    whatsappPitch: `🫁 *Health, Altitude & Senior Citizen Care:*\n\n• **Srinagar & Pahalgam:** Altitude is gentle (5,200 - 7,000 ft) with normal oxygen levels. Perfectly comfortable for elderly parents, infants, and heart patients.\n• **Gulmarg Phase 2 (12,293 ft):** Air is thinner at the top. For seniors or guests with asthma/BP, we suggest walking gently and not rushing.\n• **Medical Facilities:** Srinagar has world-class tertiary hospitals (SKIMS and SMHS). Portable oxygen cans and basic medicines are readily available at all pharmacy stops.\n• We customize slow-paced itineraries with minimal uphill walking for senior citizen families! ❤️`,
    proTip: "Offer senior-citizen itineraries with ground-floor hotel rooms, elevator access, and zero aggressive trekking."
  }
];
