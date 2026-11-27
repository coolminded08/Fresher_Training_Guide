import React, { useState } from 'react';
import { monthlyWeatherData, masterPackingCategories, rentalGearRateCard } from '../data/packingWeatherData';
import { 
  CloudSun, 
  Snowflake, 
  Thermometer, 
  Luggage, 
  Check, 
  Copy, 
  Sparkles, 
  AlertCircle, 
  ShieldCheck, 
  Tag, 
  Sun, 
  Layers, 
  Footprints, 
  HeartPulse, 
  Smartphone, 
  CheckSquare, 
  Square, 
  Compass, 
  Info,
  Calendar
} from 'lucide-react';

export const PackingWeather = () => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0); // Default to January
  const [activeTab, setActiveTab] = useState('weather'); // 'weather' | 'checklist' | 'rentals'
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);

  const currentMonthData = monthlyWeatherData[selectedMonthIndex];

  const handleMonthSelect = (idx) => {
    setSelectedMonthIndex(idx);
  };

  const toggleItem = (name) => {
    setCheckedItems((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Calculate packing checklist completion
  let totalItems = 0;
  let packedCount = 0;
  masterPackingCategories.forEach((cat) => {
    cat.items.forEach((item) => {
      totalItems += 1;
      if (checkedItems[item.name]) packedCount += 1;
    });
  });

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return Layers;
      case 'Footprints': return Footprints;
      case 'Sun': return Sun;
      case 'HeartPulse': return HeartPulse;
      case 'Smartphone': return Smartphone;
      default: return Luggage;
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" /> Kashmir 12-Month Weather Radar & Smart Packing Guide
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Seasonal Weather Radar & Client Packing Studio
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Eliminate customer anxiety regarding mountain temperatures, snow conditions, and woolen packing. Inspect 12-month expected temperatures across Srinagar, Gulmarg, Pahalgam, and Sonamarg, and send customized WhatsApp packing checklists in 1 click!
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-rose-400" /> 12-Month Micro-Climate Temperatures
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Snowflake className="w-3.5 h-3.5 text-emerald-400" /> Snow Likelihood & Road Status
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-amber-400" /> Tangmarg Gear Rental Rate Card
            </span>
          </div>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar bg-slate-900/60 p-2 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveTab('weather')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'weather'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Thermometer className="w-4 h-4" /> 12-Month Weather Radar
        </button>

        <button
          onClick={() => setActiveTab('checklist')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'checklist'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Luggage className="w-4 h-4" /> Smart Luggage Packing Checklist
          <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] bg-slate-950 text-amber-400 border border-slate-800">
            {packedCount}/{totalItems}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('rentals')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'rentals'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" /> Local Gear Rental Rates (Tangmarg)
        </button>
      </div>

      {/* TAB 1: 12-MONTH WEATHER RADAR */}
      {activeTab === 'weather' && (
        <div className="space-y-6">
          {/* 12-Month Horizontal Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" /> Select Travel Month:
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
              {monthlyWeatherData.map((item, idx) => {
                const isSelected = selectedMonthIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleMonthSelect(idx)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold text-center transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 scale-105'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div>{item.month.slice(0, 3)}</div>
                    <div className="text-[10px] font-normal opacity-80 mt-0.5 truncate">
                      {item.month === 'January' || item.month === 'February' || item.month === 'December' ? '❄️ Snow' : item.month === 'April' ? '🌷 Tulip' : item.month === 'October' ? '🍂 Chinar' : '☀️ Mild'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Month Weather Overview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {currentMonthData.season}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {currentMonthData.seasonTag}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-white">
                  Weather Radar: {currentMonthData.month}
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  {currentMonthData.highlights}
                </p>
              </div>

              {/* 1-Click WhatsApp Copy */}
              <button
                onClick={() => handleCopy(currentMonthData.whatsappTemplate)}
                className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied WhatsApp Advisory!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Send {currentMonthData.month} Advisory on WhatsApp</span>
                  </>
                )}
              </button>
            </div>

            {/* 4 Micro-Climate Temperature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Srinagar */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Srinagar City</span>
                  <span className="text-[11px] text-slate-500">5,200 ft</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Day High</span>
                    <span className="text-xl font-black text-amber-400">{currentMonthData.temps.srinagar.day}</span>
                  </div>
                  <div className="border-l border-slate-800 pl-3">
                    <span className="text-[10px] text-slate-400 block">Night Low</span>
                    <span className="text-xl font-black text-rose-400">{currentMonthData.temps.srinagar.night}</span>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 block">Base valley temperature</span>
              </div>

              {/* Gulmarg */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Gulmarg Resort</span>
                  <span className="text-[11px] text-slate-500">8,690 ft</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Day High</span>
                    <span className="text-xl font-black text-amber-400">{currentMonthData.temps.gulmarg.day}</span>
                  </div>
                  <div className="border-l border-slate-800 pl-3">
                    <span className="text-[10px] text-slate-400 block">Night Low</span>
                    <span className="text-xl font-black text-rose-400">{currentMonthData.temps.gulmarg.night}</span>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 block">Apharwat Phase 2 is ~5°C colder</span>
              </div>

              {/* Pahalgam */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Pahalgam Valley</span>
                  <span className="text-[11px] text-slate-500">6,990 ft</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Day High</span>
                    <span className="text-xl font-black text-amber-400">{currentMonthData.temps.pahalgam.day}</span>
                  </div>
                  <div className="border-l border-slate-800 pl-3">
                    <span className="text-[10px] text-slate-400 block">Night Low</span>
                    <span className="text-xl font-black text-rose-400">{currentMonthData.temps.pahalgam.night}</span>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 block">Chilly river breeze at night</span>
              </div>

              {/* Sonamarg */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Sonamarg Pass</span>
                  <span className="text-[11px] text-slate-500">8,990 ft</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Day High</span>
                    <span className="text-xl font-black text-amber-400">{currentMonthData.temps.sonamarg.day}</span>
                  </div>
                  <div className="border-l border-slate-800 pl-3">
                    <span className="text-[10px] text-slate-400 block">Night Low</span>
                    <span className="text-xl font-black text-rose-400">{currentMonthData.temps.sonamarg.night}</span>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 block">Gateway to Zoji La & Ladakh</span>
              </div>
            </div>

            {/* Snow Likelihood & Road Transit Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Snowflake className="w-4 h-4" /> Snow Probability & Location
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentMonthData.snowStatus}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> Mountain Roads & Transit Accessibility
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentMonthData.roadTransit}
                </p>
              </div>
            </div>

            {/* Clothing Summary */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1.5">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Luggage className="w-4 h-4 text-amber-400" /> Clothing & Layering Strategy for {currentMonthData.month}
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">
                {currentMonthData.clothingSummary}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SMART LUGGAGE PACKING CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Luggage className="w-4 h-4 text-emerald-400" />
              <span>
                Interactive Packing Checklist: <strong className="text-white">{packedCount}</strong> of <strong className="text-white">{totalItems}</strong> items packed
              </span>
            </div>
            <button
              onClick={() => setCheckedItems({})}
              className="px-3 py-1 rounded-lg bg-slate-800 text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
            >
              Reset Checklist
            </button>
          </div>

          <div className="space-y-6">
            {masterPackingCategories.map((cat, cIdx) => {
              const Icon = getCategoryIcon(cat.icon);
              return (
                <div key={cIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Icon className="w-5 h-5 text-amber-400" /> {cat.category}
                  </h3>

                  <div className="divide-y divide-slate-800/80">
                    {cat.items.map((item, iIdx) => {
                      const isChecked = !!checkedItems[item.name];
                      return (
                        <div
                          key={iIdx}
                          onClick={() => toggleItem(item.name)}
                          className="py-3 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-850/40 px-2 rounded-lg transition"
                        >
                          <div className="flex items-start gap-3">
                            <button className="mt-0.5 text-amber-400 cursor-pointer">
                              {isChecked ? (
                                <CheckSquare className="w-4 h-4 text-emerald-400" />
                              ) : (
                                <Square className="w-4 h-4 text-slate-600" />
                              )}
                            </button>
                            <div>
                              <div className={`text-xs md:text-sm font-bold ${isChecked ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                {item.name}
                              </div>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                {item.tip}
                              </p>
                            </div>
                          </div>

                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap shrink-0 ${
                            item.priority.includes('MANDATORY')
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : item.priority.includes('Essential')
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-slate-800 text-slate-400'
                          }`}>
                            {item.priority}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: LOCAL GEAR RENTAL RATES (TANGMARG) */}
      {activeTab === 'rentals' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
            <Tag className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Advisor Money-Saver Tip:</strong> Advise budget-conscious travelers not to buy heavy bulky winter jackets or knee-high gumboots in their home cities. They can easily rent fresh, sanitized snow gear at Tangmarg (base of Gulmarg) for ₹250–₹350/day!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rentalGearRateCard.map((gear, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-sm font-bold text-white">{gear.item}</h4>
                    <span className="text-xs font-black text-amber-400">{gear.rentalRate}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-2">
                    <span className="font-semibold text-slate-300">Available at: </span>
                    <span>{gear.location}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                  <strong className="text-amber-300">Inspection Tip: </strong>
                  <span>{gear.tip}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Sledge / Pony Caution Banner */}
          <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950 p-5 rounded-2xl border border-rose-900/50 space-y-2">
            <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-400" /> Caution on Pony & Sledge Operator Rates
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Pony and sledge operators at Gulmarg and Sonamarg frequently quote inflated rates (₹2,500 - ₹3,000) to unsuspecting first-time tourists. Official rates fixed by J&K Tourism are ₹650 - ₹1,000. Advise guests to look for the J&K Tourism Rate Board or negotiate firmly before embarking!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
