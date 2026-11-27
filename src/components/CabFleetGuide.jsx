import React, { useState } from 'react';
import { cabsFleetData, unionRegulationsData, cabOperationalRules } from '../data/cabsData';
import { Car, Users, Luggage, ShieldAlert, Sparkles, CheckCircle2, AlertTriangle, Copy, Fuel, Fan, Compass, Info, Check, X } from 'lucide-react';

export const CabFleetGuide = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  // Interactive Cab Matchmaker state
  const [calcPax, setCalcPax] = useState(4);
  const [calcBags, setCalcBags] = useState(3);

  const categories = [
    'All',
    'Sedan',
    'Ertiga',
    'Sumo',
    'Innova',
    'Luxury',
    'Tempo',
    'Urbania'
  ];

  const filteredCabs = cabsFleetData.filter((cab) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Sedan') return cab.id.includes('sedan');
    if (selectedCategory === 'Ertiga') return cab.id.includes('ertiga');
    if (selectedCategory === 'Sumo') return cab.id.includes('sumo');
    if (selectedCategory === 'Innova') return cab.id.includes('innova');
    if (selectedCategory === 'Luxury') return cab.id.includes('crysta') || cab.id.includes('luxury');
    if (selectedCategory === 'Tempo') return cab.id.includes('tempo');
    if (selectedCategory === 'Urbania') return cab.id.includes('urbania');
    return true;
  });

  // Recommendation logic
  const getRecommendation = (pax, bags) => {
    if (pax <= 2 && bags <= 2) {
      return {
        vehicle: 'Swift Dzire / Toyota Etios (Sedan)',
        note: 'Perfect for couples. Economical, nimble, and ample boot space for 2 bags.'
      };
    }
    if (pax <= 4 && bags <= 3) {
      return {
        vehicle: 'Maruti Suzuki Ertiga (MUV)',
        note: 'Best value for 4 passengers with comfortable 2nd-row seating and luggage.'
      };
    }
    if (pax <= 5 || bags >= 4) {
      return {
        vehicle: 'Toyota Innova / Innova Crysta (SUV)',
        note: 'Top comfort choice for 4-5 adults. Superior suspension, plenty of legroom and roof carrier.'
      };
    }
    if (pax >= 6 && pax <= 8) {
      return {
        vehicle: 'Tata Sumo Gold (Budget) OR Innova Crysta (Dual Cars) OR Urbania 10-Seater',
        note: 'Sumo for tough mountain routes / budget, or Force Urbania for luxury executive comfort.'
      };
    }
    if (pax > 8 && pax <= 12) {
      return {
        vehicle: 'Force Tempo Traveller 12-Seater OR Force Urbania',
        note: 'All passengers travel together in high-roof comfort with dedicated luggage bay.'
      };
    }
    return {
      vehicle: 'Tempo Traveller 17-Seater / 26-Seater Mini-Coach',
      note: 'Ideal for large corporate, student, or wedding group delegations.'
    };
  };

  const currentRecommendation = getRecommendation(calcPax, calcBags);

  const copyCabPitch = (cab) => {
    const text = `🚗 *Vehicle Details: ${cab.models}*
🏷️ *Category:* ${cab.category}
👥 *Seating Capacity:* Up to ${cab.maxPassengers} Passengers (Recommended: ${cab.maxComfortPax} Pax)
🧳 *Luggage:* ${cab.luggageCapacity}
❄️ *AC & Climate:* ${cab.acType}
💰 *Average Rate:* ${cab.dailyRateAvg}

✨ *Why Choose This Cab:*
${cab.strengths.map((s) => `• ${s}`).join('\n')}

📍 *Route Compatibility:*
• Srinagar City: ${cab.routeSuitability.srinagarCity}
• Srinagar - Gulmarg - Pahalgam: ${cab.routeSuitability.srinagarToPahalgam}
• Sonamarg & Alpine Routes: ${cab.routeSuitability.srinagarToSonamarg}

💡 *Advisor Note:* "${cab.salesPitchHook}"`;

    navigator.clipboard.writeText(text);
    setCopiedId(cab.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
            <Car className="w-3.5 h-3.5 text-blue-400" /> Kashmir Cabs, Fleet Guide & Union Operations
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Complete Kashmir Transport Fleet Guide: From Dzire & Ertiga to Sumo, Crysta & Urbania
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Transportation is 40% of the customer's holiday experience and 35% of total package cost. Master every vehicle class, passenger capacity, luggage thresholds, mountain AC norms, and the mandatory local taxi union rules in Pahalgam, Sonamarg, and Gulmarg.
          </p>
        </div>
      </div>

      {/* Interactive Matchmaker Widget */}
      <div className="bg-slate-800/80 border border-blue-500/30 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Quick Cab Matchmaker (Prevent Client Squeezing)
          </div>
          <span className="text-[11px] text-slate-400">Instant Hill Capacity Recommendation</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">
              Number of Passengers (Adults + Kids):
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="20"
                value={calcPax}
                onChange={(e) => setCalcPax(parseInt(e.target.value) || 1)}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <span className="w-12 text-center bg-slate-900 border border-slate-700 rounded py-1 text-xs font-bold text-white">
                {calcPax} Pax
              </span>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">
              Number of Luggage Suitcases / Bags:
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="15"
                value={calcBags}
                onChange={(e) => setCalcBags(parseInt(e.target.value) || 1)}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <span className="w-12 text-center bg-slate-900 border border-slate-700 rounded py-1 text-xs font-bold text-white">
                {calcBags} Bags
              </span>
            </div>
          </div>

          {/* Recommendation Output Box */}
          <div className="bg-slate-900/90 p-3.5 rounded-xl border border-blue-500/40 space-y-1">
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">
              Recommended Fleet Match:
            </span>
            <div className="text-sm font-bold text-white truncate">
              {currentRecommendation.vehicle}
            </div>
            <p className="text-[11px] text-slate-300 leading-tight">
              {currentRecommendation.note}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2 flex items-center gap-1">
          <Car className="w-3.5 h-3.5" /> Fleet Category:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-blue-500 text-slate-950 font-bold shadow-md shadow-blue-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Fleet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCabs.map((cab) => (
          <div
            key={cab.id}
            className="bg-slate-800/70 border border-slate-700/80 rounded-2xl p-5 space-y-4 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/20">
                    {cab.badge}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">
                    {cab.models}
                  </h3>
                  <span className="text-xs text-slate-400 block font-medium">
                    {cab.category}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-400 block">
                    {cab.dailyRateAvg.split('/')[0]}
                  </span>
                  <span className="text-[10px] text-slate-400">per day</span>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-xs text-amber-200/90 font-medium italic">
                "{cab.tagline}"
              </p>

              {/* Specs Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800 flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="text-slate-300">
                    <strong>{cab.maxComfortPax}</strong> to <strong>{cab.maxPassengers}</strong> Pax
                  </span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800 flex items-center gap-2">
                  <Luggage className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="text-slate-300 truncate" title={cab.luggageCapacity}>
                    Luggage Supported
                  </span>
                </div>
              </div>

              {/* Luggage Details */}
              <div className="text-[11px] text-slate-300 bg-slate-900/50 p-2.5 rounded-lg border border-slate-800">
                🧳 <strong>Luggage Threshold:</strong> {cab.luggageCapacity}
              </div>

              {/* Key Strengths */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Why Book This Cab:
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {cab.strengths.slice(0, 2).map((s, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Route Compatibility Chips */}
              <div className="pt-2 border-t border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Route Suitability:
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <span className="bg-slate-900 p-1.5 rounded border border-slate-800 text-slate-300">
                    🏔️ Gulmarg: {cab.routeSuitability.srinagarToGulmarg.split('(')[0]}
                  </span>
                  <span className="bg-slate-900 p-1.5 rounded border border-slate-800 text-slate-300">
                    🌊 Pahalgam: {cab.routeSuitability.srinagarToPahalgam}
                  </span>
                  <span className="bg-slate-900 p-1.5 rounded border border-slate-800 text-slate-300">
                    🌲 Gurez: {cab.routeSuitability.gurezValley}
                  </span>
                  <span className="bg-slate-900 p-1.5 rounded border border-slate-800 text-slate-300">
                    ❄️ Sonamarg: {cab.routeSuitability.srinagarToSonamarg}
                  </span>
                </div>
              </div>
            </div>

            {/* Copy Button */}
            <div className="pt-3 border-t border-slate-700/60">
              <button
                onClick={() => copyCabPitch(cab)}
                className="w-full bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white font-bold py-2 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border border-slate-700 hover:border-blue-500 cursor-pointer shadow-md"
              >
                {copiedId === cab.id ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-blue-400" />}
                <span>{copiedId === cab.id ? 'Specs Copied!' : 'Copy Cab Pitch for WhatsApp'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mandatory Kashmir Union Taxi Rules Banner */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              Critical Kashmir Taxi Stand Union Regulations (Must-Know)
            </h3>
            <p className="text-xs text-slate-400">
              Explain these 3 rules upfront to every client. Transparency avoids 100% of customer disputes during on-ground travel!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {unionRegulationsData.map((union, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 border border-amber-500/30 rounded-2xl p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {union.badge}
                  </span>
                  <span className="text-xs font-bold text-white">{union.location}</span>
                </div>

                <div className="bg-amber-950/20 border border-amber-500/30 p-2.5 rounded-xl text-xs text-amber-200 font-medium">
                  ⚠️ {union.ruleSummary}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {union.explanation}
                </p>

                <div className="text-xs text-slate-300 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  <p>🚕 <strong className="text-white">Local Fleet:</strong> {union.internalFleet}</p>
                  <p>💰 <strong className="text-white">Typical Rate:</strong> {union.standardRate}</p>
                  <p>🐎 <strong className="text-white">Horse/Walk Note:</strong> {union.miniSwitzerlandRule}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-700/60 text-[11px] text-emerald-300 bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-500/30 italic">
                💡 <strong>Advisor Advice:</strong> {union.salesAdvisorAdvice}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* General Mountain Cab Operational Policies */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-400" /> Standard Mountain Cab Operating Policies
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cabOperationalRules.map((rule, idx) => (
            <div key={idx} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
              <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                <span className="h-5 w-5 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px] font-black">
                  {idx + 1}
                </span>
                {rule.title}
              </h4>
              <p className="text-xs text-amber-200/90 font-medium">{rule.rule}</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">{rule.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
