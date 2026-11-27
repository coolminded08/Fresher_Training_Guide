import React, { useState } from 'react';
import { hospitalityConcepts, starTiersBreakdown, verifiedHotelsDatabase } from '../data/hotelsData';
import { BedDouble, Building, Star, Search, MapPin, CheckCircle2, Copy, Sparkles, ShieldCheck, Flame, Utensils, Info, Check, Filter } from 'lucide-react';

export const HotelDirectory = () => {
  const [selectedDestination, setSelectedDestination] = useState('all');
  const [selectedTier, setSelectedTier] = useState('all');
  const [searchHotel, setSearchHotel] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' or 'concepts'

  // Flatten hotels for search and filter
  let allHotels = [];
  Object.entries(verifiedHotelsDatabase).forEach(([destKey, list]) => {
    list.forEach((h) => {
      allHotels.push({ ...h, destinationKey: destKey });
    });
  });

  const filteredHotels = allHotels.filter((hotel) => {
    const matchesDest =
      selectedDestination === 'all' || hotel.destinationKey === selectedDestination;
    const matchesTier =
      selectedTier === 'all' || hotel.tier.toLowerCase().includes(selectedTier.toLowerCase());
    const matchesSearch =
      hotel.name.toLowerCase().includes(searchHotel.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchHotel.toLowerCase()) ||
      hotel.overview.toLowerCase().includes(searchHotel.toLowerCase());
    return matchesDest && matchesTier && matchesSearch;
  });

  const copyHotelPitch = (hotel) => {
    const text = `🏨 *Hotel Recommendation: ${hotel.name}*
📍 *Location:* ${hotel.location}
⭐ *Category:* ${hotel.tier}
💰 *Typical B2B/B2C Tariff:* ${hotel.priceRange}

✨ *Key Amenities:*
${hotel.amenities.map((a) => `• ${a}`).join('\n')}

📝 *Property Overview:*
${hotel.overview}

💡 *Advisor Note:* "${hotel.advisorTip}"`;

    navigator.clipboard.writeText(text);
    setCopiedId(hotel.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <BedDouble className="w-3.5 h-3.5 text-amber-400" /> Chapter 4: Hotels, Stays & Property Directory
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Kashmir Hotels & Stays Master Guide: Categories, Star Tiers & Verified Properties
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Understand what terms like <em>Property</em>, <em>Resort</em>, <em>3-Star</em>, <em>4-Star</em>, and <em>Heritage Houseboat</em> truly mean in Kashmir's mountain terrain. Explore verified hotels in Srinagar, Gulmarg, Pahalgam, Sonamarg, Gurez, and Katra.
          </p>
        </div>
      </div>

      {/* Main Switcher: Educational Concepts vs Hotel Directory */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('directory')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'directory'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Verified Hotels Directory ({allHotels.length} Properties)</span>
        </button>

        <button
          onClick={() => setActiveTab('concepts')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'concepts'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Info className="w-4 h-4" />
          <span>Hospitality 101: Star Ratings & Meal Plans Explained</span>
        </button>
      </div>

      {/* VIEW 1: VERIFIED HOTEL DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 md:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Destination Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-wider mr-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" /> Destination:
                </span>
                {[
                  { key: 'all', label: 'All Destinations' },
                  { key: 'srinagar', label: 'Srinagar' },
                  { key: 'gulmarg', label: 'Gulmarg' },
                  { key: 'pahalgam', label: 'Pahalgam' },
                  { key: 'sonamarg', label: 'Sonamarg' },
                  { key: 'gurez', label: 'Gurez Valley' },
                  { key: 'katra', label: 'Katra (Vaishno)' }
                ].map((d) => (
                  <button
                    key={d.key}
                    onClick={() => setSelectedDestination(d.key)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer ${
                      selectedDestination === d.key
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search hotel name, location..."
                  value={searchHotel}
                  onChange={(e) => setSearchHotel(e.target.value)}
                  className="w-full bg-slate-900 text-xs text-white rounded-lg pl-9 pr-3 py-2 border border-slate-700 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Star Tier Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs pt-1 border-t border-slate-700/60">
              <span className="text-slate-400 font-semibold uppercase tracking-wider mr-1 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" /> Star Category:
              </span>
              {[
                { key: 'all', label: 'All Categories' },
                { key: '5-star', label: '5-Star Luxury' },
                { key: '4-star', label: '4-Star Super Deluxe' },
                { key: '3-star', label: '3-Star Deluxe' },
                { key: 'houseboat', label: 'Deluxe Houseboats' }
              ].map((tier) => (
                <button
                  key={tier.key}
                  onClick={() => setSelectedTier(tier.key)}
                  className={`px-2.5 py-1 rounded font-semibold transition-all whitespace-nowrap cursor-pointer text-[11px] ${
                    selectedTier === tier.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900/60 text-slate-400 hover:text-white'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hotel Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredHotels.map((hotel) => (
              <div
                key={hotel.id}
                className="bg-slate-800/70 border border-slate-700/80 rounded-2xl p-5 space-y-4 hover:border-amber-500/50 transition-all hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {hotel.tier}
                      </span>
                      <h3 className="text-base font-bold text-white mt-1.5">{hotel.name}</h3>
                      <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-rose-400 shrink-0" /> {hotel.location}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-emerald-400 block font-mono">
                        {hotel.priceRange.split('/')[0]}
                      </span>
                      <span className="text-[10px] text-slate-400">approx tariff</span>
                    </div>
                  </div>

                  {/* Overview Description */}
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {hotel.overview}
                  </p>

                  {/* Amenities Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {hotel.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-900/80 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                      >
                        ✔ {amenity}
                      </span>
                    ))}
                  </div>

                  {/* Advisor Pitch Tip Box */}
                  <div className="bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-xl text-xs text-amber-200">
                    <span className="font-bold text-amber-400 block text-[10px] uppercase tracking-wider">
                      💡 Advisor Selling Tip:
                    </span>
                    <p className="mt-0.5 text-[11px] leading-relaxed italic">
                      "{hotel.advisorTip}"
                    </p>
                  </div>
                </div>

                {/* Copy Button */}
                <div className="pt-2 border-t border-slate-700/60">
                  <button
                    onClick={() => copyHotelPitch(hotel)}
                    className="w-full bg-slate-800 hover:bg-amber-500 text-slate-200 hover:text-slate-950 font-bold py-2 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border border-slate-700 hover:border-amber-400 cursor-pointer shadow-md"
                  >
                    {copiedId === hotel.id ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedId === hotel.id ? 'Hotel Details Copied!' : 'Copy Hotel Pitch for Client'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredHotels.length === 0 && (
            <div className="bg-slate-900/80 p-12 text-center rounded-2xl border border-slate-800 text-slate-400 text-sm">
              No hotels matched your selected destination and category filter. Try clearing the search or switching filters.
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: HOSPITALITY CONCEPTS & DEFINITIONS (EDUCATIONAL) */}
      {activeTab === 'concepts' && (
        <div className="space-y-6">
          {/* Concept Cards Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> What is a Hotel, Property, Resort, and Category?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.values(hospitalityConcepts).map((concept, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/70 border border-slate-700/80 rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded">
                      Concept #{idx + 1}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white">{concept.term}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{concept.definition}</p>
                  <div className="text-[11px] text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <strong>Industry Trait:</strong> {concept.keyTrait}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Star Tiers Compared */}
          <div className="space-y-3 pt-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" /> What Star Categories Really Mean in Kashmir (HRACC Framework)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {starTiersBreakdown.map((tier, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded">
                      {tier.badge}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{tier.tier}</h4>

                  <div className="space-y-1.5 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <p>📐 <strong>Room Size:</strong> {tier.roomSize}</p>
                    <p>🔥 <strong>Heating:</strong> {tier.heatingSystem}</p>
                    <p>🚿 <strong>Bathroom:</strong> {tier.bathroom}</p>
                    <p>🍽️ <strong>Dining:</strong> {tier.dining}</p>
                    {tier.locationCompare && <p>🌊 <strong>Lake Nuance:</strong> {tier.locationCompare}</p>}
                  </div>

                  <div className="text-xs text-slate-300">
                    <strong className="text-white">🎯 Best For:</strong> {tier.bestFor}
                  </div>

                  <div className="text-[11px] text-amber-200 bg-amber-950/20 p-2.5 rounded-lg border border-amber-500/30">
                    <strong>Advisor Checklist:</strong> {tier.whatToVerify}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Meal Plans & Room Policies */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Utensils className="w-4 h-4 text-amber-400" /> Room Meal Plans, Occupancy & Surcharges
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <span className="font-bold text-amber-400 text-sm block">EP (European Plan)</span>
                <span className="text-slate-400 block font-medium">Room Only</span>
                <p className="text-slate-300">No meals included. Rarely recommended for hill resorts because outside dinner is expensive.</p>
              </div>

              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <span className="font-bold text-amber-400 text-sm block">CP (Continental Plan)</span>
                <span className="text-slate-400 block font-medium">Room + Daily Breakfast</span>
                <p className="text-slate-300">Guests eat breakfast at hotel and explore lunch/dinner at local restaurants.</p>
              </div>

              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <span className="font-bold text-emerald-400 text-sm block">MAP (Modified American)</span>
                <span className="text-slate-400 block font-medium">Breakfast + Dinner</span>
                <p className="text-emerald-200">The gold standard for Kashmir packages! Hot dinner awaits tired guests after mountain touring.</p>
              </div>

              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 space-y-1">
                <span className="font-bold text-amber-400 text-sm block">AP (American Plan)</span>
                <span className="text-slate-400 block font-medium">All 3 Meals Included</span>
                <p className="text-slate-300">Breakfast, Lunch, and Dinner. Used mainly in remote Gurez camps or all-inclusive resorts.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
                <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Occupancy Terminology (EWB, CWB, CNB)
                </h5>
                <p className="text-slate-300">
                  • <strong>Extra Adult with Bed (EWB):</strong> 35%–40% room tariff. Extra mattress/bed added to room. Saves ~25% vs 2 rooms.<br />
                  • <strong>Child with Bed (CWB):</strong> Ages 6–11, roughly 30%–35% of room rate.<br />
                  • <strong>Child without Bed (CNB):</strong> Ages 5 and under. Free room stay; breakfast nominal.
                </p>
              </div>

              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
                <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Peak Season Surges & Gala Dinners
                </h5>
                <p className="text-slate-300">
                  • <strong>Tulip Festival (Late March - April):</strong> Srinagar hotels surge 25%–40%.<br />
                  • <strong>Mandatory Gala Dinners (24 & 31 Dec):</strong> Most 3★ to 5★ properties charge mandatory ₹2,500–₹6,500/pax gala dinner supplement. Always bill this in Christmas/New Year quotes!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
