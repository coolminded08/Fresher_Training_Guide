import React, { useState, useEffect } from 'react';
import {
  hotelTierRates as defaultHotelTierRates,
  vehicleTypes as defaultVehicleTypes,
  unionAddons as defaultUnionAddons,
  mealPlanModifiers,
  costingPresets
} from '../data/costingData';
import {
  Calculator,
  Users,
  BedDouble,
  Car,
  Percent,
  CheckCircle2,
  Copy,
  Sparkles,
  AlertCircle,
  TrendingUp,
  Receipt,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  Check,
  Share2,
  FileText,
  BadgeDollarSign,
  Mountain,
  Utensils,
  Settings,
  X,
  Save,
  CheckCheck,
  Lock
} from 'lucide-react';

export const CostingEngine = () => {
  // Preset selector
  const [selectedPresetId, setSelectedPresetId] = useState('jewels_5n6d');

  // Client info for quote
  const [clientName, setClientName] = useState('Rajesh Sharma');

  // OPERATOR CONFIRMED RATES STATE & PERSISTENCE
  const [operatorRatesActive, setOperatorRatesActive] = useState(true);
  const [showRateEditor, setShowRateEditor] = useState(false);
  const [activeEditorTab, setActiveEditorTab] = useState('hotels'); // 'hotels' | 'fleet' | 'unions'

  // Hotel Confirmed Rates per tier & destination
  const [customHotelRates, setCustomHotelRates] = useState(() => {
    try {
      const saved = localStorage.getItem('nst_operator_hotel_rates');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return JSON.parse(JSON.stringify(defaultHotelTierRates));
  });

  // Fleet Daily Confirmed Rates
  const [customVehicleRates, setCustomVehicleRates] = useState(() => {
    try {
      const saved = localStorage.getItem('nst_operator_vehicle_rates');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    const map = {};
    defaultVehicleTypes.forEach(v => {
      map[v.id] = v.dailyRate;
    });
    return map;
  });

  // Addon & Union Confirmed Rates
  const [customAddonRates, setCustomAddonRates] = useState(() => {
    try {
      const saved = localStorage.getItem('nst_operator_addon_rates');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    const map = {};
    defaultUnionAddons.forEach(a => {
      map[a.id] = a.costPerVehicle || a.costPerPerson || a.costFlat || 0;
    });
    return map;
  });

  const [ratesSavedNotice, setRatesSavedNotice] = useState(false);

  // Save Operator Rates to localStorage
  const saveOperatorRates = () => {
    localStorage.setItem('nst_operator_hotel_rates', JSON.stringify(customHotelRates));
    localStorage.setItem('nst_operator_vehicle_rates', JSON.stringify(customVehicleRates));
    localStorage.setItem('nst_operator_addon_rates', JSON.stringify(customAddonRates));
    setRatesSavedNotice(true);
    setTimeout(() => setRatesSavedNotice(false), 2500);
    setShowRateEditor(false);
  };

  // Reset to Standard Demo Rates
  const resetToStandardRates = () => {
    localStorage.removeItem('nst_operator_hotel_rates');
    localStorage.removeItem('nst_operator_vehicle_rates');
    localStorage.removeItem('nst_operator_addon_rates');
    setCustomHotelRates(JSON.parse(JSON.stringify(defaultHotelTierRates)));
    const vMap = {};
    defaultVehicleTypes.forEach(v => { vMap[v.id] = v.dailyRate; });
    setCustomVehicleRates(vMap);
    const aMap = {};
    defaultUnionAddons.forEach(a => { aMap[a.id] = a.costPerVehicle || a.costPerPerson || a.costFlat || 0; });
    setCustomAddonRates(aMap);
    setRatesSavedNotice(true);
    setTimeout(() => setRatesSavedNotice(false), 2500);
    setShowRateEditor(false);
  };

  // Core Inputs
  const [paxCount, setPaxCount] = useState(2);
  const [hotelTier, setHotelTier] = useState('deluxe');
  const [mealPlan, setMealPlan] = useState('map');
  const [vehicleId, setVehicleId] = useState('suv_ertiga');

  // Night stay distribution
  const [nights, setNights] = useState({
    srinagar: 2,
    gulmarg: 1,
    pahalgam: 1,
    sonamarg: 0,
    houseboat: 1,
    katra: 0,
    patnitop: 0,
    doodhpathri: 0,
    gurez: 0
  });

  // Selected add-ons
  const [selectedAddons, setSelectedAddons] = useState({
    pahalgam_abc: true,
    shikara_ride: true,
    sonamarg_zero: false,
    gulmarg_snow_chains: false,
    gondola_phase1: false,
    gondola_phase2: false,
    honeymoon_inclusions: false
  });

  // Profit Margin Controls
  const [markupType, setMarkupType] = useState('fixed'); // 'fixed' | 'percent' | 'lump'
  const [fixedMarkupPerPax, setFixedMarkupPerPax] = useState(3000);
  const [percentMarkup, setPercentMarkup] = useState(18);
  const [lumpSumMarkup, setLumpSumMarkup] = useState(6000);
  const [includeGst, setIncludeGst] = useState(true);

  // Copy states
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [copiedOfficeSheet, setCopiedOfficeSheet] = useState(false);

  // Helper calculations
  const totalNights = Object.values(nights).reduce((acc, curr) => acc + Number(curr || 0), 0);
  const totalDays = totalNights > 0 ? totalNights + 1 : 1;
  const roomsRequired = Math.ceil(paxCount / 2);

  // Effective Active Rates (Operator Confirmed vs Standard)
  const activeHotelTier = (operatorRatesActive ? customHotelRates[hotelTier] : defaultHotelTierRates[hotelTier]) || defaultHotelTierRates.deluxe;
  const activeVehicle = defaultVehicleTypes.find((v) => v.id === vehicleId) || defaultVehicleTypes[0];
  const activeDailyFleetRate = operatorRatesActive && customVehicleRates[vehicleId] !== undefined
    ? Number(customVehicleRates[vehicleId])
    : activeVehicle.dailyRate;

  // 1. Calculate Pre-Sales Net Hotel Cost with Confirmed Rates
  let rawHotelCost = 0;
  const tierRates = activeHotelTier.rates;
  Object.keys(nights).forEach((dest) => {
    const nightCount = Number(nights[dest] || 0);
    const ratePerRoom = Number(tierRates[dest] || 0);
    rawHotelCost += nightCount * ratePerRoom * roomsRequired;
  });

  // Meal modifier calculation
  const mealModPerPax = mealPlanModifiers[mealPlan]?.costPerPaxPerNight || 0;
  const totalMealMod = mealModPerPax * paxCount * totalNights;
  const totalNetHotelCost = Math.max(0, rawHotelCost + totalMealMod);

  // 2. Calculate Pre-Sales Net Transport Cost with Confirmed Rates
  const totalNetTransportCost = totalDays * activeDailyFleetRate;

  // 3. Calculate Pre-Sales Addons & Sightseeing Cost with Confirmed Rates
  let totalNetAddonsCost = 0;
  defaultUnionAddons.forEach((addon) => {
    if (selectedAddons[addon.id]) {
      const activeCost = operatorRatesActive && customAddonRates[addon.id] !== undefined
        ? Number(customAddonRates[addon.id])
        : (addon.costPerVehicle || addon.costPerPerson || addon.costFlat || 0);

      if (addon.costPerVehicle) {
        const vehiclesNeeded = Math.ceil(paxCount / (addon.id === 'shikara_ride' ? 4 : 6));
        totalNetAddonsCost += activeCost * vehiclesNeeded;
      } else if (addon.costPerPerson) {
        totalNetAddonsCost += activeCost * paxCount;
      } else if (addon.costFlat) {
        totalNetAddonsCost += activeCost;
      }
    }
  });

  // Total Pre-Sales Net B2B Cost (Internal Base Cost)
  const totalNetCost = totalNetHotelCost + totalNetTransportCost + totalNetAddonsCost;
  const netPerPax = paxCount > 0 ? totalNetCost / paxCount : 0;

  // 4. Calculate Added Profit Margin
  let totalProfit = 0;
  if (markupType === 'fixed') {
    totalProfit = fixedMarkupPerPax * paxCount;
  } else if (markupType === 'percent') {
    totalProfit = (totalNetCost * percentMarkup) / 100;
  } else if (markupType === 'lump') {
    totalProfit = lumpSumMarkup;
  }
  const profitPerPax = paxCount > 0 ? totalProfit / paxCount : 0;
  const grossTotal = totalNetCost + totalProfit;
  const profitMarginPercent = grossTotal > 0 ? ((totalProfit / grossTotal) * 100).toFixed(1) : 0;

  // 5. GST (5% Tour Operator GST)
  const gstAmount = includeGst ? grossTotal * 0.05 : 0;
  const finalSellingPrice = grossTotal + gstAmount;
  const finalPerPax = paxCount > 0 ? finalSellingPrice / paxCount : 0;

  // 1-Click Load Preset
  const applyPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setPaxCount(preset.pax);
    setHotelTier(preset.hotelTier);
    setMealPlan(preset.mealPlan);
    setVehicleId(preset.vehicleId);
    setNights({ ...preset.nights });
    setSelectedAddons({ ...preset.addons });
    setMarkupType(preset.markupType);
    if (preset.markupType === 'fixed') {
      setFixedMarkupPerPax(preset.markupValue);
    } else {
      setPercentMarkup(preset.markupValue);
    }
  };

  const updateNight = (dest, delta) => {
    setNights((prev) => ({
      ...prev,
      [dest]: Math.max(0, (Number(prev[dest]) || 0) + delta)
    }));
  };

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) => ({
      ...prev,
      [addonId]: !prev[addonId]
    }));
  };

  // Update a single hotel rate in operator custom rates
  const handleHotelRateChange = (tierKey, destKey, val) => {
    const num = Math.max(0, parseInt(val) || 0);
    setCustomHotelRates(prev => ({
      ...prev,
      [tierKey]: {
        ...prev[tierKey],
        rates: {
          ...prev[tierKey].rates,
          [destKey]: num
        }
      }
    }));
  };

  // Update a vehicle rate in operator custom rates
  const handleVehicleRateChange = (vId, val) => {
    const num = Math.max(0, parseInt(val) || 0);
    setCustomVehicleRates(prev => ({
      ...prev,
      [vId]: num
    }));
  };

  // Update an addon rate in operator custom rates
  const handleAddonRateChange = (aId, val) => {
    const num = Math.max(0, parseInt(val) || 0);
    setCustomAddonRates(prev => ({
      ...prev,
      [aId]: num
    }));
  };

  // Copy B2C WhatsApp Quote for Client
  const copyClientQuote = () => {
    const text = `*🌟 NORTHERN SHOVELLER TOURS & TRAVELS — HOLIDAY QUOTE*
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Guest Name:* ${clientName}
👥 *Travelers:* ${paxCount} Adult(s) (${roomsRequired} Double Room${roomsRequired > 1 ? 's' : ''})
🗓️ *Duration:* ${totalNights} Nights / ${totalDays} Days
🏨 *Hotel Tier:* ${activeHotelTier.name}
🍽️ *Meal Plan:* ${mealPlanModifiers[mealPlan]?.name}
🚗 *Dedicated Transport:* Private ${activeVehicle.name} (${totalDays} Days)
━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 *NIGHT STAY ITINERARY:*
${nights.srinagar > 0 ? `• Srinagar Hotel: ${nights.srinagar} Night(s)\n` : ''}${nights.gulmarg > 0 ? `• Gulmarg (Meadow of Flowers): ${nights.gulmarg} Night(s)\n` : ''}${nights.pahalgam > 0 ? `• Pahalgam (Valley of Shepherds): ${nights.pahalgam} Night(s)\n` : ''}${nights.houseboat > 0 ? `• Deluxe Dal Lake Houseboat: ${nights.houseboat} Night(s)\n` : ''}${nights.sonamarg > 0 ? `• Sonamarg (Meadow of Gold): ${nights.sonamarg} Night(s)\n` : ''}${nights.katra > 0 ? `• Katra (Vaishno Devi Darshan): ${nights.katra} Night(s)\n` : ''}${nights.gurez > 0 ? `• Gurez Valley (Hidden Frontier): ${nights.gurez} Night(s)\n` : ''}${nights.doodhpathri > 0 ? `• Doodhpathri: ${nights.doodhpathri} Night(s)\n` : ''}
✅ *PACKAGE INCLUSIONS:*
• Accommodations in verified mountain-view properties
• Daily warm breakfast & gourmet dinner (MAP Plan)
• Dedicated sanitized private vehicle for all airport & intercity transfers
• Driver daily allowance, toll taxes, state permits & parking
${selectedAddons.shikara_ride ? '• 01-Hour private Dal Lake sunset Shikara ride\n' : ''}${selectedAddons.pahalgam_abc ? '• Pahalgam local union taxi for Aru Valley, Betaab Valley & Chandanwari\n' : ''}${selectedAddons.sonamarg_zero ? '• Sonamarg local union cab for Zero Point & Thajiwas\n' : ''}${selectedAddons.gulmarg_snow_chains ? '• Tangmarg-Gulmarg winter snow chain 4x4 vehicle\n' : ''}${selectedAddons.gondola_phase1 ? '• Gulmarg Gondola Phase 1 Cable Car tickets included\n' : ''}${selectedAddons.gondola_phase2 ? '• Gulmarg Gondola Phase 2 Apharwat tickets included\n' : ''}${selectedAddons.honeymoon_inclusions ? '• Romantic honeymoon flower bed decoration, candlelight dinner & celebration cake\n' : ''}• 24x7 local ground emergency & SOS assistance
━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 *OFFICIAL QUOTATION RATE:*
👉 *₹${Math.round(finalPerPax).toLocaleString('en-IN')}/-* per person
👉 *Total Amount:* *₹${Math.round(finalSellingPrice).toLocaleString('en-IN')}/-* ${includeGst ? '(Inclusive of 5% GST)' : '(GST 5% Extra)'}
━━━━━━━━━━━━━━━━━━━━━━━━━━
_📌 Note: Rates valid for 48 hours subject to room availability at the time of token advance._
_Northern Shoveller Tour and Travels • TRC Srinagar J&K_`;

    navigator.clipboard.writeText(text);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2500);
  };

  // Copy B2B Internal Office Cost Sheet (Pre-Sales + Profit)
  const copyOfficeSheet = () => {
    const text = `*OFFICE INTERNAL PRE-SALES COST SHEET & MARGIN REPORT*
Trip Advisor: Sales Executive Desk
Client: ${clientName} | Pax: ${paxCount} | Duration: ${totalNights}N/${totalDays}D
Rates Status: ${operatorRatesActive ? 'Confirmed Operator Contract Rates' : 'Standard Demo Benchmark Rates'}
───────────────────────────
1. NET HOTEL COST: ₹${Math.round(totalNetHotelCost).toLocaleString('en-IN')} (${activeHotelTier.name}, ${roomsRequired} Rooms, ${mealPlan.toUpperCase()})
2. NET FLEET COST: ₹${Math.round(totalNetTransportCost).toLocaleString('en-IN')} (${activeVehicle.name}, ${totalDays} Days @ ₹${activeDailyFleetRate}/day)
3. NET SIGHTSEEING/UNIONS: ₹${Math.round(totalNetAddonsCost).toLocaleString('en-IN')}
───────────────────────────
🏢 TOTAL PRE-SALES NET COST: ₹${Math.round(totalNetCost).toLocaleString('en-IN')} (₹${Math.round(netPerPax).toLocaleString('en-IN')}/pax)
💼 COMPANY PROFIT EARNED: ₹${Math.round(totalProfit).toLocaleString('en-IN')} (₹${Math.round(profitPerPax).toLocaleString('en-IN')}/pax, ${profitMarginPercent}% Margin)
🏛️ GOVT GST (5%): ₹${Math.round(gstAmount).toLocaleString('en-IN')}
───────────────────────────
🌟 FINAL B2C CLIENT QUOTE: ₹${Math.round(finalSellingPrice).toLocaleString('en-IN')} (₹${Math.round(finalPerPax).toLocaleString('en-IN')}/pax)`;

    navigator.clipboard.writeText(text);
    setCopiedOfficeSheet(true);
    setTimeout(() => setCopiedOfficeSheet(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12 w-full max-w-full">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <Calculator className="w-3.5 h-3.5" /> Direct URL: /costingcalculator
              </span>

              {/* Operator Confirmed Rates Badge & Toggle */}
              <button
                onClick={() => setOperatorRatesActive(!operatorRatesActive)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  operatorRatesActive
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
                title="Click to toggle between Operator Confirmed Rates vs Standard Demo Benchmarks"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{operatorRatesActive ? '🟢 Confirmed Operator Rates Active' : '⚪ Standard Demo Benchmarks'}</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Interactive Tour Costing, Pre-Sales Net & Profit Calculator
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Use live <strong>confirmed rates from operators and hoteliers</strong> or customize any room tariff, cab hire, and union addon. 
              The engine automatically computes exact Pre-Sales Net costs, applies your profit margin, and generates instant WhatsApp quotations.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Open Rate Card Editor Button */}
            <button
              onClick={() => setShowRateEditor(true)}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-xs touch-manipulation shadow-md"
              title="Edit confirmed vendor rates for hotels, cabs, and sightseeing"
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span>Edit Confirmed Tariffs</span>
            </button>

            <button
              onClick={copyClientQuote}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/25 transition-all cursor-pointer text-xs touch-manipulation"
            >
              {copiedQuote ? <CheckCircle2 className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
              <span>{copiedQuote ? 'Quote Copied!' : 'Copy WhatsApp Quote'}</span>
            </button>

            <button
              onClick={copyOfficeSheet}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-3 py-2.5 rounded-xl transition-all cursor-pointer text-xs touch-manipulation"
              title="Copy internal vendor breakdown for Accounts & Team Leader"
            >
              {copiedOfficeSheet ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <FileText className="w-4 h-4 text-slate-400" />}
              <span>{copiedOfficeSheet ? 'Sheet Copied!' : 'Office Net Sheet'}</span>
            </button>
          </div>
        </div>

        {/* 1-Click Interactive Presets Bar */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> 1-Click Itinerary Presets (Instant Automatic Fill):
            </span>
            <span className="text-[11px] text-slate-400">Click any preset to pre-fill nights, hotels & fleet</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {costingPresets.map((preset) => {
              const isSelected = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`p-2.5 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between border touch-manipulation ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 text-white shadow-md shadow-amber-500/10'
                      : 'bg-slate-900/80 hover:bg-slate-800/90 border-slate-800 text-slate-300'
                  }`}
                >
                  <div>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider block w-fit mb-1 ${
                      isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {preset.badge}
                    </span>
                    <span className="text-xs font-bold block leading-tight">{preset.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {preset.pax} Pax • {preset.hotelTier}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Input Controls (7 Cols on lg) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Guest Name & Party Size */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-2 text-white">
                <Users className="w-4 h-4 text-amber-400" /> 1. Guest Information & Travelers
              </span>
              <span className="text-slate-400 text-[11px] font-normal">Double sharing standard</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">Client Name:</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">Paying Adults (Pax):</label>
                <div className="flex items-center">
                  <button
                    onClick={() => setPaxCount(Math.max(1, paxCount - 1))}
                    className="p-2 bg-slate-800 hover:bg-slate-700 rounded-l-xl text-slate-300 border border-r-0 border-slate-700 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={paxCount}
                    onChange={(e) => setPaxCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-slate-950 border-y border-slate-700 py-2 text-center text-xs text-amber-400 font-bold focus:outline-none"
                  />
                  <button
                    onClick={() => setPaxCount(paxCount + 1)}
                    className="p-2 bg-slate-800 hover:bg-slate-700 rounded-r-xl text-slate-300 border border-l-0 border-slate-700 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">Rooms Required:</label>
                <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-semibold flex items-center justify-between">
                  <span>{roomsRequired} Double Room{roomsRequired > 1 ? 's' : ''}</span>
                  <span className="text-[10px] text-slate-500">2 Pax/Room</span>
                </div>
              </div>
            </div>

            {/* Quick Party Size Selector */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[11px] text-slate-400 mr-1">Quick Select Pax:</span>
              {[2, 3, 4, 5, 6, 8, 12, 16].map((num) => (
                <button
                  key={num}
                  onClick={() => setPaxCount(num)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    paxCount === num
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {num} Pax
                </button>
              ))}
            </div>
          </div>

          {/* Card 2: Interactive Night Stay Distribution */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <span className="flex items-center gap-2 text-white">
                  <BedDouble className="w-4 h-4 text-cyan-400" /> 2. Night Stay Distribution Across J&K
                </span>
              </h3>
              <div className="flex items-center gap-2 text-xs font-bold text-white bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">
                <span>Total:</span>
                <span className="text-amber-400 font-mono">{totalNights} Nights</span>
                <span>/</span>
                <span className="text-emerald-400 font-mono">{totalDays} Days</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { key: 'srinagar', label: 'Srinagar Hotel', desc: 'Mughal Gardens & Boulevard' },
                { key: 'gulmarg', label: 'Gulmarg Resort', desc: 'Gondola & Alpine Meadow' },
                { key: 'pahalgam', label: 'Pahalgam Valley', desc: 'Lidder River & Pine Forests' },
                { key: 'houseboat', label: 'Dal Lake Houseboat', desc: 'Carved Cedarwood & Shikara' },
                { key: 'sonamarg', label: 'Sonamarg Stay', desc: 'Glaciers & River Sindh' },
                { key: 'katra', label: 'Katra (Vaishno Devi)', desc: 'Holy Shrine Base Camp' },
                { key: 'doodhpathri', label: 'Doodhpathri Stay', desc: 'Meadow of Milk & Shaliganga' },
                { key: 'gurez', label: 'Gurez Valley (Dawar)', desc: 'Habba Khatoon & Kishanganga' },
                { key: 'patnitop', label: 'Patnitop Hill Stay', desc: 'Sanasar & Pine Hills' }
              ].map((dest) => {
                const count = Number(nights[dest.key] || 0);
                const currentDestRate = Number(tierRates[dest.key] || 0);

                return (
                  <div
                    key={dest.key}
                    className={`p-3 rounded-xl border transition-all flex flex-col justify-between ${
                      count > 0
                        ? 'bg-slate-800/80 border-slate-600 shadow-sm'
                        : 'bg-slate-950/60 border-slate-800/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white leading-tight">{dest.label}</span>
                        {count > 0 && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded">
                            {count}N
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5 line-clamp-1">{dest.desc}</span>
                      <span className="text-[10px] text-emerald-400/90 font-mono block mt-1">
                        ₹{currentDestRate.toLocaleString('en-IN')}/rm/nt
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-800">
                      <span className="text-[10px] text-slate-400">Nights:</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateNight(dest.key, -1)}
                          className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer border border-slate-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{count}</span>
                        <button
                          onClick={() => updateNight(dest.key, 1)}
                          className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer border border-slate-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 3: Hotel Tier & Meal Plan */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <span className="flex items-center gap-2 text-white">
                  <Utensils className="w-4 h-4 text-emerald-400" /> 3. Hotel Star Tier & Meal Plan
                </span>
              </h3>

              <button
                onClick={() => { setActiveEditorTab('hotels'); setShowRateEditor(true); }}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold cursor-pointer"
              >
                <Settings className="w-3 h-3" /> Edit Confirmed Room Rates
              </button>
            </div>

            {/* Hotel Tier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.values(operatorRatesActive ? customHotelRates : defaultHotelTierRates).map((tier) => {
                const isSelected = hotelTier === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setHotelTier(tier.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-950/30 border-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">{tier.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          isSelected ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {tier.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{tier.desc}</p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">Srinagar confirmed rate:</span>
                      <span className="font-mono text-emerald-400 font-bold">₹{tier.rates.srinagar.toLocaleString('en-IN')}/room/night</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Meal Plan Selectors */}
            <div>
              <label className="text-xs text-slate-300 font-medium block mb-1.5">Meal Plan Classification:</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {Object.values(mealPlanModifiers).map((plan) => {
                  const isSelected = mealPlan === plan.id;
                  return (
                    <button
                      key={plan.id}
                      onClick={() => setMealPlan(plan.id)}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-500 text-white font-bold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-xs block leading-tight">{plan.name}</span>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        {plan.costPerPaxPerNight === 0 ? 'Standard baseline' : plan.costPerPaxPerNight > 0 ? `+₹${plan.costPerPaxPerNight}/pax/night` : `-₹${Math.abs(plan.costPerPaxPerNight)}/pax/night`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 4: Vehicle & Transport Fleet */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <span className="flex items-center gap-2 text-white">
                  <Car className="w-4 h-4 text-amber-400" /> 4. Dedicated Private Vehicle Fleet
                </span>
                <span className="text-slate-400 text-[11px] font-normal">({totalDays} Tour Days)</span>
              </h3>

              <button
                onClick={() => { setActiveEditorTab('fleet'); setShowRateEditor(true); }}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold cursor-pointer"
              >
                <Settings className="w-3 h-3" /> Edit Confirmed Fleet Rates
              </button>
            </div>

            <div className="space-y-2">
              {defaultVehicleTypes.map((veh) => {
                const isSelected = vehicleId === veh.id;
                const dailyRate = operatorRatesActive && customVehicleRates[veh.id] !== undefined
                  ? Number(customVehicleRates[veh.id])
                  : veh.dailyRate;
                const totalFleetCost = dailyRate * totalDays;

                return (
                  <div
                    key={veh.id}
                    onClick={() => setVehicleId(veh.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{veh.name}</span>
                        <span className="text-[10px] bg-slate-800 text-amber-400 px-2 py-0.5 rounded border border-slate-700 font-semibold">
                          Max {veh.maxPax} Pax
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">({veh.tag})</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">{veh.bestFor}</span>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-white block">
                        ₹{dailyRate.toLocaleString('en-IN')}/day
                      </span>
                      <span className="text-[11px] font-mono text-amber-400 font-bold block">
                        = ₹{totalFleetCost.toLocaleString('en-IN')} total ({totalDays} days)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 5: Local Taxi Unions & Sightseeing Add-ons */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <span className="flex items-center gap-2 text-white">
                  <Mountain className="w-4 h-4 text-cyan-400" /> 5. Local Taxi Unions & Experience Add-ons
                </span>
              </h3>

              <button
                onClick={() => { setActiveEditorTab('unions'); setShowRateEditor(true); }}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold cursor-pointer"
              >
                <Settings className="w-3 h-3" /> Edit Confirmed Union Rates
              </button>
            </div>

            <div className="space-y-2">
              {defaultUnionAddons.map((addon) => {
                const isChecked = Boolean(selectedAddons[addon.id]);
                const activeCost = operatorRatesActive && customAddonRates[addon.id] !== undefined
                  ? Number(customAddonRates[addon.id])
                  : (addon.costPerVehicle || addon.costPerPerson || addon.costFlat || 0);

                let costLabel = '';
                if (addon.costPerVehicle) costLabel = `₹${activeCost.toLocaleString('en-IN')}/cab`;
                if (addon.costPerPerson) costLabel = `₹${activeCost.toLocaleString('en-IN')}/person`;
                if (addon.costFlat) costLabel = `₹${activeCost.toLocaleString('en-IN')} total`;

                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isChecked
                        ? 'bg-cyan-950/20 border-cyan-500/80'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border ${
                        isChecked ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-600 bg-slate-800'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{addon.name}</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {addon.category}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 block mt-0.5">{addon.desc}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-cyan-400">{costLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Pre-Sales Net + Profit Margins + B2C Quote Display (5 Cols on lg) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          {/* SECTION A: PRE-SALES B2B NET COST BREAKDOWN */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Receipt className="w-4 h-4" /> 1. Pre-Sales Net B2B Cost
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                operatorRatesActive
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}>
                {operatorRatesActive ? '🟢 Confirmed Net Rates' : 'Standard Demo Rates'}
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/60">
                <span className="text-slate-300">
                  🏨 Verified Hotels & Stays ({totalNights}N, {roomsRequired} Room{roomsRequired > 1 ? 's' : ''}, {mealPlan.toUpperCase()}):
                </span>
                <span className="font-mono font-bold text-white">₹{Math.round(totalNetHotelCost).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/60">
                <span className="text-slate-300">
                  🚗 Dedicated Fleet ({activeVehicle.name}, {totalDays} Days):
                </span>
                <span className="font-mono font-bold text-white">₹{Math.round(totalNetTransportCost).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/60">
                <span className="text-slate-300">
                  🚠 Local Taxi Unions & Sightseeing Add-ons:
                </span>
                <span className="font-mono font-bold text-white">₹{Math.round(totalNetAddonsCost).toLocaleString('en-IN')}</span>
              </div>

              {/* Total Net Sum */}
              <div className="p-3 bg-cyan-950/20 border border-cyan-500/30 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-cyan-300 block">Total Pre-Sales Net Cost:</span>
                  <span className="text-[10px] text-slate-400">Total payable to suppliers</span>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold font-mono text-cyan-300 block">
                    ₹{Math.round(totalNetCost).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 block">
                    ₹{Math.round(netPerPax).toLocaleString('en-IN')} / person
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION B: PROFIT MARGIN & COMMISSION CONTROLLER */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" /> 2. Company Profit & Advisor Markup
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                +{profitMarginPercent}% Margin
              </span>
            </div>

            {/* Markup Mode Switcher */}
            <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setMarkupType('fixed')}
                className={`py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  markupType === 'fixed'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Fixed ₹/Pax
              </button>
              <button
                onClick={() => setMarkupType('percent')}
                className={`py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  markupType === 'percent'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                % on Net
              </button>
              <button
                onClick={() => setMarkupType('lump')}
                className={`py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  markupType === 'lump'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Flat ₹ Lump
              </button>
            </div>

            {/* Dynamic Profit Value Inputs */}
            {markupType === 'fixed' && (
              <div className="space-y-2">
                <label className="text-xs text-slate-300 font-medium block">
                  Profit Margin Per Traveler (₹):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="250"
                    min="500"
                    value={fixedMarkupPerPax}
                    onChange={(e) => setFixedMarkupPerPax(Number(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                  />
                  <div className="flex items-center gap-1">
                    {[1500, 2500, 3500, 5000].map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setFixedMarkupPerPax(amt)}
                        className={`px-2 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer whitespace-nowrap ${
                          fixedMarkupPerPax === amt
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        ₹{amt / 1000}k
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {markupType === 'percent' && (
              <div className="space-y-2">
                <label className="text-xs text-slate-300 font-medium block">
                  Percentage Markup on Net Cost (%):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="1"
                    min="5"
                    max="60"
                    value={percentMarkup}
                    onChange={(e) => setPercentMarkup(Number(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                  />
                  <div className="flex items-center gap-1">
                    {[10, 15, 20, 25].map((pct) => (
                      <button
                        key={pct}
                        onClick={() => setPercentMarkup(pct)}
                        className={`px-2 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer ${
                          percentMarkup === pct
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {markupType === 'lump' && (
              <div className="space-y-2">
                <label className="text-xs text-slate-300 font-medium block">
                  Total File Company Profit (₹ Lump Sum):
                </label>
                <input
                  type="number"
                  step="500"
                  min="1000"
                  value={lumpSumMarkup}
                  onChange={(e) => setLumpSumMarkup(Number(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                />
              </div>
            )}

            {/* Profit Result Display Box */}
            <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-300 block">Total Profit Earned:</span>
                <span className="text-[10px] text-slate-400">Net margin to Northern Shoveller</span>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold font-mono text-emerald-400 block">
                  +₹{Math.round(totalProfit).toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] font-mono text-slate-400 block">
                  +₹{Math.round(profitPerPax).toLocaleString('en-IN')} / person
                </span>
              </div>
            </div>

            {/* GST Controller */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGst}
                  onChange={(e) => setIncludeGst(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
                <span className="text-slate-300">Add 5% Tour Operator GST</span>
              </label>
              <span className="font-mono text-slate-300">
                {includeGst ? `+₹${Math.round(gstAmount).toLocaleString('en-IN')}` : 'GST 0%'}
              </span>
            </div>
          </div>

          {/* SECTION C: FINAL B2C CLIENT QUOTE CARD */}
          <div className="bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 border-2 border-amber-500/60 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> 3. Final Client Selling Price
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-extrabold">
                Quotation Ready
              </span>
            </div>

            <div className="p-4 bg-slate-950/90 border border-amber-500/30 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Quoted Price Per Person:</span>
                <span className="text-2xl sm:text-3xl font-black font-mono text-amber-400">
                  ₹{Math.round(finalPerPax).toLocaleString('en-IN')}/-
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Per Adult ({paxCount} Travelers)
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Total File Amount:</span>
                <span className="text-xl sm:text-2xl font-black font-mono text-white">
                  ₹{Math.round(finalSellingPrice).toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-emerald-400 block mt-0.5">
                  {includeGst ? 'Incl. 5% GST' : 'Excl. GST'}
                </span>
              </div>
            </div>

            {/* Cost Composition Visual Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>Cost Composition Breakdown:</span>
                <span className="font-mono text-slate-300">
                  Net: {Math.round((totalNetCost / finalSellingPrice) * 100)}% • Profit: {Math.round((totalProfit / finalSellingPrice) * 100)}% • GST: {includeGst ? '5%' : '0%'}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                <div
                  style={{ width: `${(totalNetCost / finalSellingPrice) * 100}%` }}
                  className="bg-cyan-500 h-full"
                  title="Pre-Sales Net Cost"
                ></div>
                <div
                  style={{ width: `${(totalProfit / finalSellingPrice) * 100}%` }}
                  className="bg-emerald-500 h-full"
                  title="Company Profit"
                ></div>
                {includeGst && (
                  <div
                    style={{ width: `${(gstAmount / finalSellingPrice) * 100}%` }}
                    className="bg-amber-500 h-full"
                    title="Government GST 5%"
                  ></div>
                )}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-500"></span> Pre-Sales Net Cost
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Company Profit
                </span>
                {includeGst && (
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> GST 5%
                  </span>
                )}
              </div>
            </div>

            {/* Copy Quote Button */}
            <button
              onClick={copyClientQuote}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all touch-manipulation"
            >
              {copiedQuote ? <CheckCircle2 className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
              <span>{copiedQuote ? 'WhatsApp Quote Copied!' : 'Copy WhatsApp Quote for Client'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* OPERATOR CONFIRMED RATE CARD EDITOR MODAL */}
      {showRateEditor && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl relative">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                    Operator Confirmed Rate Card & Supplier Contract Tariffs
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Customize your confirmed contracted rates with Kashmiri hoteliers, transport unions, and activity operators.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowRateEditor(false)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center gap-2 px-4 sm:px-5 pt-3 border-b border-slate-800 bg-slate-950/40 shrink-0">
              <button
                onClick={() => setActiveEditorTab('hotels')}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  activeEditorTab === 'hotels'
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <BedDouble className="w-4 h-4" /> Hotel Room Tariffs
              </button>
              <button
                onClick={() => setActiveEditorTab('fleet')}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  activeEditorTab === 'fleet'
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Car className="w-4 h-4" /> Fleet Daily Rates
              </button>
              <button
                onClick={() => setActiveEditorTab('unions')}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  activeEditorTab === 'unions'
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Mountain className="w-4 h-4" /> Union Cabs & Sightseeing
              </button>
            </div>

            {/* Modal Body Content (Scrollable) */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-6 flex-1 mobile-scroll-y">
              {/* TAB 1: HOTELS TARIFF EDITOR */}
              {activeEditorTab === 'hotels' && (
                <div className="space-y-6">
                  {Object.keys(customHotelRates).map((tierKey) => {
                    const tier = customHotelRates[tierKey];
                    return (
                      <div key={tierKey} className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                          <div>
                            <span className="text-sm font-bold text-white block">{tier.name}</span>
                            <span className="text-[11px] text-slate-400">{tier.desc}</span>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30">
                            {tier.badge}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {Object.keys(tier.rates).map((destKey) => (
                            <div key={destKey} className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                              <label className="text-[11px] font-semibold text-slate-300 block capitalize mb-1">
                                {destKey} (₹/room/night):
                              </label>
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-slate-400">₹</span>
                                <input
                                  type="number"
                                  step="100"
                                  value={tier.rates[destKey] || 0}
                                  onChange={(e) => handleHotelRateChange(tierKey, destKey, e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-emerald-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 2: FLEET DAILY RATES EDITOR */}
              {activeEditorTab === 'fleet' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400 mb-2">
                    Enter the confirmed net daily vehicle hire rate contracted with your transporter or cab union (including fuel, driver DA, and toll permits):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {defaultVehicleTypes.map((veh) => {
                      const currentVal = customVehicleRates[veh.id] !== undefined ? customVehicleRates[veh.id] : veh.dailyRate;
                      return (
                        <div key={veh.id} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-xs font-bold text-white block">{veh.name}</span>
                              <span className="text-[10px] text-slate-400">{veh.bestFor}</span>
                            </div>
                            <span className="text-[10px] bg-slate-800 text-amber-400 px-2 py-0.5 rounded font-semibold">
                              Max {veh.maxPax} Pax
                            </span>
                          </div>

                          <div>
                            <label className="text-[11px] text-slate-400 font-medium block mb-1">
                              Confirmed Net Rate Per Day (₹):
                            </label>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-slate-400">₹</span>
                              <input
                                type="number"
                                step="100"
                                value={currentVal}
                                onChange={(e) => handleVehicleRateChange(veh.id, e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: UNIONS & SIGHTSEEING ADDONS EDITOR */}
              {activeEditorTab === 'unions' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400 mb-2">
                    Update current official taxi union charges and local activity contract rates across Kashmir:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {defaultUnionAddons.map((addon) => {
                      const currentVal = customAddonRates[addon.id] !== undefined
                        ? customAddonRates[addon.id]
                        : (addon.costPerVehicle || addon.costPerPerson || addon.costFlat || 0);

                      let unitDesc = '₹ Flat Cost';
                      if (addon.costPerVehicle) unitDesc = '₹ Per Local Cab';
                      if (addon.costPerPerson) unitDesc = '₹ Per Person';

                      return (
                        <div key={addon.id} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-xs font-bold text-white block">{addon.name}</span>
                              <span className="text-[10px] text-slate-400">{addon.desc}</span>
                            </div>
                            <span className="text-[9px] bg-slate-800 text-cyan-400 px-2 py-0.5 rounded font-semibold shrink-0">
                              {addon.category}
                            </span>
                          </div>

                          <div>
                            <label className="text-[11px] text-slate-400 font-medium block mb-1">
                              Confirmed Tariff ({unitDesc}):
                            </label>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-slate-400">₹</span>
                              <input
                                type="number"
                                step="50"
                                value={currentVal}
                                onChange={(e) => handleAddonRateChange(addon.id, e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-cyan-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={resetToStandardRates}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Standard Benchmarks</span>
                </button>

                {ratesSavedNotice && (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 animate-pulse">
                    <CheckCheck className="w-4 h-4" /> Operator Rates Saved to Storage!
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setShowRateEditor(false)}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={saveOperatorRates}
                  className="w-full sm:w-auto px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Confirmed Rates & Calculate</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
