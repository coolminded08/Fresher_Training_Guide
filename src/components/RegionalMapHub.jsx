import React, { useState } from 'react';
import { Compass, MapPin, Clock, Car, Sparkles, Navigation, Info, ArrowUpRight } from 'lucide-react';

export const RegionalMapHub = () => {
  const [activeCircuit, setActiveCircuit] = useState('classic'); // 'classic', 'offbeat', 'jammu', 'all'
  const [selectedNode, setSelectedNode] = useState(null);

  // Circuits Data
  const classicDestinations = [
    {
      id: 'gulmarg',
      name: 'Gulmarg',
      distance: '51 km',
      time: '1.5 - 2 h',
      color: 'teal', // teal is main hub
      direction: 'North-West (Baramulla)',
      bestSeason: 'Dec - Mar (Snow), May - Sep (Green Meadows)',
      cabRecommended: 'Sedan / Ertiga / Innova (Winter: 4x4 Chain at Tangmarg)',
      highlights: 'World-highest Gondola Phase 1 & 2 to Apharwat (12,293 ft), Golf Course, St. Mary’s Church.',
      advisorTip: 'Book Gondola online weeks in advance! Tangmarg snow chain required in peak winter.'
    },
    {
      id: 'dachigam',
      name: 'Dachigam NP',
      distance: 'approx. 20 km',
      time: '45 min',
      color: 'slate', // slate is day excursion
      direction: 'North-East (Harwan)',
      bestSeason: 'Apr - Oct',
      cabRecommended: 'Any commercial car (Dzire, Ertiga, Innova)',
      highlights: 'Home of the critically endangered Kashmiri Stag (Hangul), Himalayan black bear, trout streams.',
      advisorTip: 'Requires entry pass from wildlife department. Great morning half-day tour from Srinagar.'
    },
    {
      id: 'sonamarg',
      name: 'Sonamarg',
      distance: '80 km',
      time: '2.5 - 3 h',
      color: 'teal',
      direction: 'North-East (Ganderbal - Ladakh Highway)',
      bestSeason: 'May - Oct (Glaciers & Rivers)',
      cabRecommended: 'Sedan / SUV up to market (Local union cab for Zero Point)',
      highlights: 'Thajiwas Glacier, Zero Point / Zoji La Pass (11,575 ft), roaring Sindh river rafting.',
      advisorTip: 'Best summer snow point until June/July. Zero point requires Sonamarg local union taxi.'
    },
    {
      id: 'pahalgam',
      name: 'Pahalgam',
      distance: '90 - 95 km',
      time: '2.5 - 3 h',
      color: 'teal',
      direction: 'South-East (Anantnag)',
      bestSeason: 'Apr - Oct (Greenery & Rafting), Dec - Mar (Snow)',
      cabRecommended: 'Sedan / Ertiga / Innova (Local union cab for Aru/Betaab)',
      highlights: 'Betaab Valley, Aru Valley, Chandanwari, Baisaran (Mini Switzerland), Lidder River rafting.',
      advisorTip: 'ABC tour strictly mandates local union taxi. Baisaran is pony/trek only.'
    },
    {
      id: 'yusmarg',
      name: 'Yusmarg',
      distance: 'approx. 47 km',
      time: '1.5 - 2 h',
      color: 'slate',
      direction: 'South-West (Budgam)',
      bestSeason: 'Apr - Oct',
      cabRecommended: 'Sedan / Ertiga / Innova',
      highlights: 'Meadow of Jesus, Nilnag pine lake, Doodh Ganga river, serene peaceful walks.',
      advisorTip: 'Less commercialized with limited restaurant choices; advise clients to carry snacks.'
    },
    {
      id: 'doodhpathri',
      name: 'Doodhpathri',
      distance: 'approx. 42 km',
      time: '2 h',
      color: 'slate',
      direction: 'South-West (Budgam)',
      bestSeason: 'Apr - Oct (Lush green)',
      cabRecommended: 'Sedan / Ertiga / Innova',
      highlights: 'Valley of Milk, foaming white Shaliganga mountain stream, uncrowded lush carpet meadows.',
      advisorTip: 'Rapidly rising star! Perfect for families wanting serene picnics away from crowds.'
    }
  ];

  const offbeatDestinations = [
    {
      id: 'gurez',
      name: 'Gurez Valley (Dawar)',
      distance: '125 km',
      time: '5.5 h',
      color: 'emerald',
      direction: 'North (Bandipora / Silk Route)',
      bestSeason: 'June - Sep (Razdan Pass Open)',
      cabRecommended: 'Tata Sumo Gold / Mahindra Bolero / 4x4 SUV',
      highlights: 'Razdan Pass (11,672 ft), pyramid-shaped Habba Khatoon Peak, Kishanganga river, Shina tribal villages.',
      advisorTip: 'Carry original Aadhaar cards for army check-post. Stargazing is world-class.'
    },
    {
      id: 'lolab',
      name: 'Lolab Valley',
      distance: '110 km',
      time: '3.5 h',
      color: 'emerald',
      direction: 'North-West (Kupwara)',
      bestSeason: 'May - Oct',
      cabRecommended: 'Ertiga / Innova / Sumo',
      highlights: 'Dense fruit orchards, walnut groves, Kalaroos ancient caves, Chandigam village.',
      advisorTip: 'The Land of Love & Beauty; ideal for peaceful nature homestays.'
    },
    {
      id: 'sinthan',
      name: 'Sinthan Top & Daksum',
      distance: '135 km',
      time: '4 h',
      color: 'emerald',
      direction: 'South-East (Anantnag / Kishtwar)',
      bestSeason: 'May - Oct',
      cabRecommended: 'High Ground Clearance SUV / Sumo',
      highlights: '12,500 ft high mountain pass with 360° snow views in peak summer.',
      advisorTip: 'Great day trip for snow lovers visiting in July and August.'
    },
    {
      id: 'aharbal',
      name: 'Aharbal Waterfall',
      distance: '70 km',
      time: '2 h',
      color: 'emerald',
      direction: 'South (Kulgam)',
      bestSeason: 'Apr - Oct',
      cabRecommended: 'Sedan / Ertiga / Innova',
      highlights: 'Niagara of Kashmir: roaring 25-metre waterfall on the Veshav River.',
      advisorTip: 'Fabulous 1-day photography excursion combined with Kungwattan pine meadows.'
    },
    {
      id: 'wular',
      name: 'Wular & Manasbal Lakes',
      distance: '45 - 65 km',
      time: '1.5 - 2 h',
      color: 'emerald',
      direction: 'North (Ganderbal / Bandipora)',
      bestSeason: 'Apr - Oct (Lotus blooms in July)',
      cabRecommended: 'Any commercial car',
      highlights: 'Manasbal (deepest lake, water lilies) & Wular Lake (Asia’s largest freshwater lake).',
      advisorTip: 'Combine with Kheer Bhawani temple for a rich cultural day.'
    }
  ];

  const jammuDestinations = [
    {
      id: 'katra',
      name: 'Katra (Vaishno Devi)',
      distance: '240 km from SXR / 50 km from JAT',
      time: '5.5 - 6 h (via USBRL / NH-44)',
      color: 'amber',
      direction: 'South (Reasi District)',
      bestSeason: 'Year-Round (Navratri is peak devotional rush)',
      cabRecommended: 'Dedicated Highway Cab (Innova / Ertiga / Vande Bharat Train)',
      highlights: 'Mata Vaishno Devi Holy Shrine, Ardhkuwari cave, Bhairon ropeway, Shiv Khori limestone cave.',
      advisorTip: 'Mandatory free RFID Yatra Card required. Heliservices from Katra to Sanjichhat book 60 days ahead.'
    },
    {
      id: 'patnitop',
      name: 'Patnitop & Sanasar',
      distance: '185 km',
      time: '4 - 4.5 h',
      color: 'amber',
      direction: 'South (Udhampur / Shivalik Range)',
      bestSeason: 'Year-Round (Snow in Jan-Feb, cool breezes in June)',
      cabRecommended: 'Dedicated Sedan / SUV',
      highlights: 'Skyview by Empyrean Gondola, Nathatop snow points, Sanasar paragliding cup-shaped meadow.',
      advisorTip: 'The ideal 1-night relaxing stopover bridging the Jammu/Katra and Srinagar road journey.'
    },
    {
      id: 'jammu_city',
      name: 'Jammu City',
      distance: '270 km',
      time: '6.5 - 7 h',
      color: 'amber',
      direction: 'South (Tawi River / Winter Capital)',
      bestSeason: 'Oct - Mar (Pleasant climate)',
      cabRecommended: 'Dedicated Cab / Train',
      highlights: 'Bahu Fort, Bawe Wali Mata, Raghunath Temple, Amar Mahal Museum with gold throne.',
      advisorTip: 'Transit hub with direct Rajdhani, Vande Bharat, and airline connections to all metros.'
    },
    {
      id: 'chenab_bridge',
      name: 'Chenab Rail Bridge',
      distance: '210 km',
      time: '5 h',
      color: 'amber',
      direction: 'Reasi (Bakkal - Kauri)',
      bestSeason: 'Year-Round',
      cabRecommended: 'SUV / USBRL Train',
      highlights: 'World’s highest railway arch bridge (359 metres above riverbed, taller than Eiffel Tower).',
      advisorTip: 'A landmark engineering marvel on the new direct Kashmir railway line.'
    }
  ];

  // Pick destination list based on active circuit
  let activeDestinations = classicDestinations;
  if (activeCircuit === 'offbeat') activeDestinations = offbeatDestinations;
  if (activeCircuit === 'jammu') activeDestinations = jammuDestinations;
  if (activeCircuit === 'all') activeDestinations = [...classicDestinations, ...offbeatDestinations, ...jammuDestinations];

  const selectedData = activeDestinations.find((d) => d.id === selectedNode) || activeDestinations[0];

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 space-y-6 shadow-2xl">
      {/* Title & Circuit Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
              Chapter 3: Interactive Regional Blueprint
            </span>
            <span className="text-xs text-slate-400">Radial Network Around Srinagar</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white mt-1.5 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-amber-400" />
            Key Destinations Around Srinagar & Extended Regional Hubs
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Most Kashmir packages use Srinagar as the central base of operations. Explore distances, travel times, and directions below.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => { setActiveCircuit('classic'); setSelectedNode('gulmarg'); }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeCircuit === 'classic'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Core Valley (Page 6 Map)
          </button>
          <button
            onClick={() => { setActiveCircuit('offbeat'); setSelectedNode('gurez'); }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeCircuit === 'offbeat'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Offbeat Frontiers
          </button>
          <button
            onClick={() => { setActiveCircuit('jammu'); setSelectedNode('katra'); }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeCircuit === 'jammu'
                ? 'bg-amber-600 text-slate-950 font-black shadow-md shadow-amber-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Jammu & Pilgrimage
          </button>
          <button
            onClick={() => { setActiveCircuit('all'); setSelectedNode('gulmarg'); }}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeCircuit === 'all'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Regions Combined
          </button>
        </div>
      </div>

      {/* Visual Radial Map Diagram Container */}
      <div className="relative bg-slate-950/80 rounded-2xl border border-slate-800 p-6 md:p-10 flex flex-col items-center justify-center min-h-[420px] overflow-hidden">
        {/* Subtle Background Radial Grid */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[300px] h-[300px] rounded-full border border-dashed border-slate-600" />
          <div className="absolute w-[480px] h-[480px] rounded-full border border-dashed border-slate-700" />
        </div>

        <div className="text-[11px] text-slate-400 italic mb-4 self-start">
          *Schematic map, not to scale. Distances and driving times are approximate road figures from Srinagar. Click any destination box to inspect logistics!
        </div>

        {/* Center Node: SRINAGAR BASE OF OPERATIONS */}
        <div className="relative z-20 my-4">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-2 border-blue-500 text-white px-7 py-3.5 rounded-2xl text-center shadow-2xl shadow-blue-500/20 ring-4 ring-blue-500/10">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
              SUMMER CAPITAL
            </span>
            <h4 className="text-xl font-black tracking-tight text-white m-0">SRINAGAR</h4>
            <span className="text-[11px] text-blue-200 block mt-0.5 font-medium">
              Base of Operations
            </span>
          </div>
        </div>

        {/* Radial Destination Nodes Grid */}
        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-2">
          {activeDestinations.map((node) => {
            const isSelected = (selectedNode || activeDestinations[0].id) === node.id;
            
            // Color styles matching Page 6
            let cardBg = 'bg-slate-800/80 border-slate-700 hover:border-slate-500 text-white';
            let badgeBg = 'bg-slate-700 text-slate-300';
            
            if (node.color === 'teal') {
              cardBg = isSelected
                ? 'bg-teal-900/40 border-teal-400 ring-2 ring-teal-400/20 text-white'
                : 'bg-teal-950/60 border-teal-600/70 hover:border-teal-400 text-white';
              badgeBg = 'bg-teal-500/20 text-teal-300 border border-teal-500/30';
            } else if (node.color === 'emerald') {
              cardBg = isSelected
                ? 'bg-emerald-900/40 border-emerald-400 ring-2 ring-emerald-400/20 text-white'
                : 'bg-emerald-950/60 border-emerald-600/70 hover:border-emerald-400 text-white';
              badgeBg = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
            } else if (node.color === 'amber') {
              cardBg = isSelected
                ? 'bg-amber-900/40 border-amber-400 ring-2 ring-amber-400/20 text-white'
                : 'bg-amber-950/60 border-amber-600/70 hover:border-amber-400 text-white';
              badgeBg = 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
            } else {
              // Slate
              cardBg = isSelected
                ? 'bg-slate-700/80 border-slate-400 ring-2 ring-slate-400/20 text-white'
                : 'bg-slate-800/80 border-slate-700 hover:border-slate-500 text-slate-200';
              badgeBg = 'bg-slate-900 text-slate-400 border border-slate-700';
            }

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer shadow-lg flex flex-col justify-between space-y-2 ${cardBg}`}
              >
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <h5 className="text-sm font-black tracking-wide">{node.name}</h5>
                    <span className="text-[10px] text-slate-400 font-medium block">
                      {node.direction}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${badgeBg}`}>
                    {node.distance}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-700/50">
                  <span className="flex items-center gap-1 text-slate-300 text-[11px]">
                    <Clock className="w-3 h-3 text-amber-400" /> {node.time}
                  </span>
                  <span className="text-[10px] text-amber-300 font-semibold flex items-center gap-0.5">
                    View Details <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Detailed Inspector Card */}
      {selectedData && (
        <div className="bg-slate-800/90 border border-amber-500/30 rounded-2xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-700">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  Active Hub Inspector
                </span>
                <span className="text-xs text-slate-400">{selectedData.direction}</span>
              </div>
              <h4 className="text-xl font-black text-white mt-1">
                {selectedData.name} — Logistics & Operational Blueprint
              </h4>
            </div>

            <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-xl border border-slate-700 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Highway Distance:</span>
                <span className="font-bold text-amber-400">{selectedData.distance}</span>
              </div>
              <div className="border-l border-slate-700 pl-3">
                <span className="text-slate-400 block text-[10px]">Driving Duration:</span>
                <span className="font-bold text-emerald-400">{selectedData.time}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">
                🗓️ Best Traveling Season
              </span>
              <p className="text-white font-medium">{selectedData.bestSeason}</p>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">
                🚗 Recommended Transport
              </span>
              <p className="text-white font-medium">{selectedData.cabRecommended}</p>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">
                ✨ Key Attractions
              </span>
              <p className="text-white font-medium">{selectedData.highlights}</p>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-amber-200">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-400 block uppercase tracking-wider text-[10px]">
                Trip Advisor Sales & Operational Advice:
              </strong>
              <span>{selectedData.advisorTip}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
