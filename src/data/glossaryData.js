export const glossaryCategories = [
  { id: "all", label: "All Terms" },
  { id: "manual_core", label: "Chapter 10: Official Trade Terms" },
  { id: "hospitality", label: "Hotels & Room Plans" },
  { id: "transport", label: "Cabs & Fleet Logistics" },
  { id: "culture_food", label: "Kashmiri Culture & Food" },
  { id: "pilgrimage", label: "Yatra & Pilgrimage" },
  { id: "sales_crm", label: "Sales & Agency Operations" }
];

export const glossaryTerms = [
  // Official Manual Chapter 10 Terms
  {
    term: "Pax",
    category: "manual_core",
    phonetic: "/pæks/",
    shortMeaning: "Number of passengers or travellers in a booking.",
    detailedMeaning: "Industry shorthand for 'Passengers' or 'Persons'. In costing sheets and room allocation, pax count determines the number of rooms needed, vehicle sizing (e.g. 2-4 pax in Dzire/Etios, 5-6 pax in Ertiga/Innova), and meal portions.",
    example: "Quote received for 4 Pax on Double Sharing basis with 2 rooms and 1 dedicated Ertiga.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Lead Guest",
    category: "manual_core",
    shortMeaning: "The primary person who booked the tour and whose name is on the official booking voucher.",
    detailedMeaning: "The main point of contact for the trip advisor, operations desk, hotel front office, and cab driver. All vouchers, communications, payment receipts, and emergency coordination are addressed to the Lead Guest.",
    example: "Ensure the lead guest's WhatsApp number and government photo ID match the hotel reservation voucher exactly.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "FIT (Free Independent Traveller)",
    category: "manual_core",
    shortMeaning: "An individual, couple, or small private family trip traveling independently.",
    detailedMeaning: "FIT packages are customized, flexible private tours with a dedicated private cab, private hotel rooms, and personalized sightseeing. They contrast with group bus tours (GIT). FIT travelers expect high personalization and dedicated chauffeur service.",
    example: "90% of Northern Shoveller's Kashmir bookings are FIT tours for honeymooners and families.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "GIT (Group Inclusive Tour)",
    category: "manual_core",
    shortMeaning: "A group trip, often with fixed departure dates, shared transport (Tempo/Coach), and fixed price per person.",
    detailedMeaning: "Group tours operated on fixed calendar dates where multiple unrelated families or large corporate/college groups travel together on the same coach, share meal buffet tables, and follow a rigid group itinerary.",
    example: "GIT packages require minimum 12 to 26 pax to operate an Urbania or Tempo Traveller economically.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "DMC (Destination Management Company)",
    category: "manual_core",
    shortMeaning: "A local specialist company that plans and manages all on-ground services at the destination.",
    detailedMeaning: "Northern Shoveller acts as a premium Kashmir DMC, handling direct hotel contracting, private fleet allocation, local chauffeur coordination, taxi union liaison, and 24x7 guest emergency ground support.",
    example: "Retail travel agents in Mumbai and Gujarat partner with Northern Shoveller as their local Kashmir DMC.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Land Package",
    category: "manual_core",
    shortMeaning: "A tour package covering stay, ground transfers, meals, and sightseeing at the destination, excluding flights/trains.",
    detailedMeaning: "Standard pricing quoted by destination operators. The client books their own flights to/from Srinagar (SXR), while Northern Shoveller manages everything from airport arrival pick-up to airport departure drop.",
    example: "Our 5N/6D Jewels of Kashmir land package starts at ₹24,999/- per person on MAP plan.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Quotation",
    category: "manual_core",
    shortMeaning: "A written formal price proposal for a tour itinerary, usually valid for a stated period.",
    detailedMeaning: "A formal breakdown of proposed day-wise itinerary, hotel star categories, vehicle allocation, inclusions, exclusions, and total billing. Quotations carry a 24-to-48-hour price lock before hotel seasonal tariffs revise.",
    example: "Always include a 48-hour courtesy hold validity date when sending quotations to encourage faster closing.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Voucher",
    category: "manual_core",
    shortMeaning: "An official document proving that a travel service (hotel, cab, houseboat, activity) is booked and confirmed.",
    detailedMeaning: "A binding guarantee issued by the agency to hotels and drivers, and provided to the guest. It contains booking reference IDs, guest names, dates, meal plans, and inclusions. Hoteliers require the voucher at check-in.",
    example: "Hotel vouchers are issued to the guest within 24 hours of receiving the 25% token advance.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Rack Rate",
    category: "manual_core",
    shortMeaning: "A hotel's published, standard walk-in rate before any agency discount or wholesale negotiation.",
    detailedMeaning: "The maximum retail tariff printed behind hotel reception doors or listed on their direct public website. Travel agencies never buy at rack rate; they negotiate B2B contracted net rates.",
    example: "A 4-star Gulmarg hotel with a rack rate of ₹14,000/- is contracted to Northern Shoveller at a B2B net rate of ₹8,500/-.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Net Rate",
    category: "manual_core",
    shortMeaning: "The confidential wholesale cost we pay a hotel, cab owner, or supplier before adding our company markup.",
    detailedMeaning: "The bottom-line direct cost of services. Freshers must protect net rates strictly and never disclose them to end clients or retail travelers.",
    example: "Package Costing Formula: Net Hotel Cost + Net Cab Cost + Net Union Cost + Company Markup = Selling Price.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Markup",
    category: "manual_core",
    shortMeaning: "The amount or percentage added to our net cost to establish the final selling price.",
    detailedMeaning: "Markup covers company overheads, payment gateway fees, operational contingencies, and net profit. In Kashmir tour packages, markup ranges between 15% and 25% for B2C retail leads.",
    example: "If net land cost is ₹40,000/- and we apply a 20% markup (₹8,000), the selling price is ₹48,000/-.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Margin",
    category: "manual_core",
    shortMeaning: "Profit expressed as a percentage share of the total selling price.",
    detailedMeaning: "Margin = (Profit / Selling Price) × 100. If selling price is ₹50,000 and profit is ₹10,000, the gross margin is 20%. Freshers are incentivized based on hitting minimum margin thresholds (15%+).",
    example: "Never drop package margin below 12% without written approval from your Sales Team Leader.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "B2B (Business to Business)",
    category: "manual_core",
    shortMeaning: "Selling tour inventory and land packages to other travel agents, resellers, or corporate partners.",
    detailedMeaning: "Wholesale transactions where Northern Shoveller acts as ground handler for sub-agents in other cities. B2B rates carry slim markups (₹1,500 - ₹3,000 per booking) but high volume.",
    example: "A retail travel agency in Ahmedabad books our Kashmir land package on B2B net rates to resell to their client.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "B2C (Business to Customer)",
    category: "manual_core",
    shortMeaning: "Selling customized travel packages directly to the individual traveler, family, or honeymoon couple.",
    detailedMeaning: "Direct-to-consumer sales resulting from website leads, Google Ads, or social media inquiries. B2C sales yield higher profit margins (18% - 25%) and require consultative sales pitches.",
    example: "In B2C calling, speed-to-lead under 5 minutes increases conversion rates by over 300%.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "EP, CP, MAP, AP (Meal Plans)",
    category: "manual_core",
    shortMeaning: "The 4 global hotel meal plan codes:\n• EP: Room Only\n• CP: Room + Breakfast\n• MAP: Room + Breakfast + Dinner (Kashmir Standard)\n• AP: All Meals (Breakfast + Lunch + Dinner)",
    detailedMeaning: "• EP (European Plan): Lodging only; no meals included.\n• CP (Continental Plan): Bed & Breakfast included.\n• MAP (Modified American Plan / Half Board): Room + Breakfast + Dinner included. This is the mandatory standard for Kashmir packages because hill stations lack safe night dining.\n• AP (American Plan / Full Board): All 3 meals included.",
    example: "Always quote MAP plan for Kashmir so clients are not forced to search for restaurants in freezing mountain nights.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Blackout Dates",
    category: "manual_core",
    shortMeaning: "Peak festival or holiday dates when contracted discounted rates and special offers are suspended.",
    detailedMeaning: "During peak periods such as Christmas/New Year (Dec 22 – Jan 2), Tulip Bloom (April), and Diwali week, hotels suspend contracted standard rates and apply mandatory holiday surcharges or Gala Dinners.",
    example: "Our standard 3-star tariff of ₹3,500/- does not apply during the December 24 to January 1 blackout dates.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Shikara",
    category: "manual_core",
    shortMeaning: "A traditional handcrafted wooden gondola boat used on Dal Lake and Nigeen Lake.",
    detailedMeaning: "Flat-bottomed cedar-wood boats fitted with padded velvet seats, curtains, and canopies. Used for leisurely sunset rides, visiting Char Chinar and the floating vegetable market, and transferring guests to houseboats.",
    example: "Every Northern Shoveller Kashmir package includes a complimentary 1-hour private sunset Shikara ride on Dal Lake.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Gondola",
    category: "manual_core",
    shortMeaning: "The world's second-highest cable car located in Gulmarg that carries guests up Mount Apharwat.",
    detailedMeaning: "Operated by the J&K Cable Car Corporation in two phases:\n• Phase 1 (Gulmarg to Kongdoori at 10,050 ft)\n• Phase 2 (Kongdoori to Apharwat Peak at 12,293 ft - snow summit).\nTickets must be booked 100% online in advance on the official govt portal.",
    example: "Remind clients that physical ticket counters are permanently closed and Phase 2 tickets sell out 3 weeks early.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "GI Tag (Geographical Indication)",
    category: "manual_core",
    shortMeaning: "An official intellectual property certification proving a product originates from a specific geographical region and meets authentic standards.",
    detailedMeaning: "Kashmir holds prestigious GI tags for Kashmiri Saffron (Kong), Kani Shawls, Pashmina Shawls, Walnut Wood Carvings, Khatamband ceiling woodwork, and Hand-Knotted Silk Carpets. Guarantees authenticity against machine-made fakes.",
    example: "Advise clients to check for the micro-laser GI tag QR label when investing in genuine hand-spun Pashmina shawls.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Yatra",
    category: "manual_core",
    shortMeaning: "A sacred Hindu pilgrimage journey undertaken with spiritual devotion.",
    detailedMeaning: "In Jammu & Kashmir, 'Yatra' primarily refers to the annual Shri Amarnathji Yatra (July-August) and the year-round pilgrimage to Shri Mata Vaishno Devi in Katra.",
    example: "During Amarnath Yatra months, NH-44 highway traffic follows regulated security convoy timings.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Darshan",
    category: "manual_core",
    shortMeaning: "The sacred viewing of a deity or holy sanctum in Hindu religious tradition.",
    detailedMeaning: "At Mata Vaishno Devi, Darshan refers to viewing the natural rock manifestations of the three Pindis (Maha Kali, Maha Lakshmi, and Maha Saraswati) inside the holy cave.",
    example: "Guests can opt for VIP Darshan passes or helicopter shuttle services to minimize queue times at the Bhawan.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Bhawan",
    category: "manual_core",
    shortMeaning: "The main sacred temple complex at the holy cave of Shri Mata Vaishno Devi atop Trikuta Mountain.",
    detailedMeaning: "Located 13 km uphill from the Katra base camp. Pilgrims trek, ride battery cars, or take helicopters to Sanjichhat to reach the Bhawan for holy Darshan.",
    example: "Accommodations at the Bhawan must be pre-booked online through the official SMVDSB shrine portal.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "SASB (Shri Amarnathji Shrine Board)",
    category: "manual_core",
    shortMeaning: "The statutory government board that administers, organizes, and secures the annual Amarnath Yatra pilgrimage.",
    detailedMeaning: "Chaired by the Lieutenant Governor of J&K. SASB issues Compulsory Health Certificates (CHC), manages pilgrim quotas, supervises medical camps, and issues helicopter tickets.",
    example: "All Amarnath pilgrims must complete SASB biometric registration and carry an approved medical fitness certificate.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "RFID Card",
    category: "manual_core",
    shortMeaning: "A Radio Frequency Identification tracking card worn by pilgrims during the Amarnath and Vaishno Devi Yatras.",
    detailedMeaning: "Mandated by security forces and shrine boards to monitor pilgrim movements, prevent stampedes, and ensure real-time tracking across mountain checkpoints.",
    example: "Pilgrims must collect their physical RFID card at Katra or Srinagar registration counters before starting the climb.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Langar",
    category: "manual_core",
    shortMeaning: "A free community kitchen that serves hygienic, hot vegetarian meals to all pilgrims without distinction.",
    detailedMeaning: "Organized by charitable welfare trusts (Bhandaras) from across India along the Yatra routes (Chandanwari, Baltal, Sheshnag, Panchtarni, and Katra). Serves fresh meals, hot milk, tea, and dry fruits 24 hours a day.",
    example: "Pilgrims trekking to the Amarnath cave can eat wholesome hot meals at non-stop voluntary Langars every 2 km.",
    source: "Chapter 10 Official Manual"
  },
  {
    term: "Pithoo and Palki",
    category: "manual_core",
    shortMeaning: "Traditional mountain transport services:\n• Pithoo: A porter who carries luggage or a child/elderly person in a woven back basket.\n• Palki (Palanquin): A cushioned chair carried by 4 human bearers.",
    detailedMeaning: "Essential assistance for elderly pilgrims and children who cannot walk steep mountain inclines (such as the 13 km Katra-to-Bhawan climb or Amarnath rocky trails). Rates are strictly regulated by government shrine boards.",
    example: "For senior citizens visiting Vaishno Devi or Amarnath, pre-booking a verified Palki ensures a smooth, dignified journey.",
    source: "Chapter 10 Official Manual"
  },

  // Hospitality & Room Plans
  {
    term: "EWB (Extra With Bed)",
    category: "hospitality",
    shortMeaning: "An extra adult sharing a double room provided with an additional mattress or rollaway cot.",
    detailedMeaning: "Standard room occupancy is 2 adults. When a 3rd adult shares the room, hotels charge an 'EWB' fee (typically 30% to 40% of the room rate), which covers an extra bed and full breakfast/dinner on MAP plan.",
    example: "Triple sharing room configuration: 1 Double Room + 1 EWB.",
    source: "Hospitality Trade Standard"
  },
  {
    term: "CWB (Child With Bed)",
    category: "hospitality",
    shortMeaning: "A child (usually aged 5 to 11) sharing the parents' room provided with a dedicated bed and meals.",
    detailedMeaning: "Charged at approximately 20% to 30% of the room tariff. The hotel sets up an extra folding cot or mattress and includes child buffet meals.",
    example: "Family of 2 Adults + 1 Child (9 yrs): Book 1 Double Room with CWB on MAP plan.",
    source: "Hospitality Trade Standard"
  },
  {
    term: "CNB (Child No Bed)",
    category: "hospitality",
    shortMeaning: "A child (usually under 5 years) sharing the parents' bed without an extra cot.",
    detailedMeaning: "Most hotels allow kids under 5 years complimentary on CNB basis. For kids aged 5–10 without bed, hotels charge a nominal meal charge for breakfast and dinner.",
    example: "Toddlers under 5 years travel free on CNB basis in all our 3-star and 4-star properties.",
    source: "Hospitality Trade Standard"
  },
  {
    term: "Bukhari",
    category: "hospitality",
    shortMeaning: "A traditional Kashmiri tin or cast-iron wood-burning stove with a chimney pipe.",
    detailedMeaning: "The iconic traditional heating system used in Kashmiri heritage houseboats and mountain cottages. Burning aromatic wood logs or pine embers, it radiates cozy, radiant warmth throughout freezing winter nights.",
    example: "Guests love the vintage aroma and romantic crackle of a warm Bukhari in a Dal Lake houseboat during snowfall.",
    source: "Kashmiri Hospitality Heritage"
  },
  {
    term: "Electric Bed Warmer",
    category: "hospitality",
    shortMeaning: "A dual-temperature electric heating blanket placed between the mattress and bottom bedsheet.",
    detailedMeaning: "Standard winter heating equipment in all verified 3-star and 4-star hotels in Kashmir. Keeps the bed toasty warm at 35°C–40°C even when outside room temperatures dip to freezing.",
    example: "All our contracted 3-star deluxe rooms feature electric bed warmers with independent left/right dual controls.",
    source: "Kashmir Winter Hospitality"
  },

  // Transport & Fleet Logistics
  {
    term: "Driver DA (Daily Allowance)",
    category: "transport",
    shortMeaning: "A daily food and overnight lodging allowance paid to the commercial cab chauffeur.",
    detailedMeaning: "All Northern Shoveller packages are all-inclusive: vehicle fuel, state road taxes, parking fees, toll taxes, and driver DA are 100% pre-paid so guests never pay extra cash to drivers.",
    example: "Ensure clients know driver DA is fully included in our contract; tips are purely voluntary based on good service.",
    source: "Fleet Operations Standard"
  },
  {
    term: "Taxi Union Territory Rule",
    category: "transport",
    shortMeaning: "Local regulatory bylaws reserving internal sightseeing exclusively for local valley taxi cabs.",
    detailedMeaning: "In Pahalgam (Aru, Betaab, Chandanwari) and Sonamarg (Zero Point / Zoji La), local taxi unions prohibit outside Srinagar-registered vehicles to protect local livelihoods. Guests take local union cabs for these internal spots.",
    example: "Always clarify in writing that Pahalgam union cabs are direct-payable or pre-purchased as an add-on.",
    source: "J&K Transport Bylaws"
  },
  {
    term: "Tangmarg Chain Cab",
    category: "transport",
    shortMeaning: "A 4x4 vehicle fitted with steel tire chains required to ascend the frozen Tangmarg-to-Gulmarg ghat road.",
    detailedMeaning: "During winter snow spells (Dec–Feb), normal 2WD sedans cannot safely climb the steep, icy 12 km incline. Traffic Police restricts ascent to chained 4x4 vehicles.",
    example: "In winter packages, advise clients about the brief vehicle change at Tangmarg for snow safety.",
    source: "Traffic Police Winter Advisory"
  },

  // Kashmiri Culture & Food
  {
    term: "Wazwan",
    category: "culture_food",
    shortMeaning: "The royal multi-course banquet of Kashmiri culinary art, traditionally prepared by master chefs (Wazas).",
    detailedMeaning: "Comprising up to 36 distinct dishes, mostly delicate preparations of tender lamb slow-cooked over wood fires. Key dishes include Rogan Josh, Rista, Gushtaba, Tabak Maaz, and Kashmiri Pulao, served on a copper Trami.",
    example: "Recommend an authentic mini-Wazwan platter at Ahdoos or Mughal Darbar in Srinagar.",
    source: "Kashmiri Culinary Culture"
  },
  {
    term: "Kahwa",
    category: "culture_food",
    shortMeaning: "The traditional golden green tea of Kashmir infused with saffron, crushed almonds, cardamom, and cinnamon.",
    detailedMeaning: "Served as a ceremonial sign of hospitality to guests arriving at houseboats and hotels. Naturally warming and aids digestion in cold mountain weather.",
    example: "A complimentary hot cup of saffron Kahwa is served to our guests upon check-in at every houseboat.",
    source: "Kashmiri Hospitality Heritage"
  },
  {
    term: "Noon Chai (Pink Salt Tea)",
    category: "culture_food",
    shortMeaning: "The traditional pink-colored salted tea brewed with special green tea leaves, baking soda, milk, and sea salt.",
    detailedMeaning: "An everyday morning staple of Kashmiri households, savored alongside freshly baked local bakery breads such as Girda, Lavasa, and Bakarkhani.",
    example: "Encourage food-loving travelers to try authentic Noon Chai at local bakeries near Jama Masjid in Old Srinagar.",
    source: "Kashmiri Culinary Culture"
  },
  {
    term: "Kangri",
    category: "culture_food",
    shortMeaning: "A traditional portable personal heater consisting of an earthen pot filled with burning charcoal embers encased in woven willow wicker.",
    detailedMeaning: "Carried by locals underneath their woolen Phiran cloaks during sub-zero winters. A living cultural symbol of Kashmir's artisan craftsmanship.",
    example: "Kangris woven in Charar-i-Sharief are famous throughout Kashmir for their exquisite wicker weaving.",
    source: "Kashmiri Material Culture"
  },
  {
    term: "Phiran",
    category: "culture_food",
    shortMeaning: "A long, loose traditional woolen cloak worn by Kashmiri men and women to stay warm in winter.",
    detailedMeaning: "Extending below the knees with wide sleeves, often embellished with exquisite Tilla needle embroidery for women. Tourists love wearing rental Phirans for souvenir photos.",
    example: "Guests can rent traditional embroidered Phirans with jewelry for souvenir photo shoots in Mughal gardens.",
    source: "Kashmiri Traditional Costume"
  },
  {
    term: "Chilla-i-Kalan",
    category: "culture_food",
    shortMeaning: "The 40-day period of harshest, most severe winter in the Kashmir Valley, lasting from December 21 to January 31.",
    detailedMeaning: "Characterized by sub-zero night temperatures, frequent heavy snowfalls, frozen water pipes, and icy landscapes. Followed by the 20-day 'Chilla-i-Khurd' (small cold) and 10-day 'Chilla-i-Bache' (baby cold).",
    example: "Chilla-i-Kalan is the golden window for travelers dreaming of skiing and living in a real-life snow globe.",
    source: "Kashmiri Winter Calendar"
  },

  // Sales & CRM Terminology
  {
    term: "Speed-to-Lead (5-Minute Rule)",
    category: "sales_crm",
    shortMeaning: "The agency standard of contacting an inbound travel inquiry within 5 minutes of receipt.",
    detailedMeaning: "Travel shoppers inquire on multiple travel websites simultaneously. Calling or WhatsApping within 5 minutes increases conversion rates by 391% compared to waiting 30 minutes.",
    example: "Every fresher must log into the lead portal and respond to fresh inquiries within 5 minutes flat.",
    source: "Northern Shoveller Sales SOP"
  },
  {
    term: "BANT Qualification",
    category: "sales_crm",
    shortMeaning: "The 4-step sales qualification framework:\n• Budget (spending capacity)\n• Authority (is lead the decision maker?)\n• Need (dates, pax, hotel preference)\n• Timeline (travel month and urgency).",
    detailedMeaning: "Enables trip advisors to quickly identify serious buyers, filter out window shoppers, and tailor the right hotel category (3★ vs 4★ vs 5★) without wasting time.",
    example: "Apply BANT qualification during the first 3 minutes of your phone discovery call.",
    source: "Sales Training SOP"
  },
  {
    term: "DSR (Daily Sales Report)",
    category: "sales_crm",
    shortMeaning: "The mandatory evening performance report submitted by every sales associate to their Team Leader.",
    detailedMeaning: "Summarizes daily calling metrics: Total Leads Dialed, Calls Connected, Proposals Sent, Follow-ups Done, and Token Bookings Closed, along with pipeline revenue.",
    example: "DSR must be submitted in the agency team group every evening by 06:30 PM sharp.",
    source: "Northern Shoveller Operations SOP"
  }
];
