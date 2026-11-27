import React, { useState } from 'react';
import { hotelTierRates, vehicleTypes, unionAddons, mealPlanModifiers } from '../data/costingData';
import { Calculator, Users, BedDouble, Car, Percent, CheckCircle2, Copy, Sparkles, AlertCircle, FileSpreadsheet } from 'lucide-react';

export const CostingEngine = () => {
  // Inputs
  const [paxCount, setPaxCount] = useState(2);
  const [hotelTier, setHotelTier] = useState('deluxe');
  const [mealPlan, setMealPlan] = useState('map');
  const [vehicleId, setVehicleId] = useState('sedan');
  
  // Nights split
  const [nights, setNights] = useState({
    srinagar: 2,
    gulmarg: 1,
    pahalgam: 1,
    sonamarg: 0,
    houseboat: 1,
    katra: 0,
    patnitop: 0
  });

  // Union addons checked
  const [selectedAddons, setSelectedAddons] = useState({
    pahalgam_abc: true,
    shikara_ride: true,
    sonamarg_zero: false,
    gulmarg_snow_chains: false
  });

  // Markup
  const [markupType, setMarkupType] = useState('fixed'); // 'fixed' or 'percent'
  const [fixedMarkupPerPax, setFixedMarkupPerPax] = useState(2500);
  const [percentMarkup, setPercentMarkup] = useState(15);
  const [includeGst, setIncludeGst] = useState(true);

  // Copy state
  const [copied, setCopied] = useState(false);

  // Helper functions
  const totalNights = Object.values(nights).reduce((a, b) => a + Number(b), 0);
  const totalDays = totalNights > 0 ? totalNights + 1 : 1;
  const roomsRequired = Math.ceil(paxCount / 2);

  // Selected vehicle
  const selectedVehicle = vehicleTypes.find((v) => v.id === vehicleId) || vehicleTypes[0];

  // 1. Calculate Hotel Cost
  const rates = hotelTierRates[hotelTier].rates;
  let rawHotelCost = 0;
  rawHotelCost += (nights.srinagar || 0) * (rates.srinagar || 0) * roomsRequired;
  rawHotelCost += (nights.gulmarg || 0) * (rates.gulmarg || 0) * roomsRequired;
  rawHotelCost += (nights.pahalgam || 0) * (rates.pahalgam || 0) * roomsRequired;
  rawHotelCost += (nights.sonamarg || 0) * (rates.sonamarg || 0) * roomsRequired;
  rawHotelCost += (nights.houseboat || 0) * (rates.houseboat || 0) * roomsRequired;
  rawHotelCost += (nights.katra || 0) * (rates.katra || 0) * roomsRequired;
  rawHotelCost += (nights.patnitop || 0) * (rates.patnitop || 0) * roomsRequired;

  // Meal modifier
  const mealModPerPax = mealPlanModifiers[mealPlan].costPerPaxPerNight;
  const totalMealMod = mealModPerPax * paxCount * totalNights;
  const totalHotelCost = Math.max(0, rawHotelCost + totalMealMod);

  // 2. Calculate Vehicle Cost
  const totalTransportCost = totalDays * selectedVehicle.dailyRate;

  // 3. Union Addons Cost
  let totalAddonsCost = 0;
  unionAddons.forEach((addon) => {
    if (selectedAddons[addon.id]) {
      // Scale by vehicle capacity if tempo/large group
      const vehiclesNeeded = Math.ceil(paxCount / 4);
      totalAddonsCost += addon.costPerVehicle * (addon.id === 'shikara_ride' ? Math.ceil(paxCount / 4) : 1);
    }
  });

  // Total Net Operational Cost
  const totalNetCost = totalHotelCost + totalTransportCost + totalAddonsCost;
  const netPerPax = paxCount > 0 ? totalNetCost / paxCount : 0;

  // 4. Calculate Markup & Selling Price
  let totalProfit = 0;
  if (markupType === 'fixed') {
    totalProfit = fixedMarkupPerPax * paxCount;
  } else {
    totalProfit = (totalNetCost * percentMarkup) / 100;
  }

  const grossTotal = totalNetCost + totalProfit;
  const grossPerPax = paxCount > 0 ? grossTotal / paxCount : 0;

  // 5. GST (5% standard tour operator rate)
  const gstAmount = includeGst ? grossTotal * 0.05 : 0;
  const finalSellingPrice = grossTotal + gstAmount;
  const finalPerPax = paxCount > 0 ? finalSellingPrice / paxCount : 0;

  const copyQuoteToClipboard = () => {
    const quoteText = `*J&K Tour Package Quotation | ${totalNights} Nights / ${totalDays} Days*
👥 *Travelers:* ${paxCount} Adults
🏨 *Category:* ${hotelTierRates[hotelTier].name} (${mealPlanModifiers[mealPlan].name})
🚗 *Transport:* Dedicated Private ${selectedVehicle.name} (${totalDays} Days)

🗓️ *Night Stay Plan:*
${nights.srinagar > 0 ? `• Srinagar Hotel: ${nights.srinagar} Night(s)\n` : ''}${nights.gulmarg > 0 ? `• Gulmarg: ${nights.gulmarg} Night(s)\n` : ''}${nights.pahalgam > 0 ? `• Pahalgam: ${nights.pahalgam} Night(s)\n` : ''}${nights.sonamarg > 0 ? `• Sonamarg: ${nights.sonamarg} Night(s)\n` : ''}${nights.houseboat > 0 ? `• Deluxe Dal Lake Houseboat: ${nights.houseboat} Night(s)\n` : ''}${nights.katra > 0 ? `• Katra (Vaishno Devi): ${nights.katra} Night(s)\n` : ''}${nights.patnitop > 0 ? `• Patnitop: ${nights.patnitop} Night(s)\n` : ''}
✅ *Key Inclusions:*
• Accommodations in verified mountain-view properties
• Daily warm breakfast & dinner (MAP)
• Dedicated vehicle with driver DA, tolls & parking
${selectedAddons.shikara_ride ? '• 01-Hour private Dal Lake sunset Shikara ride\n' : ''}${selectedAddons.pahalgam_abc ? '• Pahalgam local union taxi for Aru, Betaab & Chandanwari\n' : ''}• 24x7 local ground assistance

💰 *Final Quoted Rate:*
👉 *₹${Math.round(finalPerPax).toLocaleString('en-IN')}/-* per person
👉 *Total Amount:* *₹${Math.round(finalSellingPrice).toLocaleString('en-IN')}/-* ${includeGst ? '(Inclusive of 5% GST)' : '(GST 5% Extra)'}

_Quotation valid for 48 hours based on room availability._`;

    navigator.clipboard.writeText(quoteText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <Calculator className="w-3.5 h-3.5" /> Dynamic B2B/B2C Costing Engine
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Automated J&K Tour Costing & Margin Calculator
          </h2>
          <p className="text-xs text-slate-400">
            Configure pax count, night distribution, hotel star tiers, vehicle types, and local unions to compute real-time quotes with guaranteed profit margins.
          </p>
        </div>

        <button
          onClick={copyQuoteToClipboard}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
        >
          {copied ? <CheckCircle2 className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Quotation Copied!' : 'Copy Quote for WhatsApp'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Configuration Controls (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Travelers & Nights Distribution */}
          <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-400" /> 1. Travelers & Duration
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">
                  Paying Adults (Pax):
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={paxCount}
                  onChange={(e) => setPaxCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">
                  Rooms Required:
                </label>
                <div className="bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-amber-400 font-bold">
                  {roomsRequired} Double Room{roomsRequired > 1 ? 's' : ''}
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">
                  Total Nights:
                </label>
                <div className="bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-white font-bold">
                  {totalNights} Nights
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium block mb-1">
                  Total Days:
                </label>
                <div className="bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-white font-bold">
                  {totalDays} Days
                </div>
              </div>
            </div>

            {/* Night Split Inputs */}
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-2">
                Nights Distribution by Destination:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { key: 'srinagar', label: 'Srinagar Hotel' },
                  { key: 'gulmarg', label: 'Gulmarg' },
                  { key: 'pahalgam', label: 'Pahalgam' },
                  { key: 'sonamarg', label: 'Sonamarg' },
                  { key: 'houseboat', label: 'Dal Houseboat' },
                  { key: 'katra', label: 'Katra (Vaishno)' },
                  { key: 'patnitop', label: 'Patnitop' }
                ].map((item) => (
                  <div key={item.key} className="bg-slate-900/60 p-2 rounded-lg border border-slate-700/50">
                    <span className="text-[11px] text-slate-300 block">{item.label}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={nights[item.key]}
                        onChange={(e) =>
                          setNights({
                            ...nights,
                            [item.key]: Math.max(0, parseInt(e.target.value) || 0)
                          })
                        }
                        className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white font-bold focus:outline-none focus:border-amber-400 text-center"
                      />
                      <span className="text-[11px] text-slate-400">Nts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Hotel Tier & Meal Plan */}
          <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-amber-400" /> 2. Hotel Category & Meal Plan
            </h3>

            {/* Hotel Tier Radio Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.entries(hotelTierRates).map(([key, tier]) => {
                const isSelected = hotelTier === key;
                return (
                  <div
                    key={key}
                    onClick={() => setHotelTier(key)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                        : 'bg-slate-900/60 border-slate-700/60 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                        {tier.name}
                      </span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{tier.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Meal Plan Select */}
            <div className="pt-2">
              <label className="text-xs text-slate-300 font-medium block mb-1">
                Meal Plan (Default: MAP - Breakfast + Dinner):
              </label>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(mealPlanModifiers).map(([key, plan]) => (
                  <button
                    key={key}
                    onClick={() => setMealPlan(key)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center ${
                      mealPlan === key
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    {plan.name.split('(')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Vehicle & Local Union Addons */}
          <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Car className="w-4 h-4 text-amber-400" /> 3. Dedicated Transport & Local Unions
            </h3>

            {/* Vehicle Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {vehicleTypes.map((v) => {
                const isSelected = vehicleId === v.id;
                const isWarning = paxCount > v.maxPax;
                return (
                  <div
                    key={v.id}
                    onClick={() => setVehicleId(v.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                        : 'bg-slate-900/60 border-slate-700/60 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                        {v.name}
                      </span>
                      <span className="text-[11px] font-semibold text-amber-300">
                        ₹{v.dailyRate}/day
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{v.bestFor}</p>
                    {isWarning && (
                      <span className="text-[10px] text-rose-400 font-semibold block mt-1">
                        ⚠️ Warning: Pax count ({paxCount}) exceeds vehicle capacity ({v.maxPax})
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Kashmir Union Addons Checkboxes */}
            <div className="pt-2 border-t border-slate-700/60 space-y-2">
              <label className="text-xs text-amber-400 font-bold uppercase tracking-wider block">
                Local Union Cabs & Activities (Essential for Kashmir):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {unionAddons.map((addon) => (
                  <label
                    key={addon.id}
                    className="flex items-start gap-2.5 bg-slate-900/70 p-2.5 rounded-lg border border-slate-700/50 cursor-pointer hover:bg-slate-900"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAddons[addon.id]}
                      onChange={(e) =>
                        setSelectedAddons({
                          ...selectedAddons,
                          [addon.id]: e.target.checked
                        })
                      }
                      className="mt-0.5 rounded text-amber-500 focus:ring-amber-400 bg-slate-800 border-slate-600"
                    />
                    <div className="text-xs">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-white font-medium">{addon.name}</span>
                        <span className="text-amber-400 font-bold shrink-0">
                          +₹{addon.costPerVehicle}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">{addon.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Costing Summary & Output Card (1 Col Sticky) */}
        <div className="space-y-6">
          <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-5 shadow-2xl space-y-5 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> Live Quote Summary
              </h3>
              <span className="text-xs text-slate-400">
                {paxCount} Pax • {totalNights}N/{totalDays}D
              </span>
            </div>

            {/* Selling Price Display */}
            <div className="bg-slate-800/80 p-4 rounded-xl border border-amber-500/20 text-center space-y-1">
              <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold block">
                Final Quoted Price (Per Person)
              </span>
              <div className="text-3xl font-black text-white">
                ₹{Math.round(finalPerPax).toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-slate-400 block">
                Total File Investment: <strong className="text-slate-200">₹{Math.round(finalSellingPrice).toLocaleString('en-IN')}</strong> {includeGst ? '(Inc. 5% GST)' : '(Ex. GST)'}
              </span>
            </div>

            {/* Profit Margin Controls */}
            <div className="space-y-3 bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Percent className="w-3.5 h-3.5 text-amber-400" /> Agency Profit Markup
                </span>
                <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded border border-slate-700 text-[10px]">
                  <button
                    onClick={() => setMarkupType('fixed')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      markupType === 'fixed' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    Fixed ₹/pax
                  </button>
                  <button
                    onClick={() => setMarkupType('percent')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      markupType === 'percent' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    Percent %
                  </button>
                </div>
              </div>

              {markupType === 'fixed' ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-300">Margin Per Pax: ₹</span>
                  <input
                    type="number"
                    step="500"
                    value={fixedMarkupPerPax}
                    onChange={(e) => setFixedMarkupPerPax(parseInt(e.target.value) || 0)}
                    className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-bold text-center focus:outline-none focus:border-amber-400"
                  />
                  <span className="text-xs text-slate-400">
                    (= ₹{fixedMarkupPerPax * paxCount} total)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-300">Markup Margin:</span>
                  <input
                    type="number"
                    min="5"
                    max="50"
                    value={percentMarkup}
                    onChange={(e) => setPercentMarkup(parseInt(e.target.value) || 0)}
                    className="w-20 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-bold text-center focus:outline-none focus:border-amber-400"
                  />
                  <span className="text-xs text-slate-400">% on net</span>
                </div>
              )}

              {/* GST Toggle */}
              <label className="flex items-center gap-2 pt-1 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={includeGst}
                  onChange={(e) => setIncludeGst(e.target.checked)}
                  className="rounded text-amber-500 focus:ring-amber-400 bg-slate-800 border-slate-600"
                />
                <span>Add 5% GST (Tour Operator Standard Rate)</span>
              </label>
            </div>

            {/* Internal Cost Breakdown (B2B Audit) */}
            <div className="space-y-2 text-xs border-t border-slate-800 pt-3">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] block">
                Internal Operational Cost Breakdown (Net B2B):
              </span>
              <div className="flex justify-between text-slate-300">
                <span>Hotel Cost ({totalNights} Nts):</span>
                <span className="font-semibold text-white">₹{totalHotelCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Dedicated Cab ({totalDays} Days):</span>
                <span className="font-semibold text-white">₹{totalTransportCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Union Cabs & Activities:</span>
                <span className="font-semibold text-white">₹{totalAddonsCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400 border-t border-slate-800 pt-1">
                <span>Total Net Cost:</span>
                <span className="font-bold text-amber-300">₹{totalNetCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Your Company Net Profit:</span>
                <span>₹{Math.round(totalProfit).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Quick Action Button */}
            <button
              onClick={copyQuoteToClipboard}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer text-xs"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy WhatsApp Quotation'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
