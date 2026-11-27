import React, { useState } from 'react';
import { itinerariesList } from '../data/itinerariesData';
import { CalendarDays, Clock, MapPin, CheckCircle, XCircle, Copy, CheckCircle2, Sparkles, Send } from 'lucide-react';

export const ItineraryBuilder = () => {
  const [selectedItineraryId, setSelectedItineraryId] = useState('5n6d');
  const [copiedType, setCopiedType] = useState(null);

  const currentPackage =
    itinerariesList.find((p) => p.id === selectedItineraryId) || itinerariesList[2];

  const copyForWhatsApp = () => {
    let text = `🌟 *${currentPackage.title}* 🌟\n`;
    text += `_${currentPackage.subtitle}_\n\n`;
    text += `🗓️ *DAY-BY-DAY ITINERARY:*\n`;

    currentPackage.itineraryDays.forEach((day) => {
      text += `\n*Day ${day.day}: ${day.title}*\n`;
      text += `📍 *Distance/Drive:* ${day.distance}\n`;
      text += `✨ *Highlights:* ${day.highlights}\n`;
      text += `🏨 *Overnight Stay:* ${day.stay}\n`;
      text += `🍽️ *Meals:* ${day.meals}\n`;
    });

    text += `\n✅ *PACKAGE INCLUSIONS:*\n`;
    currentPackage.inclusions.forEach((inc) => {
      text += `• ${inc}\n`;
    });

    text += `\n❌ *EXCLUSIONS:*\n`;
    currentPackage.exclusions.forEach((exc) => {
      text += `• ${exc}\n`;
    });

    text += `\n💬 *Let me know if you would like any customizations in this plan!*`;

    navigator.clipboard.writeText(text);
    setCopiedType('wa');
    setTimeout(() => setCopiedType(null), 2500);
  };

  const copyForEmail = () => {
    let text = `Tour Program: ${currentPackage.title}\n`;
    text += `Sub-title: ${currentPackage.subtitle}\n`;
    text += `Ideal For: ${currentPackage.bestFor}\n\n`;
    text += `DETAILED DAY-WISE SCHEDULE:\n`;
    text += `=======================================================\n`;

    currentPackage.itineraryDays.forEach((day) => {
      text += `DAY ${day.day}: ${day.title.toUpperCase()}\n`;
      text += `Route: ${day.distance}\n`;
      text += `Highlights: ${day.highlights}\n`;
      text += `Night Stay: ${day.stay} | Meals: ${day.meals}\n`;
      text += `-------------------------------------------------------\n`;
    });

    text += `\nINCLUSIONS:\n`;
    currentPackage.inclusions.forEach((inc) => {
      text += `[+] ${inc}\n`;
    });

    text += `\nEXCLUSIONS:\n`;
    currentPackage.exclusions.forEach((exc) => {
      text += `[-] ${exc}\n`;
    });

    navigator.clipboard.writeText(text);
    setCopiedType('email');
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2">
            <CalendarDays className="w-3.5 h-3.5" /> High-Converting Kashmir Tour Blueprints
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Standard & Customized Kashmir Itinerary Plans
          </h2>
          <p className="text-xs text-slate-400">
            Select a proven package blueprint, review day-by-day sightseeing timings, and copy formatted pitches directly to WhatsApp or Email.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyForWhatsApp}
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-emerald-600/20"
          >
            {copiedType === 'wa' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedType === 'wa' ? 'WhatsApp Text Copied!' : 'Copy for WhatsApp'}</span>
          </button>
          <button
            onClick={copyForEmail}
            className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer border border-slate-700"
          >
            {copiedType === 'email' ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            <span>{copiedType === 'email' ? 'Email Format Copied!' : 'Copy Email Format'}</span>
          </button>
        </div>
      </div>

      {/* Package Selector Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {itinerariesList.map((pkg) => {
          const isSelected = selectedItineraryId === pkg.id;
          return (
            <button
              key={pkg.id}
              onClick={() => setSelectedItineraryId(pkg.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500/80 shadow-md shadow-amber-500/10'
                  : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  {pkg.nightsCount}N / {pkg.daysCount}D
                </span>
                {pkg.id === '5n6d' && (
                  <span className="text-[9px] bg-rose-500/20 text-rose-400 px-1 py-0.2 rounded font-bold">
                    HOT
                  </span>
                )}
              </div>
              <h4 className="text-xs font-bold text-white mt-1 line-clamp-1">{pkg.title.split(':')[1]}</h4>
            </button>
          );
        })}
      </div>

      {/* Package Banner */}
      <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              {currentPackage.subtitle}
            </span>
            <h3 className="text-xl font-extrabold text-white mt-0.5">{currentPackage.title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 font-medium">
              🎯 Best For: {currentPackage.bestFor}
            </span>
          </div>
        </div>
      </div>

      {/* Day by Day Breakdown */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" /> Day-Wise Operational Schedule
        </h3>

        <div className="space-y-3">
          {currentPackage.itineraryDays.map((day) => (
            <div
              key={day.day}
              className="bg-slate-800/60 border border-slate-700/70 rounded-xl p-5 space-y-3 transition-all hover:border-amber-500/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-700/60">
                <div className="flex items-center gap-2.5">
                  <span className="h-7 w-7 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                    D{day.day}
                  </span>
                  <h4 className="text-sm font-bold text-white">{day.title}</h4>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> {day.distance}
                  </span>
                  <span className="bg-slate-900 px-2 py-0.5 rounded text-amber-300 font-medium border border-slate-800">
                    {day.meals}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {day.highlights}
              </p>

              <div className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>🏨 <strong>Overnight Stay:</strong> {day.stay}</span>
                <span className="text-emerald-400 font-semibold">Included in Package Voucher</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inclusions & Exclusions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Inclusions */}
        <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" /> Standard Inclusions
          </h4>
          <ul className="space-y-2">
            {currentPackage.inclusions.map((inc, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-emerald-100/90">
                <span className="text-emerald-400 font-bold shrink-0">✔</span>
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exclusions */}
        <div className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3">
          <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-400" /> Standard Exclusions
          </h4>
          <ul className="space-y-2">
            {currentPackage.exclusions.map((exc, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-rose-100/90">
                <span className="text-rose-400 font-bold shrink-0">✘</span>
                <span>{exc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
