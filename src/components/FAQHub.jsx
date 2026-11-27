import React, { useState } from 'react';
import { faqCategories, faqsData } from '../data/faqData';
import { 
  HelpCircle, 
  ShieldCheck, 
  CableCar, 
  Car, 
  Flame, 
  Snowflake, 
  Utensils, 
  CreditCard, 
  ShoppingBag, 
  HeartPulse,
  Search, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  PhoneCall, 
  Sparkles, 
  Lightbulb, 
  MessageSquare
} from 'lucide-react';

export const FAQHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openAccordions, setOpenAccordions] = useState({});
  const [quickCheatMode, setQuickCheatMode] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'safety_sim': return ShieldCheck;
      case 'gondola_permits': return CableCar;
      case 'cabs_union': return Car;
      case 'hotels_heating': return Flame;
      case 'weather_packing': return Snowflake;
      case 'food_dining': return Utensils;
      case 'payments_cancellation': return CreditCard;
      case 'shopping_souvenirs': return ShoppingBag;
      case 'health_seniors': return HeartPulse;
      default: return HelpCircle;
    }
  };

  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const allOpen = {};
    faqsData.forEach((f) => {
      allOpen[f.id] = true;
    });
    setOpenAccordions(allOpen);
  };

  const collapseAll = () => {
    setOpenAccordions({});
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.shortAnswer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.detailedAnswer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.proTip.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" /> Advisor FAQ & Objection Solver
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Client FAQs Made Easy-Peasy ("Easy-Nessy")
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Every tough, recurring customer question answered with 100% precision. Never panic on a live phone call or get stuck on WhatsApp. Search by topic, toggle Phone Call Quick-Cheat Mode, or copy polished client messages in 1 click!
          </p>

          {/* Quick Call Out Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" /> Live Call Speed Cheat Sheet
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" /> 1-Click WhatsApp Answer Copier
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-rose-400" /> Insider Advisor Pro Tips
            </span>
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Quick Cheat Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/70 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs: SIM card, Gondola, AC in hills, Veg food, Advance..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Action Buttons: Expand/Collapse & Phone Call Quick-Cheat Mode */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setQuickCheatMode(!quickCheatMode)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              quickCheatMode
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <PhoneCall className={`w-3.5 h-3.5 ${quickCheatMode ? 'text-slate-950' : 'text-emerald-400'}`} />
            <span>{quickCheatMode ? '✓ Phone Cheat Mode Active' : 'Enable Phone Cheat Mode'}</span>
          </button>

          <button
            onClick={expandAll}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {faqCategories.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:bg-slate-850'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Result Count Status */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing <strong className="text-white">{filteredFaqs.length}</strong> frequently asked questions</span>
        {quickCheatMode && (
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            ⚡ Quick-Cheat Mode: 1-Sentence High-Recall answers for live calls
          </span>
        )}
      </div>

      {/* FAQ Cards / Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = quickCheatMode ? true : openAccordions[faq.id];
          const Icon = getCategoryIcon(faq.category);

          return (
            <div
              key={faq.id}
              className={`bg-slate-900/90 border rounded-2xl transition-all shadow-xl overflow-hidden ${
                isOpen ? 'border-amber-500/50 bg-slate-900' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Header */}
              <div
                onClick={() => !quickCheatMode && toggleAccordion(faq.id)}
                className={`p-5 flex items-start justify-between gap-4 cursor-pointer select-none ${
                  isOpen ? 'bg-slate-850/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mt-0.5 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-white leading-snug">
                      {faq.question}
                    </h3>
                    {/* Short Answer Preview */}
                    <p className="text-xs text-amber-300/90 mt-1.5 font-medium flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{faq.shortAnswer}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* WhatsApp Copy Button (always visible for speed!) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(faq.id, faq.whatsappPitch);
                    }}
                    title="Copy formatted WhatsApp reply"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition cursor-pointer"
                  >
                    {copiedId === faq.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">WhatsApp Reply</span>
                      </>
                    )}
                  </button>

                  {!quickCheatMode && (
                    <div className="p-1 rounded-lg bg-slate-800 text-slate-400">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body (Detailed Content) */}
              {isOpen && (
                <div className="px-5 pb-5 pt-2 space-y-4 border-t border-slate-800/80 bg-slate-950/40">
                  {/* Detailed Explanation */}
                  {!quickCheatMode && (
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Detailed Industry Explanation
                      </h4>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        {faq.detailedAnswer}
                      </p>
                    </div>
                  )}

                  {/* WhatsApp Pitch Preview Box */}
                  {!quickCheatMode && (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-300 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> Ready-to-Send WhatsApp Client Response
                        </span>
                        <span className="text-[11px] text-slate-500">Includes Emojis & Formatting</span>
                      </div>
                      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
                        {faq.whatsappPitch}
                      </div>
                    </div>
                  )}

                  {/* Advisor Pro Tip */}
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300">Sales Pro Tip for Fresher: </strong>
                      <span>{faq.proTip}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 p-8 space-y-3">
            <HelpCircle className="w-10 h-10 text-slate-600 mx-auto" />
            <h4 className="text-base font-bold text-white">No matching FAQs found</h4>
            <p className="text-xs text-slate-400">
              Try searching with different keywords like "gondola", "sim", "veg", "ac", or "snow".
            </p>
          </div>
        )}
      </div>

      {/* Quick Panic Button Section for Freshers */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/30 to-slate-900 border border-rose-900/40 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
          <Sparkles className="w-4 h-4" /> Golden Rule for Trainee Advisors: "When in Doubt, Never Guess!"
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          If a customer asks a question not covered here (e.g. sudden road closure due to landslide on Mughal Road, special luxury heliskiing, or VIP convoy movements): <strong className="text-white">never invent an answer</strong>. Politely tell the guest: 
          <span className="italic text-amber-300"> "Sir/Ma'am, let me double-check the live road and operations log with our local Srinagar desk right away and confirm back with you in 5 minutes so you have 100% verified information!"</span>
        </p>
      </div>
    </div>
  );
};
