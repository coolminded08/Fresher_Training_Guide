import React, { useState } from 'react';
import { 
  vegetarianJainRestaurants, 
  wazwanMasterclass, 
  authenticWazwanRestaurants, 
  kashmiriBreadsAndTeas, 
  authenticShoppingAntiFraudGuide, 
  advisorJainBookingSOP, 
  foodSalesWhatsAppTemplates 
} from '../data/foodDiningData';
import { 
  UtensilsCrossed, 
  Leaf, 
  Sparkles, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Coffee, 
  ShoppingBag, 
  Check, 
  Copy, 
  Search, 
  HeartHandshake, 
  Info, 
  Flame, 
  HelpCircle,
  Award,
  Filter,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export const FoodGuide = () => {
  const [activeSubTab, setActiveSubTab] = useState('vegjain'); // 'vegjain' | 'wazwan' | 'teasbreads' | 'antifraud' | 'jainsop' | 'scripts'
  const [cityFilter, setCityFilter] = useState('All');
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [clientName, setClientName] = useState('Nitin Patel');
  const [copiedId, setCopiedId] = useState(null);

  const subTabs = [
    { id: 'vegjain', label: 'Pure Veg & Jain Directory', icon: Leaf, badge: 'Gujarati / Jain Safe' },
    { id: 'wazwan', label: 'Royal Wazwan (7 Courses)', icon: UtensilsCrossed, badge: 'Traditional Cuisine' },
    { id: 'teasbreads', label: 'Kahwa, Pink Tea & Breads', icon: Coffee, badge: 'Saffron & Noon Chai' },
    { id: 'antifraud', label: 'Authentic Shopping & Anti-Fraud', icon: ShoppingBag, badge: 'Pashmina & Saffron Tests' },
    { id: 'jainsop', label: 'Advisor Jain Booking SOP', icon: ShieldCheck, badge: 'Hotel Meal Rules' },
    { id: 'scripts', label: 'Food & Shopping WhatsApp Pitches', icon: HeartHandshake, badge: 'Client Ready' }
  ];

  const handleCopy = (text, id) => {
    const formatted = text.replace(/\[Client Name\]/g, clientName || 'Guest');
    navigator.clipboard.writeText(formatted);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredRestaurants = vegetarianJainRestaurants.filter((item) => {
    const matchesCity = cityFilter === 'All' || item.city === cityFilter;
    const matchesPureVeg = !pureVegOnly || item.isPureVeg;
    const matchesJain = !jainOnly || item.isJainFriendly;
    const query = searchQuery.toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(query) ||
      item.city.toLowerCase().includes(query) ||
      item.cuisine.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query);

    return matchesCity && matchesPureVeg && matchesJain && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Leaf className="w-3.5 h-3.5" /> 100% Pure Veg & Jain Safe Hub
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <UtensilsCrossed className="w-3.5 h-3.5" /> Royal 7-Course Wazwan
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <ShieldCheck className="w-3.5 h-3.5" /> GI Pashmina & Saffron Verification
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Food, Pure Veg & Jain Dining Directory & Shopping Guide
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            Over <strong>70% of domestic tourists</strong> visiting Jammu & Kashmir are vegetarian and Jain families 
            from Gujarat, Maharashtra, Rajasthan, and South India. Master verified pure-veg restaurant stops, 
            the 700-year-old royal Wazwan banquet, authentic Kashmiri saffron tea rituals, and how to protect 
            guests from counterfeit pashmina shawls.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Domestic Client Base</span>
              <span className="text-lg font-bold text-emerald-400">70%+ Pure Veg / Jain</span>
              <span className="text-[11px] text-slate-500 block">Gujarat, Mumbai, Rajasthan</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Verified Pure Veg Hubs</span>
              <span className="text-lg font-bold text-amber-400">Krishna Dhaba & Dana Pani</span>
              <span className="text-[11px] text-slate-500 block">Srinagar, Gulmarg, Pahalgam</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Kashmiri Royal Banquet</span>
              <span className="text-lg font-bold text-indigo-400">7 Core Wazwan Dishes</span>
              <span className="text-[11px] text-slate-500 block">From Rista to Gushtaba</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Purity Guarantee</span>
              <span className="text-lg font-bold text-rose-400">GI Tag & Water Tests</span>
              <span className="text-[11px] text-slate-500 block">Zero Fake Pashmina / Saffron</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-800">
        {subTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                  : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                isActive ? 'bg-emerald-900 text-emerald-200' : 'bg-slate-800 text-slate-400'
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PURE VEG & JAIN RESTAURANT DIRECTORY */}
      {activeSubTab === 'vegjain' && (
        <div className="space-y-6">
          {/* Filter & Controls Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-lg">
            {/* City Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
              {['All', 'Srinagar', 'Gulmarg', 'Pahalgam', 'Tangmarg', 'Sonamarg', 'Katra'].map(city => (
                <button
                  key={city}
                  onClick={() => setCityFilter(city)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    cityFilter === city
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Checkbox Toggles & Search */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                <input 
                  type="checkbox"
                  checked={pureVegOnly}
                  onChange={(e) => setPureVegOnly(e.target.checked)}
                  className="rounded border-slate-700 text-emerald-500 focus:ring-0 cursor-pointer"
                />
                <span>🌿 100% Pure Veg Only</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                <input 
                  type="checkbox"
                  checked={jainOnly}
                  onChange={(e) => setJainOnly(e.target.checked)}
                  className="rounded border-slate-700 text-amber-500 focus:ring-0 cursor-pointer"
                />
                <span>🙏 Jain Friendly</span>
              </label>

              {/* Search Box */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  placeholder="Search restaurant, dish, area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Restaurant Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((res) => (
              <div 
                key={res.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-lg relative overflow-hidden group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-emerald-400 border border-slate-700">
                          {res.city}
                        </span>
                        {res.isPureVeg && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <Leaf className="w-2.5 h-2.5" /> Pure Veg
                          </span>
                        )}
                        {res.isJainFriendly && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            Jain Available
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-1.5 group-hover:text-emerald-400 transition-colors">
                        {res.name}
                      </h3>
                    </div>
                    {res.googleRating && (
                      <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-950 text-amber-400 border border-slate-800 shrink-0">
                        {res.googleRating.split(' ')[0]} ★
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>{res.location}</span>
                  </p>

                  <div className="space-y-2 py-2.5 border-y border-slate-800/80 my-3 text-xs">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Cuisine Style:</span>
                      <span className="font-semibold text-slate-200">{res.cuisine}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Timings:</span>
                      <span className="font-mono text-emerald-400">{res.timings}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Approx. Cost:</span>
                      <span className="font-bold text-white">{res.avgCostForTwo} for two</span>
                    </div>
                  </div>

                  {/* Must-Try Dishes */}
                  <div className="mb-3">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      Must-Try Specialties:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {res.mustTryDishes.map((dish, i) => (
                        <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800">
                          {dish}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Jain Notice */}
                  {res.jainNotice && (
                    <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs mb-3">
                      <strong>Jain Food Note:</strong> {res.jainNotice}
                    </div>
                  )}
                </div>

                {/* Sales Advisor Secret Tip */}
                <div className="mt-2 pt-3 border-t border-slate-800 text-xs text-slate-400 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                  <span className="text-emerald-400 font-bold block mb-0.5">💡 Advisor Pitching Note:</span>
                  {res.advisorPitchTip}
                </div>
              </div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="p-8 text-center text-slate-400 bg-slate-900 rounded-2xl border border-slate-800">
              No restaurants match your active filters. Try unchecking pure veg/Jain or selecting 'All' cities.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WAZWAN MASTERCLASS (7 COURSES) */}
      {activeSubTab === 'wazwan' && (
        <div className="space-y-6">
          {/* Cultural Overview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  700-Year-Old Royal Culinary Heritage
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {wazwanMasterclass.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  {wazwanMasterclass.culturalRoots}
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-1 shrink-0 max-w-xs">
                <span className="font-bold text-amber-400 block mb-1">👑 The Trami Ritual</span>
                <p className="text-slate-400 leading-relaxed">
                  Served on an engraved copper platter (Trami) shared by 4 guests with ritual hand-washing in a copper Tash-t-Nari basin.
                </p>
              </div>
            </div>

            {/* The 7 Core Dishes */}
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-amber-400" />
              The 7 Essential Traditional Courses Explained
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {wazwanMasterclass.the7CoreDishes.map((dish) => (
                <div key={dish.seq} className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 hover:border-amber-500/30 transition-all">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                        {dish.seq}
                      </span>
                      <div>
                        <h4 className="font-bold text-white text-base leading-tight">{dish.name}</h4>
                        <span className="text-[11px] text-slate-500 font-mono italic">Pronounced: {dish.pronunciation}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-3 mt-2">
                    {dish.description}
                  </p>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-amber-300/90 font-medium">
                    👅 <strong>Flavor Profile:</strong> {dish.flavorProfile}
                  </div>
                </div>
              ))}
            </div>

            {/* Accompaniments */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Traditional Accompaniments & Digestive Chutneys:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {wazwanMasterclass.traditionalAccompaniments.map((acc, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/60">
                    <strong className="text-white block mb-0.5">{acc.name}</strong>
                    <span className="text-[11px] text-slate-400 leading-snug block">{acc.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Authentic Wazwan Restaurants in Srinagar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Where Travel Advisors Should Direct Guests for Authentic Wazwan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {authenticWazwanRestaurants.map((res, i) => (
                <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-white text-sm">{res.name}</span>
                      <span className="text-amber-400 font-bold">{res.rating}</span>
                    </div>
                    <span className="text-slate-400 text-[11px] block mb-2">{res.location}</span>
                    <p className="text-slate-300 leading-relaxed mb-2">{res.highlights}</p>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-semibold pt-2 border-t border-slate-800">
                    Avg: {res.avgCostForTwo} for two
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KASHMIRI KAHWA, PINK NOON CHAI & BREADS */}
      {activeSubTab === 'teasbreads' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kashmiriBreadsAndTeas.teas.map((tea, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      Color: {tea.color}
                    </span>
                    <Coffee className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{tea.name}</h3>
                  <div className="space-y-2 text-xs text-slate-300 mb-4">
                    <div>
                      <strong className="text-slate-400 block mb-0.5">Authentic Ingredients:</strong>
                      <p className="leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800">
                        {tea.ingredients}
                      </p>
                    </div>
                    <div>
                      <strong className="text-slate-400 block mb-0.5">Mountain Health Benefits:</strong>
                      <p className="text-emerald-400 font-medium">{tea.healthBenefits}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 bg-amber-500/5 -mx-6 -mb-6 p-4 rounded-b-2xl border-t border-amber-500/20 text-xs">
                  <span className="text-amber-400 font-bold block mb-1">💡 Travel Advisor Note:</span>
                  <p className="text-slate-300 leading-relaxed">{tea.advisorTip}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Traditional Bakery Breads */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-2">Traditional Kashmiri Bakery Breads (Kandur)</h3>
            <p className="text-xs text-slate-400 mb-4">
              Kashmiris visit local neighborhood bakeries (*Kandurs*) twice daily for fresh oven-baked tandoor breads.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {kashmiriBreadsAndTeas.traditionalBreads.map((bread, i) => (
                <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white text-sm mb-1 text-amber-300">{bread.name}</h4>
                  <p className="text-slate-400 leading-relaxed">{bread.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AUTHENTIC SHOPPING & ANTI-FRAUD VERIFICATION */}
      {activeSubTab === 'antifraud' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">
                Consumer Protection & Integrity
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">
                Authentic Souvenir & Anti-Fraud Verification Masterclass
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-3xl">
                How Northern Shoveller advisors teach guests to verify genuine Kashmiri handicrafts, avoid counterfeit roadside items, and shop with complete confidence.
              </p>
            </div>

            <div className="space-y-6">
              {authenticShoppingAntiFraudGuide.map((guide, idx) => (
                <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-amber-400" />
                      {guide.item}
                    </h3>
                  </div>

                  <div className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <strong className="text-emerald-400 block mb-0.5">Origin & Genuine Quality Benchmark:</strong>
                    <p className="leading-relaxed">{guide.genuineMarker}</p>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-2">
                      ⚠️ How to Test and Avoid Tourist Frauds:
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {guide.howToAvoidFrauds.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ADVISOR JAIN BOOKING SOP */}
      {activeSubTab === 'jainsop' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Operations & Booking Discipline
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">
                5 Golden Rules for Booking Jain & Strict Vegetarian Tours
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Adhere to these 5 operational rules when handling bookings for Gujarati and Jain families to avoid escalations and secure 5-star reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {advisorJainBookingSOP.map((rule, idx) => (
                <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {rule}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick summary note */}
            <div className="mt-6 p-4 bg-emerald-950/40 border border-emerald-900/50 rounded-xl text-xs text-emerald-300 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong>Sales Insight:</strong> When you proactively tell a Gujarati client: <em>"We have already briefed your hotel for strict Jain meals without onion/garlic, and we've mapped Krishna Dhaba and Dana Pani on your route"</em>, their trust in Northern Shoveller increases 10x!
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: WHATSAPP PITCH GENERATOR */}
      {activeSubTab === 'scripts' && (
        <div className="space-y-6">
          {/* Personalization Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Live Food & Shopping WhatsApp Pitch Generator</h4>
                <p className="text-xs text-slate-400">Type client name to instantly personalize food reassurance pitches</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-400 whitespace-nowrap">Client Name:</span>
              <input 
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Nitin Patel"
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 w-full sm:w-48"
              />
            </div>
          </div>

          {/* Script Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {foodSalesWhatsAppTemplates.map((script) => {
              const personalizedSnippet = script.snippet.replace(/\[Client Name\]/g, clientName || 'Guest');
              const isCopied = copiedId === script.id;

              return (
                <div 
                  key={script.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-bold text-white text-base">{script.title}</h4>
                      <button
                        onClick={() => handleCopy(script.snippet, script.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-amber-400/90 font-medium mb-3">
                      🎯 Context: {script.context}
                    </p>

                    <pre className="text-xs text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800/80 whitespace-pre-wrap font-sans leading-relaxed">
                      {personalizedSnippet}
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
