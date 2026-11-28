import React, { useState } from 'react';
import { glossaryCategories, glossaryTerms } from '../data/glossaryData';
import { 
  BookA, 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  HelpCircle, 
  Layers, 
  Compass, 
  Lightbulb, 
  CheckCircle2, 
  Library, 
  Eye, 
  EyeOff, 
  Volume2, 
  Bookmark,
  Info
} from 'lucide-react';

export const GlossaryHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLetter, setSelectedLetter] = useState('all');
  const [copiedTerm, setCopiedTerm] = useState(null);
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [revealedCards, setRevealedCards] = useState({});

  const alphabet = ['all', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  const handleCopy = (termObj) => {
    const text = `📖 *${termObj.term}*\n📌 *Meaning:* ${termObj.shortMeaning}\n\n💡 *Industry Context:* ${termObj.detailedMeaning}\n\n💬 *Example:* "${termObj.example}"`;
    navigator.clipboard.writeText(text);
    setCopiedTerm(termObj.term);
    setTimeout(() => setCopiedTerm(null), 2500);
  };

  const toggleReveal = (term) => {
    setRevealedCards((prev) => ({
      ...prev,
      [term]: !prev[term]
    }));
  };

  const filteredTerms = glossaryTerms.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesLetter =
      selectedLetter === 'all' || item.term.toUpperCase().startsWith(selectedLetter);
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortMeaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.detailedMeaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLetter && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Library className="w-3.5 h-3.5 text-amber-400" /> Chapter 10: Official Trade & Kashmiri Glossary
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            The Travel Trade & Kashmiri Culture Terminology Bible
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Master every essential term used by tour operators, hoteliers, cab drivers, and pilgrims. From industry fundamentals (Pax, FIT, GIT, DMC, Rack vs Net) and room meal plans (EP/CP/MAP/AP) to local cultural icons (Bukhari, Kangri, Wazwan) and sacred Yatra lingo.
          </p>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Training Note from Chapter 10:</strong> This guide is a general training resource. Replace sample scripts, templates, and example prices with Northern Shoveller's actual live packages, rates, policies, terms, and contact details before quoting guests.
            </span>
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Flashcard Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/70 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search terms: Pax, FIT, Net rate, MAP, Bukhari, Yatra, Gondola..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Flashcard Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFlashcardMode(!flashcardMode)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              flashcardMode
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            {flashcardMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-amber-400" />}
            <span>{flashcardMode ? 'Disable Flashcard Quiz' : 'Trainee Flashcard Mode'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {glossaryCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:bg-slate-850'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Alphabetical A–Z Index Strip */}
      <div className="flex items-center gap-1 overflow-x-auto py-1 px-1 bg-slate-950 rounded-xl border border-slate-800/80 no-scrollbar">
        {alphabet.map((letter) => {
          const isSelected = selectedLetter === letter;
          return (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-all cursor-pointer uppercase ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {/* Result Count Status */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing <strong className="text-white">{filteredTerms.length}</strong> glossary terms</span>
        {flashcardMode && (
          <span className="text-amber-400 font-semibold flex items-center gap-1">
            🎴 Flashcard Quiz Active: Click card to reveal definition!
          </span>
        )}
      </div>

      {/* Terms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((item, idx) => {
          const isRevealed = !flashcardMode || revealedCards[item.term];

          return (
            <div
              key={idx}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Term Header */}
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base md:text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        {item.term}
                      </h3>
                      {item.phonetic && (
                        <span className="text-[10px] text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {item.phonetic}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-amber-400 font-medium mt-0.5 block">
                      {item.source}
                    </span>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(item)}
                    title="Copy definition"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer shrink-0"
                  >
                    {copiedTerm === item.term ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Definition Body (or Flashcard Reveal Button) */}
                {flashcardMode && !isRevealed ? (
                  <button
                    onClick={() => toggleReveal(item.term)}
                    className="w-full py-6 text-center rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-400 hover:text-amber-300 transition cursor-pointer space-y-1"
                  >
                    <Eye className="w-5 h-5 mx-auto text-amber-400" />
                    <span className="text-xs font-semibold block">Click to Reveal Meaning</span>
                  </button>
                ) : (
                  <div className="space-y-3">
                    {/* Short Meaning */}
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-1">
                        Core Meaning:
                      </span>
                      <p className="text-xs md:text-sm text-slate-200 whitespace-pre-line leading-relaxed font-medium">
                        {item.shortMeaning}
                      </p>
                    </div>

                    {/* Detailed Industry Explanation */}
                    {item.detailedMeaning && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Detailed Travel Trade Context:
                        </span>
                        <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                          {item.detailedMeaning}
                        </p>
                      </div>
                    )}

                    {/* Practical Conversation Example */}
                    {item.example && (
                      <div className="p-2.5 rounded-lg bg-slate-850/60 border border-slate-800 text-xs text-slate-300 italic">
                        <span className="font-semibold text-emerald-400 not-italic">Example in Practice: </span>
                        "{item.example}"
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 p-8 space-y-3">
          <BookA className="w-10 h-10 text-slate-600 mx-auto" />
          <h4 className="text-base font-bold text-white">No matching terms found</h4>
          <p className="text-xs text-slate-400">
            Try adjusting your search query or switching to "All Terms".
          </p>
        </div>
      )}
    </div>
  );
};
