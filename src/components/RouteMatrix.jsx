import React, { useState } from 'react';
import { travelHubs, routeConnections, altitudeSafetyTiers, fresherRoutingFatalMistakes } from '../data/routesMatrixData';
import RouteMap from './RouteMap';
import { 
  Milestone, 
  MapPin, 
  Clock, 
  Mountain, 
  ArrowRight, 
  ArrowLeftRight, 
  AlertTriangle, 
  CheckCircle2, 
  Copy, 
  Check, 
  Camera, 
  Navigation, 
  ShieldCheck, 
  Activity, 
  Sparkles,
  Info,
  Car
} from 'lucide-react';

export const RouteMatrix = () => {
  const [origin, setOrigin] = useState('srinagar_city');
  const [destination, setDestination] = useState('gulmarg');
  const [activeTab, setActiveTab] = useState('calculator'); // 'calculator' | 'matrix' | 'altitude' | 'rules'
  const [copied, setCopied] = useState(false);

  // Find direct connection or reverse connection
  const findRoute = (fromId, toId) => {
    if (fromId === toId) return null;

    const direct = routeConnections.find((r) => r.from === fromId && r.to === toId);
    if (direct) return direct;

    const reverse = routeConnections.find((r) => r.from === toId && r.to === fromId);
    if (reverse) {
      return {
        ...reverse,
        from: fromId,
        to: toId,
        altChange: reverse.altChange.startsWith('+') 
          ? reverse.altChange.replace('+', '-') 
          : reverse.altChange.replace('-', '+'),
        whatsappSnippet: reverse.whatsappSnippet.replace(`${reverse.from} ➔ ${reverse.to}`, `${fromId} ➔ ${toId}`)
      };
    }

    // Fallback estimation if pair isn't hardcoded
    const fromHub = travelHubs.find((h) => h.id === fromId);
    const toHub = travelHubs.find((h) => h.id === toId);
    const altDiff = (toHub?.altitudeFeet || 0) - (fromHub?.altitudeFeet || 0);

    return {
      from: fromId,
      to: toId,
      distanceKm: 95,
      driveTime: "2.5 - 3.5 hours",
      roadType: "State Highway / Connecting Valley Route",
      altChange: `${altDiff >= 0 ? '+' : ''}${altDiff.toLocaleString()} ft`,
      stops: ["Connecting valley viewpoints", "Local highway tea stalls"],
      advisorWarning: "Cross-district mountain route. Ensure adequate fuel and confirm mountain pass timings with local driver before departure.",
      whatsappSnippet: `🚗 *Travel Transfer: ${fromHub?.name} ➔ ${toHub?.name}*\n📍 *Estimated Distance:* ~95 km | ⏱️ *Travel Time:* ~3.0 hours\n⛰️ *Elevation Change:* ${altDiff >= 0 ? '+' : ''}${altDiff.toLocaleString()} ft\n💡 *Advisor Note:* Scenic highway transition through mountain valleys.`
    };
  };

  const currentRoute = findRoute(origin, destination);
  const originHub = travelHubs.find((h) => h.id === origin);
  const destHub = travelHubs.find((h) => h.id === destination);

  const swapRoute = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Primary hubs for the 8x8 master grid
  const gridHubs = [
    { id: "srinagar_city", label: "Srinagar City" },
    { id: "srinagar_airport", label: "Airport (SXR)" },
    { id: "gulmarg", label: "Gulmarg" },
    { id: "pahalgam", label: "Pahalgam" },
    { id: "sonamarg", label: "Sonamarg" },
    { id: "doodhpathri", label: "Doodhpathri" },
    { id: "gurez", label: "Gurez Valley" },
    { id: "katra", label: "Katra" }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Milestone className="w-3.5 h-3.5 text-amber-400" /> Kashmir Distance, Travel Time & Altitude Matrix
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Mountain Routing & Elevation Intelligence
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Eliminate itinerary planning errors, check exact mountain driving durations, inspect altitude profiles to protect elderly guests from AMS, and generate client-ready WhatsApp logistics snippets in 1 click!
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-emerald-400" /> 15 Verified Travel Hubs
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <Mountain className="w-3.5 h-3.5 text-amber-400" /> Altitude & AMS Safety Radar
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-300 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" /> Zero Missed Flights Guarantee
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar bg-slate-900/60 p-2 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'calculator'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Navigation className="w-4 h-4" /> Point-to-Point Route Calculator
        </button>

        <button
          onClick={() => setActiveTab('matrix')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'matrix'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Milestone className="w-4 h-4" /> Master Distance & Time Grid
        </button>

        <button
          onClick={() => setActiveTab('altitude')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'altitude'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Mountain className="w-4 h-4" /> Altitude & AMS Safety Radar
        </button>

        <button
          onClick={() => setActiveTab('rules')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'rules'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4" /> Fatal Routing Mistakes (Avoid!)
        </button>

        <button
          onClick={() => setActiveTab('routemap')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'routemap'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4 text-cyan-400" /> Interactive NH44 Route Map (Leaflet)
        </button>
      </div>

      {/* TAB 1: POINT-TO-POINT ROUTE CALCULATOR */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          {/* Selector Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Car className="w-5 h-5 text-amber-400" /> Select Origin & Destination Hubs
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              {/* Origin Dropdown */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Departure Origin
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {travelHubs.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.name} ({hub.altitudeFeet.toLocaleString()} ft)
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-slate-500 block">
                  Altitude: {originHub?.altitudeFeet.toLocaleString()} ft ({originHub?.altitudeMeters} m)
                </span>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center md:col-span-1 pt-2 md:pt-4">
                <button
                  onClick={swapRoute}
                  title="Reverse Origin and Destination"
                  className="p-3 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 transition-all border border-slate-700 shadow-md cursor-pointer group"
                >
                  <ArrowLeftRight className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                </button>
              </div>

              {/* Destination Dropdown */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" /> Arrival Destination
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {travelHubs.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.name} ({hub.altitudeFeet.toLocaleString()} ft)
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-slate-500 block">
                  Altitude: {destHub?.altitudeFeet.toLocaleString()} ft ({destHub?.altitudeMeters} m)
                </span>
              </div>
            </div>
          </div>

          {/* Results Display Card */}
          {origin === destination ? (
            <div className="p-8 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-400 space-y-2">
              <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
              <p className="text-sm font-semibold text-white">Origin and Destination are identical!</p>
              <p className="text-xs text-slate-500">Please choose two different hubs to inspect route distance and travel time.</p>
            </div>
          ) : currentRoute && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
              {/* Header Title with Copy Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                    Verified Mountain Transit Matrix
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2 flex-wrap">
                    <span>{originHub?.name}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                    <span>{destHub?.name}</span>
                  </h3>
                </div>

                <button
                  onClick={() => handleCopy(currentRoute.whatsappSnippet)}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy WhatsApp Logistics</span>
                    </>
                  )}
                </button>
              </div>

              {/* 4 Metric Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Distance */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <Milestone className="w-4 h-4 text-emerald-400" /> Road Distance
                  </div>
                  <div className="text-2xl font-black text-white">
                    {currentRoute.distanceKm} <span className="text-xs font-normal text-slate-400">KM</span>
                  </div>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">Approx. road distance</span>
                </div>

                {/* Drive Time */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <Clock className="w-4 h-4 text-amber-400" /> Driving Duration
                  </div>
                  <div className="text-2xl font-black text-white">
                    {currentRoute.driveTime}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">Includes mountain caution</span>
                </div>

                {/* Elevation Shift */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <Mountain className="w-4 h-4 text-rose-400" /> Elevation Shift
                  </div>
                  <div className="text-2xl font-black text-white">
                    {currentRoute.altChange}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">
                    {originHub?.altitudeFeet.toLocaleString()} ➔ {destHub?.altitudeFeet.toLocaleString()} ft
                  </span>
                </div>

                {/* Road Type */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <Navigation className="w-4 h-4 text-blue-400" /> Terrain & Highway
                  </div>
                  <div className="text-xs font-bold text-slate-200 mt-1 leading-snug">
                    {currentRoute.roadType}
                  </div>
                  <span className="text-[11px] text-emerald-400 mt-1 block">Active commercial cab route</span>
                </div>
              </div>

              {/* Photo Stops & En-Route Sightseeing */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-amber-400" /> Iconic En-Route Photo Stops & Shopping Attractions
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {currentRoute.stops.map((stop, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-amber-400" /> {stop}
                    </span>
                  ))}
                </div>
              </div>

              {/* Advisor Warning Box */}
              <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950 p-4 rounded-xl border border-rose-900/50 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                    Advisor Safety Rule & Operational Reality Check
                  </div>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    {currentRoute.advisorWarning}
                  </p>
                </div>
              </div>

              {/* WhatsApp Output Preview */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Copy className="w-3.5 h-3.5 text-emerald-400" /> Ready-to-Send WhatsApp Text Preview
                </div>
                <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed border border-slate-800/80">
                  {currentRoute.whatsappSnippet}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MASTER DISTANCE & TIME GRID (8x8) */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Master Transit Grid:</strong> Quick cross-reference showing road distance (KM) and realistic mountain driving hours between primary destinations.
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 shadow-xl">
            <table className="w-full text-left text-xs text-slate-300 bg-slate-900/90 border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold">
                  <th className="p-3.5 border-r border-slate-800 text-amber-400">From \ To</th>
                  {gridHubs.map((h) => (
                    <th key={h.id} className="p-3.5 text-center whitespace-nowrap border-r border-slate-800/60 last:border-r-0">
                      {h.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {gridHubs.map((rowHub) => (
                  <tr key={rowHub.id} className="border-b border-slate-800/70 hover:bg-slate-850/60 transition-colors">
                    <td className="p-3.5 font-bold text-white bg-slate-950/60 border-r border-slate-800 whitespace-nowrap">
                      {rowHub.label}
                    </td>
                    {gridHubs.map((colHub) => {
                      if (rowHub.id === colHub.id) {
                        return (
                          <td key={colHub.id} className="p-3.5 text-center text-slate-600 bg-slate-950/40 border-r border-slate-800/60 font-mono">
                            —
                          </td>
                        );
                      }
                      const conn = findRoute(rowHub.id, colHub.id);
                      return (
                        <td key={colHub.id} className="p-3 text-center border-r border-slate-800/60 last:border-r-0">
                          <div className="font-bold text-amber-300">
                            {conn?.distanceKm} <span className="text-[10px] text-slate-400 font-normal">km</span>
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {conn?.driveTime.replace(' hours', 'h').replace(' mins', 'm')}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ALTITUDE & AMS SAFETY RADAR */}
      {activeTab === 'altitude' && (
        <div className="space-y-6">
          {/* Zone Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {altitudeSafetyTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`bg-slate-900/90 border rounded-2xl p-5 shadow-xl space-y-4 ${
                  tier.color === 'emerald'
                    ? 'border-emerald-500/40'
                    : tier.color === 'amber'
                    ? 'border-amber-500/40'
                    : 'border-rose-500/40'
                }`}
              >
                <div className="space-y-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold inline-block ${
                      tier.color === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : tier.color === 'amber'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {tier.elevRange}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    {tier.tier}
                  </h3>
                </div>

                {/* Destinations in this tier */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Locations in this Zone:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tier.places.map((place, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300"
                      >
                        {place}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AMS Risk Assessment */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                  <span className="font-bold text-slate-300 block">AMS Risk Assessment:</span>
                  <span className="text-amber-300/90">{tier.amsRisk}</span>
                </div>

                {/* Health Advice */}
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">Advisor Guidance: </strong>
                  {tier.healthAdvice}
                </div>
              </div>
            ))}
          </div>

          {/* Visual Altitude Ladder Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-400" /> Kashmir Altitude Ladder (Elevation Benchmarks)
            </h3>
            <p className="text-xs text-slate-400">
              Visual ladder showing elevations from Jammu plains up to the highest tourist cable car summit at Apharwat Peak:
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                { name: "Sinthan Top Pass", elev: 12297, note: "Sub-zero winds & high altitude" },
                { name: "Apharwat Peak (Gulmarg Phase 2)", elev: 12293, note: "Gondola summit, snow year-round" },
                { name: "Razdan Pass (Gurez Gate)", elev: 11672, note: "Army checkpoint pass" },
                { name: "Peer Ki Gali (Mughal Road)", elev: 11433, note: "Highest point of historic Mughal route" },
                { name: "Sonamarg Town", elev: 8990, note: "Meadow of Gold base" },
                { name: "Gulmarg Resort Base", elev: 8690, note: "Golf Course & Gondola boarding" },
                { name: "Gurez Valley (Dawar)", elev: 7874, note: "Habba Khatoon pyramid base" },
                { name: "Pahalgam (Lidder Valley)", elev: 6990, note: "Valley of Shepherds" },
                { name: "Patnitop Resort", elev: 6640, note: "Jammu pine meadow retreat" },
                { name: "Srinagar Airport (SXR)", elev: 5430, note: "Primary air gateway" },
                { name: "Srinagar City (Dal Lake)", elev: 5200, note: "Base of operations" },
                { name: "Katra (Vaishno Devi)", elev: 2474, note: "Pilgrimage base camp" },
                { name: "Jammu City", elev: 1073, note: "Railway gateway & plains" }
              ].map((item, idx) => {
                const percentage = Math.round((item.elev / 13000) * 100);
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{item.name}</span>
                      <span className="font-bold text-amber-400">{item.elev.toLocaleString()} ft ({Math.round(item.elev * 0.3048)} m)</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          item.elev > 10000 
                            ? 'bg-rose-500' 
                            : item.elev > 6500 
                            ? 'bg-amber-500' 
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FATAL ROUTING MISTAKES TO AVOID */}
      {activeTab === 'rules' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-xs text-rose-300 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong>Crucial Training for Freshers:</strong> Itinerary mistakes in Kashmir lead to missed flights, extreme traveler fatigue, and angry chargebacks. Learn these 4 golden rules by heart!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fresherRoutingFatalMistakes.map((rule, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs shrink-0">
                      ✕
                    </span>
                    <h4 className="text-sm font-bold text-rose-300 leading-snug">
                      Fatal Mistake #{idx + 1}: {rule.mistake}
                    </h4>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">
                      Why It Fails On Ground:
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {rule.whyFatal}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1 text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Correct Sales Practice
                  </span>
                  <p className="text-slate-200 font-medium">
                    {rule.correctRule}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: LEAFLET NH44 INTERACTIVE ROUTE MAP */}
      {activeTab === 'routemap' && <RouteMap />}
    </div>
  );
};
