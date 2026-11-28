import React, { useState } from 'react';
import { jkDistricts, seasonalPitchData } from '../data/districtsData';
import { RegionalMapHub } from './RegionalMapHub';
import { Search, MapPin, Compass, Snowflake, Sun, CloudRain, Sparkles, AlertTriangle, X, Info, Utensils, PlaneTakeoff, Train, Car } from 'lucide-react';

export const DestinationWiki = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [activeSeason, setActiveSeason] = useState('spring');

  const filteredDistricts = jkDistricts.filter((district) => {
    const matchesDivision =
      selectedDivision === 'All' || district.division === selectedDivision;
    const matchesSearch =
      district.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      district.overview.toLowerCase().includes(searchTerm.toLowerCase()) ||
      district.famousSpots.some((spot) =>
        spot.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      district.offbeatSpots.some((spot) =>
        spot.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesDivision && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner: Cultural & Historical Master Pitch */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Destination Encyclopedia & Sales Masterclass
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Selling Paradise on Earth: The Spirit of Jammu & Kashmir
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            <span className="text-amber-400 font-semibold italic">"Agar firdaus bar roo-e zameen ast, hameen ast-o hameen ast-o hameen ast"</span> — When Emperor Jahangir uttered these words, he defined Kashmir forever. From the 8th-century sun temples of Lalitaditya to the Mughal terraced gardens, ancient Sufi shrines, the 36-course royal <strong className="text-white">Wazwan</strong> feast, and world-renowned <strong className="text-white">Pashmina & Saffron</strong>, your goal as a travel advisor is not merely selling hotel rooms — it is inviting travelers into an unforgettable sensory journey.
          </p>

          {/* Quick Connectivity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 flex items-start gap-3">
              <PlaneTakeoff className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">By Air (SXR & IXJ)</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Direct flights connect Srinagar (SXR) & Jammu (IXJ) with Delhi, Mumbai, Bengaluru, Ahmedabad & Chandigarh.
                </p>
              </div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 flex items-start gap-3">
              <Train className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">By Rail (USBRL)</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Vande Bharat & Superfast trains to Jammu & Katra (SVDK). Direct line across the world's highest Chenab Rail Bridge.
                </p>
              </div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 flex items-start gap-3">
              <Car className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">By Road (NH-44)</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  4-lane highway with Chenani-Nashri (9.28 km) & Banihal-Qazigund (8.45 km) tunnels bypassing mountain passes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter 3 Schematic Radial Map & Regional Hubs (Page 6 Map & Extended Regions) */}
      <RegionalMapHub />

      {/* 4-Season Pitch Guide */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" />
              Why Travel to Kashmir? (The 4-Season Pitch Matrix)
            </h3>
            <p className="text-xs text-slate-400">
              Select a season to get instant talking points and customer hooks based on the client's planned travel month.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {Object.entries(seasonalPitchData).map(([key, data]) => {
            const isSelected = activeSeason === key;
            return (
              <button
                key={key}
                onClick={() => setActiveSeason(key)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {key}
                  </span>
                  {key === 'spring' && <Sparkles className="w-4 h-4 text-pink-400" />}
                  {key === 'summer' && <Sun className="w-4 h-4 text-amber-400" />}
                  {key === 'autumn' && <CloudRain className="w-4 h-4 text-orange-400" />}
                  {key === 'winter' && <Snowflake className="w-4 h-4 text-sky-400" />}
                </div>
                <h4 className="text-sm font-semibold text-white mt-1">{data.title.split(':')[0]}</h4>
                <span className="text-[11px] text-slate-400 block mt-0.5">{data.months}</span>
              </button>
            );
          })}
        </div>

        {/* Active Season Pitch Details */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 md:p-5 flex flex-col md:flex-row gap-5 items-start">
          <div className="md:w-1/3 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Season Overview
            </span>
            <h4 className="text-base font-bold text-white">{seasonalPitchData[activeSeason].title}</h4>
            <div className="text-xs text-slate-300 space-y-1">
              <p>🗓️ <span className="text-slate-400">Duration:</span> {seasonalPitchData[activeSeason].months}</p>
              <p>🌡️ <span className="text-slate-400">Average Temp:</span> {seasonalPitchData[activeSeason].temperature}</p>
            </div>
            <ul className="text-xs text-slate-300 space-y-1 pt-1 list-disc list-inside">
              {seasonalPitchData[activeSeason].highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="md:w-2/3 bg-slate-900/80 p-4 rounded-xl border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Pitch Hook to Close the Client
            </div>
            <p className="text-sm font-medium text-amber-100 italic">
              "{seasonalPitchData[activeSeason].hook}"
            </p>
            <div className="text-[11px] text-slate-400 pt-1">
              💡 <em>Trip Advisor Tip: Mention this hook in the first 2 minutes of your phone call to build vivid visualization!</em>
            </div>
          </div>
        </div>
      </div>

      {/* District Explorer & Search */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              Complete District-by-District Guide (All 20 Districts)
            </h3>
            <p className="text-xs text-slate-400">
              Browse famous landmarks, hidden offbeat spots, and critical local taxi union rules for every district.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Division Filters */}
            {['All', 'Kashmir Valley', 'Jammu Region'].map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedDivision === div
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {div}
              </button>
            ))}

            {/* Search Input */}
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search attraction, district..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800 text-xs text-white rounded-lg pl-9 pr-3 py-2 border border-slate-700 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* District Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDistricts.map((district) => (
            <div
              key={district.id}
              onClick={() => setSelectedDistrict(district)}
              className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-amber-500/50 rounded-xl p-5 space-y-3 cursor-pointer transition-all hover:shadow-xl hover:shadow-amber-500/5 group"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {district.division}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1.5 group-hover:text-amber-400 transition-colors">
                    {district.name}
                  </h4>
                </div>
                <span className="text-[11px] text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                  {district.altitude}
                </span>
              </div>

              <p className="text-xs text-amber-200/80 font-medium italic">
                "{district.tagline}"
              </p>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {district.overview}
              </p>

              <div className="pt-2 border-t border-slate-700/50 flex flex-wrap gap-1.5">
                {district.famousSpots.slice(0, 3).map((spot, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-slate-900/90 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                  >
                    📍 {spot.name.split('(')[0]}
                  </span>
                ))}
                {district.famousSpots.length > 3 && (
                  <span className="text-[10px] text-amber-400 font-semibold self-center">
                    +{district.famousSpots.length - 3} more
                  </span>
                )}
              </div>

              {district.unionRules && (
                <div className="flex items-center gap-1.5 text-[11px] text-amber-300/90 bg-amber-950/30 p-2 rounded border border-amber-500/20">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">Union Rules Apply (Click to view)</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* District Detail Modal */}
      {selectedDistrict && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] mobile-scroll-y overscroll-contain p-4 sm:p-6 space-y-6 shadow-2xl relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedDistrict(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  {selectedDistrict.division}
                </span>
                <span className="text-xs text-slate-400">Altitude: {selectedDistrict.altitude}</span>
              </div>
              <h3 className="text-2xl font-black text-white mt-2">
                {selectedDistrict.name}
              </h3>
              <p className="text-sm text-amber-300/90 font-medium mt-0.5 italic">
                "{selectedDistrict.tagline}"
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {selectedDistrict.overview}
              </p>
            </div>

            {/* Key Trip Details */}
            <div className="grid grid-cols-2 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 text-xs text-slate-300">
              <div>
                <span className="font-semibold text-slate-400 block">Best Time to Visit:</span>
                <span className="text-white font-medium">{selectedDistrict.bestTime}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-400 block">Ideal Stay Duration:</span>
                <span className="text-white font-medium">{selectedDistrict.idealDuration}</span>
              </div>
            </div>

            {/* Famous Spots */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" /> Top Famous Attractions
              </h4>
              <div className="space-y-2.5">
                {selectedDistrict.famousSpots.map((spot, idx) => (
                  <div key={idx} className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/70 space-y-1.5">
                    <h5 className="text-sm font-bold text-white">{spot.name}</h5>
                    <p className="text-xs text-slate-300 leading-relaxed">{spot.desc}</p>
                    {spot.sellingTip && (
                      <div className="flex items-start gap-1.5 text-[11px] text-amber-300 font-medium bg-amber-500/10 p-2 rounded border border-amber-500/20">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>Sales Tip: {spot.sellingTip}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Offbeat Secrets */}
            {selectedDistrict.offbeatSpots?.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 text-emerald-400">
                  <Compass className="w-4 h-4" /> Hidden & Offbeat Secrets
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {selectedDistrict.offbeatSpots.map((spot, idx) => (
                    <div key={idx} className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                      <h5 className="text-xs font-bold text-emerald-300">{spot.name}</h5>
                      <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{spot.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Union Taxi & Operational Rules */}
            {selectedDistrict.unionRules && (
              <div className="bg-rose-950/30 border border-rose-500/40 p-4 rounded-xl space-y-1.5">
                <div className="flex items-center gap-2 text-rose-300 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-rose-400" /> Mandatory Local Union Taxi Regulations
                </div>
                <p className="text-xs text-rose-100/90 leading-relaxed">
                  {selectedDistrict.unionRules}
                </p>
              </div>
            )}

            {/* Food & Shopping */}
            <div className="bg-slate-800/40 border border-slate-700/50 p-3.5 rounded-xl flex items-start gap-3 text-xs">
              <Utensils className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block uppercase tracking-wider text-[11px]">
                  Local Food Specialties & Souvenirs to Pitch
                </span>
                <p className="text-slate-300 mt-0.5">{selectedDistrict.foodShopping}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
