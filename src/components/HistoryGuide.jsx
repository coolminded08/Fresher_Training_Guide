import React, { useState } from 'react';
import { historicalEras, destinationHeritageChronicles } from '../data/historyData';
import { 
  BookOpen, 
  Landmark, 
  Sparkles, 
  Copy, 
  Check, 
  MapPin, 
  Calendar, 
  ScrollText, 
  Crown, 
  Compass, 
  ShieldCheck, 
  Quote, 
  Search,
  MessageSquare
} from 'lucide-react';

export const HistoryGuide = () => {
  const [activeView, setActiveView] = useState('eras'); // 'eras' or 'destinations'
  const [selectedEraFilter, setSelectedEraFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const eraFilters = [
    { id: 'all', label: 'All 7 Historical Eras' },
    { id: 'genesis_neolithic', label: 'Genesis & Burzahom' },
    { id: 'ancient_buddhist_hindu', label: 'Ashoka & Lalitaditya' },
    { id: 'sultanate_sufi', label: 'Sufi & Shah Mir' },
    { id: 'mughal_splendor', label: 'Mughal Splendor' },
    { id: 'durrani_sikh', label: 'Afghan & Sikh' },
    { id: 'dogra_dynasty', label: 'Dogra Kingdom' },
    { id: 'modern_era', label: 'Modern J&K' }
  ];

  const filteredEras = historicalEras.filter((era) => {
    const matchesFilter = selectedEraFilter === 'all' || era.id === selectedEraFilter;
    const matchesSearch =
      era.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      era.era.toLowerCase().includes(searchQuery.toLowerCase()) ||
      era.monuments.toLowerCase().includes(searchQuery.toLowerCase()) ||
      era.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const filteredChronicles = destinationHeritageChronicles.filter((dest) => {
    return (
      dest.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.ancientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.historicalSignificance.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.storyToTell.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Historical Heritage & Destination Chronicles
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            The 5,000-Year Chronicle of Jammu & Kashmir
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            From the prehistoric sacred lake of <span className="text-amber-400 font-medium">Satisar</span> drained by Sage Kashyapa to the golden dynasties of King Ashoka, Emperor Lalitaditya, Sufi masters of Persia, the Mughal imperial gardens, the Dogra kingdom, and modern direct rail connectivity. Use these authentic stories to enthrall your clients and convert enquiries into bookings.
          </p>

          {/* Quick Stats Pill */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <ScrollText className="w-3.5 h-3.5 text-amber-400" /> Kalhana's Rajatarangini & Nilamata Purana
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-rose-400" /> 7 Historical Epochs
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> 7 Major Destination Heritage Profiles
            </span>
          </div>
        </div>
      </div>

      {/* View Switcher & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
        {/* View Switcher Buttons */}
        <div className="flex items-center gap-2 p-1 bg-slate-950 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveView('eras')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeView === 'eras'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" /> 7 Chronological Eras
          </button>
          <button
            onClick={() => setActiveView('destinations')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeView === 'destinations'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" /> Destination Heritage Chronicles
          </button>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px] md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeView === 'eras' ? "Search rulers, temples, eras..." : "Search destination history..."}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* VIEW 1: 7 CHRONOLOGICAL ERAS */}
      {activeView === 'eras' && (
        <div className="space-y-6">
          {/* Era Filter Badges */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {eraFilters.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedEraFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedEraFilter === tab.id
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Timeline Cards */}
          <div className="space-y-6">
            {filteredEras.map((era, index) => (
              <div
                key={era.id}
                className="relative bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all shadow-xl group"
              >
                {/* Era Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Era {index + 1}: {era.period}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {era.era}
                      </span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {era.title}
                    </h3>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(era.id, `📖 *Kashmir Heritage Story: ${era.title} (${era.period})*\n\n${era.highlights.join('\n\n')}\n\n💡 *Client Hook:* "${era.advisorHook}"`)}
                    className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer"
                  >
                    {copiedId === era.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>Copy Pitch</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Monuments & Landmarks */}
                <div className="mt-4 flex items-start gap-2 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                  <Landmark className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-semibold text-slate-300">Key Historical Monuments & Relics: </span>
                    <span className="text-amber-300/90 font-medium">{era.monuments}</span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="mt-4 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Historical Facts & Significance
                  </h4>
                  <ul className="space-y-2">
                    {era.highlights.map((point, pIdx) => (
                      <li key={pIdx} className="text-xs md:text-sm text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Advisor Storytelling Hook Box */}
                <div className="mt-5 p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 border border-amber-500/20 flex items-start gap-3">
                  <Quote className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Trip Advisor Golden Hook for Client Calls
                    </div>
                    <p className="text-xs md:text-sm text-slate-200 italic font-medium">
                      "{era.advisorHook}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: DESTINATION HERITAGE CHRONICLES */}
      {activeView === 'destinations' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
            <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Every famous destination in Kashmir holds an ancient secret. When proposing an itinerary, weave these legends into your discussion to set your quotes apart from generic travel agents!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredChronicles.map((dest, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl group"
              >
                <div className="space-y-4">
                  {/* Title & Ancient Name */}
                  <div className="border-b border-slate-800 pb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        Ancient Origin: {dest.ancientName}
                      </span>
                      <button
                        onClick={() => handleCopy(`dest_${idx}`, `🏔️ *${dest.destination} Heritage Story*\n\n📜 *Historical Background:* ${dest.historicalSignificance}\n\n🏛️ *Historic Spots:* ${dest.heritageSpots.join(', ')}\n\n💡 *Client Story:* "${dest.storyToTell}"`)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 hover:text-white transition cursor-pointer"
                      >
                        {copiedId === `dest_${idx}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-400" />
                            <span>Copy Story</span>
                          </>
                        )}
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-white mt-1 group-hover:text-amber-400 transition-colors">
                      {dest.destination}
                    </h3>
                  </div>

                  {/* Significance */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {dest.historicalSignificance}
                  </p>

                  {/* Heritage Spots Badges */}
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                      Historic Monuments & Relics to Visit:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.heritageSpots.map((spot, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300 font-medium"
                        >
                          {spot}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call Script / Story to Tell */}
                <div className="mt-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold mb-1">
                    <MessageSquare className="w-3.5 h-3.5" /> Story to Tell Your Client
                  </div>
                  <p className="text-slate-200 italic">
                    "{dest.storyToTell}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Advisor Quick Fact Cheat Sheet */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" /> Fresher Cheat Sheet: 4 Iconic Historical Questions Answered
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="font-bold text-amber-300 block">Q1: Why is Kashmir called "Paradise on Earth"?</span>
            <p className="text-slate-400 leading-relaxed">
              Mughal Emperor Jahangir, who visited Kashmir over 13 times with Empress Nur Jahan, famously uttered the Persian couplet: <span className="italic text-slate-200">"Gar Firdaus bar roo-e zameen ast, hameen ast-o, hameen ast-o, hameen ast"</span> (If there is a paradise on earth, it is this, it is this, it is this!).
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="font-bold text-amber-300 block">Q2: Who introduced Pashmina & Kashmiri handicrafts?</span>
            <p className="text-slate-400 leading-relaxed">
              In the 1380s, the Persian Sufi saint Mir Sayyid Ali Hamadani (Shah-e-Hamadan) arrived from Hamadan, Iran, with 700 artisans and introduced Pashmina shawl weaving, silk carpet knots, wood carving, and papier-mâché to Kashmir.
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="font-bold text-amber-300 block">Q3: How did Gulmarg get its name?</span>
            <p className="text-slate-400 leading-relaxed">
              It was originally named "Gaurimarg" (Meadow of Goddess Parvati) by Hindu shepherds. In the 16th century, Sultan Yousuf Shah Chak, mesmerized by 21 wildflower varieties blooming together, renamed it "Gulmarg" (Meadow of Flowers).
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="font-bold text-amber-300 block">Q4: Why is Jammu called the "City of Temples"?</span>
            <p className="text-slate-400 leading-relaxed">
              Founded in the 9th century BCE by King Jambu Lochan, Jammu is crowned with historic temples including 3,000-year-old Bahu Fort (Bawe Wali Mata), the massive Raghunath Temple complex, and the legendary cave shrine of Mata Vaishno Devi in Trikuta Hills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
