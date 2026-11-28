import React, { useState } from 'react';
import { 
  usbrlProjectHighlights, 
  vandeBharatServices, 
  localKashmirTrainSystem, 
  train74620Schedule,
  train26404Schedule,
  kashmirRailwayStations, 
  railVsRoadComparison, 
  stationTransferLogistics, 
  railSalesWhatsAppTemplates,
  openRailwayMapData 
} from '../data/trainData';
import { 
  Train, 
  Sparkles, 
  MapPin, 
  Clock, 
  Mountain, 
  ShieldCheck, 
  Flame, 
  Snowflake, 
  Car, 
  ArrowRight, 
  Copy, 
  Check, 
  Search, 
  Info, 
  Ticket, 
  Compass, 
  AlertTriangle,
  Award,
  Navigation,
  ExternalLink,
  Layers,
  Globe,
  Maximize2
} from 'lucide-react';

export const TrainGuide = () => {
  const [activeSubTab, setActiveSubTab] = useState('openrailwaymap'); // 'openrailwaymap' | 'overview' | 'vandebharat' | 'stations' | 'localtrains' | 'comparison' | 'transfers' | 'scripts'
  const [stationSectionFilter, setStationSectionFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStation, setSelectedStation] = useState(kashmirRailwayStations.find(s => s.code === 'SINA'));
  const [clientName, setClientName] = useState('Rajesh Sharma');
  const [copiedId, setCopiedId] = useState(null);

  // OpenRailwayMap Interactive State
  const [activeMapPreset, setActiveMapPreset] = useState(openRailwayMapData.viewPresets[0]);
  const [activeMapStyle, setActiveMapStyle] = useState('standard');
  const [mapTouchEnabled, setMapTouchEnabled] = useState(false);

  const subTabs = [
    { id: 'openrailwaymap', label: 'OpenRailwayMap Live', icon: Globe, badge: 'Live Track GIS' },
    { id: 'overview', label: 'USBRL & Chenab Bridge', icon: Mountain, badge: 'World Record' },
    { id: 'vandebharat', label: 'Vande Bharat Express', icon: Flame, badge: 'High-Speed' },
    { id: 'stations', label: 'Stations & Rail Roadmap', icon: MapPin, badge: '18+ Stations' },
    { id: 'localtrains', label: 'Local Valley Trains', icon: Train, badge: 'DMU / MEMU' },
    { id: 'comparison', label: 'Rail vs Road Matrix', icon: Compass, badge: 'Time & Cost' },
    { id: 'transfers', label: 'Station Cab Transfers', icon: Car, badge: 'Prepaid & Fares' },
    { id: 'scripts', label: 'Rail Sales Scripts', icon: Ticket, badge: 'WhatsApp Ready' }
  ];

  const handleCopy = (text, id) => {
    const formattedText = text.replace(/\[Client Name\]/g, clientName || 'Guest');
    navigator.clipboard.writeText(formattedText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredStations = kashmirRailwayStations.filter(station => {
    const matchesSection = stationSectionFilter === 'All' || 
      (stationSectionFilter === 'Central Hub' && station.isCentralHub) ||
      (stationSectionFilter === 'North Kashmir' && station.section.includes('North')) ||
      (stationSectionFilter === 'South Kashmir' && station.section.includes('South')) ||
      (stationSectionFilter === 'USBRL & Jammu' && (station.section.includes('USBRL') || station.section.includes('Jammu')));
    
    const query = searchQuery.toLowerCase();
    const matchesQuery = station.name.toLowerCase().includes(query) ||
      station.code.toLowerCase().includes(query) ||
      station.district.toLowerCase().includes(query) ||
      station.connections.toLowerCase().includes(query);

    return matchesSection && matchesQuery;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" /> High-Value Fresher Masterclass
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Train className="w-3.5 h-3.5" /> USBRL + Vande Bharat + Local MEMU
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <Snowflake className="w-3.5 h-3.5" /> All-Weather Winter Snow Immunity
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Kashmir Train, Vande Bharat & Railway Roadmap Guide
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            The definitive training manual on Jammu & Kashmir's transformed railway network. Learn how the 
            <strong> USBRL Rail Link</strong>, the iconic <strong>Chenab Rail Arch Bridge (359m)</strong>, and 
            <strong> Vande Bharat Express</strong> slice 6 hours off the NH-44 highway and give guests a snow-proof, 
            zero-nausea route into Srinagar.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">World's Highest Bridge</span>
              <span className="text-lg font-bold text-amber-400">Chenab (359 m)</span>
              <span className="text-[11px] text-slate-500 block">35m taller than Eiffel Tower</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Katra ➔ Srinagar Run</span>
              <span className="text-lg font-bold text-emerald-400">~3.0 - 3.5 Hours</span>
              <span className="text-[11px] text-slate-500 block">vs 8-11 hrs on NH-44 highway</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Delhi ➔ Katra Vande Bharat</span>
              <span className="text-lg font-bold text-cyan-400">8h 00m (Fastest)</span>
              <span className="text-[11px] text-slate-500 block">Train 22439 / 22440 & 22477</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Valley Stations Covered</span>
              <span className="text-lg font-bold text-purple-400">18 Stations</span>
              <span className="text-[11px] text-slate-500 block">Baramulla ↔ Srinagar ↔ Banihal</span>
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
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-indigo-400'}`} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                isActive ? 'bg-indigo-900 text-indigo-200' : 'bg-slate-800 text-slate-400'
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB: OPENRAILWAYMAP LIVE VIEWER */}
      {activeSubTab === 'openrailwaymap' && (
        <div className="space-y-6">
          {/* Controls & Hotspots Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Globe className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    Live OpenRailwayMap Kashmir Corridor Inspector
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Broad Gauge 1,676 mm • 25 kV AC
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Inspect real-time global railway infrastructure, track alignments, sidings, tunnels, and stations across the Kashmir & USBRL mountain link.
                </p>
              </div>

              {/* External Fullscreen Link */}
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.openrailwaymap.org/?style=${activeMapStyle}&lat=${activeMapPreset.lat}&lon=${activeMapPreset.lon}&zoom=${activeMapPreset.zoom}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Open in Fullscreen (OpenRailwayMap.org)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Hotspot Viewport Presets */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-amber-400" /> Jump to Landmark Hotspot:
                </span>
                <span className="text-[11px] text-slate-500">
                  Active Coordinates: <strong className="text-emerald-400">{activeMapPreset.lat.toFixed(4)}° N, {activeMapPreset.lon.toFixed(4)}° E</strong> (Zoom {activeMapPreset.zoom})
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {openRailwayMapData.viewPresets.map((preset) => {
                  const isCurrent = activeMapPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setActiveMapPreset(preset)}
                      className={`p-2.5 rounded-xl text-left transition-all border cursor-pointer ${
                        isCurrent
                          ? 'bg-indigo-950 border-indigo-500 text-white shadow-md shadow-indigo-500/20'
                          : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <span className="text-xs font-bold block line-clamp-1">{preset.name}</span>
                      <span className="text-[10px] text-slate-400 block line-clamp-1 mt-0.5">{preset.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Map Style / Layer Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Map Layer:</span>
                <div className="flex items-center gap-1.5">
                  {openRailwayMapData.mapStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setActiveMapStyle(style.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeMapStyle === style.id
                          ? 'bg-amber-500 text-slate-950 font-bold'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                      title={style.desc}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                📌 {activeMapPreset.description}
              </div>
            </div>
          </div>

          {/* Live OpenRailwayMap Iframe Container with Mobile Scroll Guard */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 sm:p-3 shadow-2xl relative overflow-hidden">
            <div className="w-full h-[380px] sm:h-[650px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 relative">
              <iframe
                key={`${activeMapPreset.id}-${activeMapStyle}`}
                src={`https://www.openrailwaymap.org/?style=${activeMapStyle}&lat=${activeMapPreset.lat}&lon=${activeMapPreset.lon}&zoom=${activeMapPreset.zoom}`}
                title="OpenRailwayMap Kashmir Live GIS Viewer"
                className={`w-full h-full border-0 ${mapTouchEnabled ? 'pointer-events-auto' : 'pointer-events-none sm:pointer-events-auto'}`}
                loading="lazy"
                allow="fullscreen"
              />

              {/* Mobile Touch Unlock Overlay to Prevent Trapping Page Scroll */}
              {!mapTouchEnabled && (
                <div
                  onClick={() => setMapTouchEnabled(true)}
                  className="sm:hidden absolute inset-0 z-10 bg-slate-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center cursor-pointer touch-manipulation"
                >
                  <span className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/30 flex items-center gap-1.5">
                    👆 Tap to Pan & Zoom Map
                  </span>
                  <span className="text-[10px] text-slate-300 mt-2 bg-slate-900/90 px-2.5 py-1 rounded border border-slate-800">
                    Swipe freely outside or tap to interact
                  </span>
                </div>
              )}

              {mapTouchEnabled && (
                <button
                  onClick={() => setMapTouchEnabled(false)}
                  className="sm:hidden absolute top-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-slate-900/95 text-amber-300 border border-amber-500/50 text-xs font-semibold shadow-xl touch-manipulation"
                >
                  🔒 Lock Map (Scroll Page)
                </button>
              )}
            </div>

            {/* Quick helper tip banner below iframe */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Interactive features: Drag to pan along the Pir Panjal mountains, scroll mouse wheel to zoom into station platforms, and click any track switch for signals.
                </span>
              </div>
              <a
                href="https://www.openrailwaymap.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline shrink-0 font-medium"
              >
                Data © OpenRailwayMap / OpenStreetMap contributors
              </a>
            </div>
          </div>

          {/* Interactive Schematic Route Strip (Baramulla to Jammu) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Train className="w-5 h-5 text-indigo-400" />
                  Interactive Schematic Rail Strip (North to South)
                </h4>
                <p className="text-xs text-slate-400">
                  Click any station or engineering landmark below to instantly fly the OpenRailwayMap to that location!
                </p>
              </div>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline-block">Total Route: 272 km</span>
            </div>

            {/* Horizontal Station Ribbon */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-2 no-scrollbar">
              {[
                { name: 'Baramulla', code: 'BRML', lat: 34.2000, lon: 74.3500, zoom: 12, type: 'station', role: 'North Terminus' },
                { name: 'Sopore', code: 'SOPR', lat: 34.2800, lon: 74.4600, zoom: 12, type: 'station', role: 'Apple Mandi' },
                { name: 'Mazhom', code: 'MZMA', lat: 34.1080, lon: 74.6320, zoom: 13, type: 'gateway', role: '⛷️ Gulmarg 25km' },
                { name: 'Budgam', code: 'BDGM', lat: 34.0200, lon: 74.7200, zoom: 12, type: 'station', role: 'Doodhpathri' },
                { name: 'Srinagar', code: 'SINA', lat: 34.0260, lon: 74.8340, zoom: 13, type: 'hub', role: '🏛️ Dal Lake 12km' },
                { name: 'Pampore', code: 'PMPE', lat: 34.0100, lon: 74.9200, zoom: 12, type: 'station', role: 'Saffron Fields' },
                { name: 'Awantipora', code: 'ATPA', lat: 33.9100, lon: 75.0100, zoom: 12, type: 'station', role: 'Temple Ruins' },
                { name: 'Anantnag', code: 'ANT', lat: 33.7200, lon: 75.1400, zoom: 13, type: 'gateway', role: '🌲 Pahalgam 42km' },
                { name: 'Qazigund', code: 'QG', lat: 33.5900, lon: 75.1700, zoom: 13, type: 'portal', role: 'Gateway of Kashmir' },
                { name: '🚇 Pir Panjal Tunnel', code: 'T-80 (11.2 km)', lat: 33.5250, lon: 75.1950, zoom: 12, type: 'marvel', role: 'Mountain Tunnel' },
                { name: 'Banihal', code: 'BAHL', lat: 33.4900, lon: 75.2000, zoom: 13, type: 'hub', role: 'Pir Panjal South' },
                { name: '🚇 T-49 Tunnel', code: '12.75 km', lat: 33.3600, lon: 75.1600, zoom: 12, type: 'marvel', role: 'Longest Tunnel' },
                { name: 'Sangaldan', code: 'SGDN', lat: 33.2800, lon: 75.0800, zoom: 13, type: 'station', role: 'Mountain Sector' },
                { name: '🌉 Chenab Arch Bridge', code: '359m High', lat: 33.1530, lon: 74.8810, zoom: 13, type: 'marvel', role: 'World Record' },
                { name: 'Reasi', code: 'REASI', lat: 33.0800, lon: 74.8300, zoom: 13, type: 'station', role: 'Chenab Foothills' },
                { name: '🌁 Anji Khad Bridge', code: 'Cable-Stayed', lat: 33.0420, lon: 74.9210, zoom: 13, type: 'marvel', role: '1st in India' },
                { name: 'SMVD Katra', code: 'SVDK', lat: 32.9850, lon: 74.9380, zoom: 13, type: 'hub', role: '🛕 Vaishno Devi Base' },
                { name: 'Udhampur', code: 'UHP', lat: 32.9100, lon: 75.0300, zoom: 12, type: 'station', role: 'Northern Command' },
                { name: 'Jammu Tawi', code: 'JAT', lat: 32.7000, lon: 74.8700, zoom: 12, type: 'hub', role: 'Plains Terminal' }
              ].map((node, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveMapPreset({
                      id: `node_${i}`,
                      name: node.name,
                      subtitle: node.role,
                      lat: node.lat,
                      lon: node.lon,
                      zoom: node.zoom,
                      description: `Station / Landmark ${node.name} (${node.code}) on the USBRL Corridor.`
                    });
                  }}
                  className={`shrink-0 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    node.type === 'marvel'
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:bg-amber-500/20'
                      : node.type === 'hub'
                      ? 'bg-indigo-950/80 border-indigo-500/50 text-white hover:bg-indigo-900'
                      : node.type === 'gateway'
                      ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold whitespace-nowrap">{node.name}</span>
                    <span className="text-[10px] px-1 py-0.2 rounded font-mono font-semibold bg-slate-800 text-slate-300">
                      {node.code}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1 whitespace-nowrap">
                    {node.role}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: OVERVIEW & USBRL MARVELS */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* Engineering Marvels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {usbrlProjectHighlights.engineeringMarvels.map((marvel, idx) => (
              <div 
                key={idx} 
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/50 transition-all shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
                      {marvel.record}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {marvel.name}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  {marvel.height && (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium">Altitude / Height:</span>
                      <span className="font-semibold text-emerald-400">{marvel.height}</span>
                    </div>
                  )}
                  {marvel.heightComparison && (
                    <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-900/50 text-indigo-300 text-xs font-semibold">
                      💡 {marvel.heightComparison}
                    </div>
                  )}
                  {marvel.length && (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium">Span / Length:</span>
                      <span className="font-semibold text-white">{marvel.length}</span>
                    </div>
                  )}
                  {marvel.location && (
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>{marvel.location}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    {marvel.engineeringSpecs || marvel.significance}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Strategic Overview Card for Freshers */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Why Every Travel Fresher Must Master the Train Route</h3>
                <p className="text-xs text-slate-400">How to use this infrastructure breakthrough to close more holiday sales</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                <div className="text-indigo-400 font-bold mb-1 flex items-center gap-2">
                  <Snowflake className="w-4 h-4 text-cyan-400" />
                  Winter Travel Guarantee
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  In January and February, Srinagar flights often cancel due to heavy snow and runway visibility issues. 
                  Advisors can reroute guests via Vande Bharat to Katra and take the train across the Pir Panjal tunnel without missing a single day of their holiday.
                </p>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                <div className="text-indigo-400 font-bold mb-1 flex items-center gap-2">
                  <Car className="w-4 h-4 text-emerald-400" />
                  Skip 8 Hours of Highway Dust
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The old Jammu-Srinagar road journey took 8-11 hours with hair-raising truck jams and landslide delays at Ramban. 
                  The train cuts this down to ~3.5 smooth, air-conditioned hours with stunning mountain vistas.
                </p>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                <div className="text-indigo-400 font-bold mb-1 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  High-Margin Combo Packages
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Advisors can pitch lucrative "Mata Vaishno Devi + Kashmir Paradise" 7N/8D itineraries without forcing guests to book expensive connecting regional flights.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VANDE BHARAT EXPRESS SPECIALS */}
      {activeSubTab === 'vandebharat' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {vandeBharatServices.map((train) => (
              <div 
                key={train.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-all shadow-lg relative overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none"></div>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {train.trainNumbers}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {train.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                    {train.name}
                  </h3>

                  <div className="space-y-2 py-3 border-y border-slate-800/80 my-3 text-xs">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Route:</span>
                      <span className="font-semibold text-white">{train.origin} ➔ {train.destination}</span>
                    </div>
                    {train.departureTime && (
                      <div className="flex justify-between items-center text-slate-300">
                        <span className="text-slate-400">Departure / Arrival:</span>
                        <span className="font-semibold text-amber-400">{train.departureTime} / {train.arrivalTime}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Frequency:</span>
                      <span className="font-semibold text-slate-200">{train.frequency}</span>
                    </div>
                  </div>

                  {/* Climate Proof Features if special kashmir train */}
                  {train.climateProofFeatures && (
                    <div className="mb-4">
                      <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider block mb-2">
                        ❄️ Sub-Zero Kashmir Winter Engineering
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {train.climateProofFeatures.map((feat, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-cyan-400 shrink-0">•</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Classes & Fares */}
                  <div className="mb-4">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Classes & Indicative Fares
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {train.classes.map((cls, i) => (
                        <div key={i} className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
                          <span className="text-xs font-bold text-white block">{cls.code} - {cls.name}</span>
                          <span className="text-xs text-emerald-400 font-semibold">{cls.fareApprox}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  {train.amenities && (
                    <div className="mb-4">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Passenger Amenities
                      </span>
                      <ul className="text-xs text-slate-400 space-y-1">
                        {train.amenities.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Sales Advisor Secret */}
                <div className="mt-4 pt-3 border-t border-slate-800 bg-amber-500/5 -mx-6 -mb-6 p-4 rounded-b-2xl border-t border-amber-500/20">
                  <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1 mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> Advisor Pitching Tip:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {train.advisorSalesTip}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Special Train 26404 Srinagar - Jammu Tawi Vande Bharat (Stops at Katra) */}
          <div className="border border-indigo-500/30 rounded-2xl p-6 bg-slate-950/90 shadow-xl space-y-4 mt-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Train {train26404Schedule.trainNumber} / {train26404Schedule.reverseNumber}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {train26404Schedule.frequency}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Stops at SMVD Katra (11:05 AM)
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  {train26404Schedule.name}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {train26404Schedule.totalDuration} • {train26404Schedule.totalDistanceKm} km • {train26404Schedule.totalHalts} halts (Banihal, Katra, Udhampur) • Zone: {train26404Schedule.zone}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Departs Srinagar (PF 3)</span>
                  <span className="text-sm font-bold text-amber-400">{train26404Schedule.departureTime}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Arrives Katra (PF 1)</span>
                  <span className="text-sm font-bold text-emerald-400">{train26404Schedule.katraHaltTime}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Arrives Jammu (PF 7)</span>
                  <span className="text-sm font-bold text-cyan-400">{train26404Schedule.arrivalTime}</span>
                </div>
              </div>
            </div>

            {/* Strategic Banner for Freshers */}
            <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-xs text-amber-300 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                The Katra Connection: Srinagar to Mata Vaishno Devi (Katra) in just 3 hours 05 minutes!
              </span>
              <span className="text-slate-300 text-[11px]">
                Engineering: Crosses Pir Panjal Tunnel (11.2 km) & Chenab Arch Bridge (359m)
              </span>
            </div>

            {/* Official Station Schedule Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/60">
                    <th className="py-2.5 px-3 font-semibold">#</th>
                    <th className="py-2.5 px-3 font-semibold">Code</th>
                    <th className="py-2.5 px-3 font-semibold">Station Name</th>
                    <th className="py-2.5 px-3 font-semibold">Arr</th>
                    <th className="py-2.5 px-3 font-semibold">Dep</th>
                    <th className="py-2.5 px-3 font-semibold">Halt</th>
                    <th className="py-2.5 px-3 font-semibold text-center">PF</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Km</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Speed</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Elv (m)</th>
                    <th className="py-2.5 px-3 font-semibold">Advisor Notes & Yatra Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {train26404Schedule.stations.map((stn) => {
                    const isKatra = stn.code === 'SVDK';
                    return (
                      <tr 
                        key={stn.seq} 
                        className={`hover:bg-slate-900/60 transition-colors ${
                          isKatra ? 'bg-amber-500/10 font-medium' : ''
                        }`}
                      >
                        <td className="py-3 px-3 text-slate-500 font-mono">{stn.seq}</td>
                        <td className="py-3 px-3 font-mono font-bold text-amber-400">{stn.code}</td>
                        <td className="py-3 px-3 font-bold text-white flex items-center gap-1.5">
                          <span>{stn.name}</span>
                          {isKatra && (
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-500 text-slate-950">
                              YATRA STOP
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-slate-300 font-mono">{stn.arr}</td>
                        <td className="py-3 px-3 text-emerald-400 font-mono font-bold">{stn.dep}</td>
                        <td className="py-3 px-3 text-slate-400">{stn.halt}</td>
                        <td className="py-3 px-3 text-center text-slate-400">{stn.pf}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-200">{stn.km}</td>
                        <td className="py-3 px-3 text-right font-mono text-cyan-400">{stn.spd ? `${stn.spd} km/h` : '--'}</td>
                        <td className="py-3 px-3 text-right font-mono text-indigo-300 font-semibold">{stn.elv} m</td>
                        <td className="py-3 px-3 text-xs">
                          <span className="text-white font-medium">{stn.role}</span>
                          <span className="text-slate-400 block text-[11px] mt-0.5">{stn.note}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Strategic Advice Card */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-300 leading-relaxed">
                💡 <strong>Selling Advice:</strong> {train26404Schedule.advisorSalesTip}
              </span>
              <button
                onClick={() => setActiveSubTab('openrailwaymap')}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>View Tracks on OpenRailwayMap ➔</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STATIONS & VALLEY RAIL ROADMAP */}
      {activeSubTab === 'stations' && (
        <div className="space-y-6">
          {/* Filter & Search Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {['All', 'Central Hub', 'North Kashmir', 'South Kashmir', 'USBRL & Jammu'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setStationSectionFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    stationSectionFilter === filter
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search station, code, district..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Interactive Roadmap Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Station List (Natural flow on mobile, scrollable on lg) */}
            <div className="lg:col-span-2 space-y-3 lg:max-h-[700px] lg:overflow-y-auto pr-0 lg:pr-2 no-scrollbar">
              {filteredStations.map((station) => {
                const isSelected = selectedStation?.code === station.code;
                return (
                  <div
                    key={station.code}
                    onClick={() => setSelectedStation(station)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-indigo-950/60 border-indigo-500 shadow-md shadow-indigo-500/10'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-xl shrink-0 ${
                        station.isCrucialForTourists
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        <Train className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-base leading-tight">
                            {station.name}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-indigo-300 border border-slate-700">
                            {station.code}
                          </span>
                          {station.isCrucialForTourists && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                              Tourist Gateway
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                          <span>{station.section} • {station.district}</span>
                          <span>•</span>
                          <span className="text-slate-300">{station.altitude}</span>
                        </p>
                        <p className="text-xs text-emerald-400/90 mt-1 font-medium line-clamp-1">
                          📍 {station.connections}
                        </p>
                      </div>
                    </div>

                    <ArrowRight className={`w-5 h-5 shrink-0 ${isSelected ? 'text-indigo-400' : 'text-slate-600'}`} />
                  </div>
                );
              })}

              {filteredStations.length === 0 && (
                <div className="p-8 text-center text-slate-400 bg-slate-900 rounded-xl border border-slate-800">
                  No railway stations match your search. Try adjusting your query or filter.
                </div>
              )}
            </div>

            {/* Selected Station Deep-Dive Inspector (1 Col on lg) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sticky top-24 self-start space-y-4 shadow-xl">
              {selectedStation ? (
                <>
                  <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">
                        Station Inspector ({selectedStation.code})
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">
                        {selectedStation.name}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {selectedStation.section} • {selectedStation.district} District
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
                      {selectedStation.altitude}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300">
                    <div>
                      <span className="text-slate-400 block font-medium">Tourist Connectivity:</span>
                      <p className="text-white font-semibold mt-0.5">{selectedStation.connections}</p>
                    </div>

                    {selectedStation.roadDistanceToDalLake && (
                      <div className="flex justify-between py-1.5 border-t border-slate-800">
                        <span className="text-slate-400">Distance to Dal Lake:</span>
                        <span className="font-bold text-amber-400">{selectedStation.roadDistanceToDalLake}</span>
                      </div>
                    )}

                    {selectedStation.roadDistanceToPahalgam && (
                      <div className="flex justify-between py-1.5 border-t border-slate-800">
                        <span className="text-slate-400">Distance to Pahalgam:</span>
                        <span className="font-bold text-amber-400">{selectedStation.roadDistanceToPahalgam}</span>
                      </div>
                    )}

                    {selectedStation.roadDistanceToSrinagar && (
                      <div className="flex justify-between py-1.5 border-t border-slate-800">
                        <span className="text-slate-400">Road to Srinagar City:</span>
                        <span className="font-bold text-slate-200">{selectedStation.roadDistanceToSrinagar}</span>
                      </div>
                    )}

                    <div className="flex justify-between py-1.5 border-t border-slate-800">
                      <span className="text-slate-400">Pre-Booked Cab Pickup:</span>
                      <span className={`font-bold ${selectedStation.cabPickupAvailable ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {selectedStation.cabPickupAvailable ? '✅ Available' : '⚠️ Limited / Halt'}
                      </span>
                    </div>

                    {selectedStation.stationAmenities && (
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-slate-400 block font-medium mb-1.5">Station Facilities:</span>
                        <ul className="space-y-1">
                          {selectedStation.stationAmenities.map((amenity, i) => (
                            <li key={i} className="flex items-center gap-1.5 text-slate-300">
                              <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span>{amenity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedStation.touristTransferNotes && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs">
                        <div className="font-bold flex items-center gap-1 mb-1">
                          <Sparkles className="w-3.5 h-3.5" /> Advisor Transfer Note:
                        </div>
                        <p>{selectedStation.touristTransferNotes}</p>
                      </div>
                    )}

                    {selectedStation.highlights && (
                      <p className="text-slate-400 italic bg-slate-950 p-3 rounded-lg border border-slate-800/80">
                        "{selectedStation.highlights}"
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-slate-400 text-sm">Select a station to view details.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LOCAL VALLEY TRAINS (DMU / MEMU) */}
      {activeSubTab === 'localtrains' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Everyday Commuter & Tourist Rail Service
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
                  {localKashmirTrainSystem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Corridor: <span className="text-amber-400 font-semibold">{localKashmirTrainSystem.corridor}</span> ({localKashmirTrainSystem.totalDistanceKm} km across 18 stations)
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Ticket Fare</span>
                  <span className="text-lg font-bold text-emerald-400">{localKashmirTrainSystem.ticketFare}</span>
                </div>
                <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Timings</span>
                  <span className="text-sm font-bold text-white">{localKashmirTrainSystem.operatingHours}</span>
                </div>
              </div>
            </div>

            {/* Tourist Experience Highlights */}
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Key Tourist Experiences & Route Shortcuts
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {localKashmirTrainSystem.touristHighlights.map((hl, i) => (
                <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700">
                  <h5 className="font-bold text-white text-sm mb-2 text-indigo-300">{hl.title}</h5>
                  <p className="text-xs text-slate-400 leading-relaxed">{hl.description}</p>
                </div>
              ))}
            </div>

            {/* Rules & Precautions */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 mb-6">
              <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Operational Rules & Luggage Guidelines for Freshers
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                {localKashmirTrainSystem.rulesAndPrecautions.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5"></span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Train 74620 Baramula - Sangaldan DEMU Official Timetable */}
            <div className="border border-indigo-500/30 rounded-2xl p-6 bg-slate-950/90 shadow-xl space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Train {train74620Schedule.trainNumber} / {train74620Schedule.altNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {train74620Schedule.frequency}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                      Zone: {train74620Schedule.zone}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    {train74620Schedule.name} ({train74620Schedule.route})
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {train74620Schedule.totalDuration} • {train74620Schedule.totalDistanceKm} km • {train74620Schedule.totalHalts} halts • Source: {train74620Schedule.sourceUrl}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block font-medium">Departs Baramula</span>
                    <span className="text-sm font-bold text-amber-400">{train74620Schedule.departureTime}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                  <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block font-medium">Arrives Sangaldan</span>
                    <span className="text-sm font-bold text-emerald-400">{train74620Schedule.arrivalTime}</span>
                  </div>
                </div>
              </div>

              {/* Elevation Overview Bar */}
              <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-900/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-indigo-300 font-semibold flex items-center gap-1.5">
                  <Mountain className="w-4 h-4 text-cyan-400" />
                  Elevation Profile: Baramula (1,577m) ➔ Peak at Hiller Shahabad (1,754m) ➔ Pir Panjal Tunnel ➔ Sangaldan (1,232m)
                </span>
                <span className="text-slate-400 text-[11px]">
                  Lowest: 1,232 m • Highest: 1,754 m
                </span>
              </div>

              {/* Timetable Table */}
              <div className="overflow-x-auto lg:max-h-[600px] no-scrollbar">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-slate-900 border-b border-slate-800 z-10">
                    <tr className="text-slate-400">
                      <th className="py-2.5 px-3 font-semibold">#</th>
                      <th className="py-2.5 px-3 font-semibold">Code</th>
                      <th className="py-2.5 px-3 font-semibold">Station Name</th>
                      <th className="py-2.5 px-3 font-semibold">Arr</th>
                      <th className="py-2.5 px-3 font-semibold">Dep</th>
                      <th className="py-2.5 px-3 font-semibold">Halt</th>
                      <th className="py-2.5 px-3 font-semibold text-center">PF</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Km</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Speed</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Elv (m)</th>
                      <th className="py-2.5 px-3 font-semibold">Tourist Role & Advisor Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {train74620Schedule.stations.map((stn) => {
                      const isCrucial = stn.code === 'MZMA' || stn.code === 'SINA' || stn.code === 'ANT' || stn.code === 'QG' || stn.code === 'BAHL' || stn.code === 'SGDN';
                      return (
                        <tr 
                          key={stn.seq} 
                          className={`hover:bg-slate-900/60 transition-colors ${
                            isCrucial ? 'bg-indigo-950/20 font-medium' : ''
                          }`}
                        >
                          <td className="py-2.5 px-3 text-slate-500 font-mono">{stn.seq}</td>
                          <td className="py-2.5 px-3 font-mono font-bold text-amber-400">{stn.code}</td>
                          <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                            <span>{stn.name}</span>
                            {isCrucial && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-slate-300 font-mono">{stn.arr}</td>
                          <td className="py-2.5 px-3 text-emerald-400 font-mono font-bold">{stn.dep}</td>
                          <td className="py-2.5 px-3 text-slate-400">{stn.halt}</td>
                          <td className="py-2.5 px-3 text-center text-slate-400">{stn.pf}</td>
                          <td className="py-2.5 px-3 text-right font-mono text-slate-200">{stn.km}</td>
                          <td className="py-2.5 px-3 text-right font-mono text-cyan-400">{stn.spd !== '--' ? `${stn.spd} km/h` : '--'}</td>
                          <td className="py-2.5 px-3 text-right font-mono text-indigo-300 font-semibold">{stn.elv} m</td>
                          <td className="py-2.5 px-3 text-xs">
                            <span className="text-amber-300 font-medium">{stn.role}</span>
                            <span className="text-slate-400 block text-[11px] mt-0.5">{stn.touristHighlight}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-400">
                  Tip for advisors: Clients staying in Srinagar can catch the 16:03 departure from Srinagar (Nowgam) to reach Banihal by 17:50 or Sangaldan by 19:20.
                </span>
                <button
                  onClick={() => setActiveSubTab('openrailwaymap')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Inspect Route on OpenRailwayMap ➔</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: RAIL VS ROAD COMPARISON MATRIX */}
      {activeSubTab === 'comparison' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Rail vs Road Decision Matrix (Jammu/Katra ➔ Srinagar)</h3>
              <p className="text-xs text-slate-400 mt-1">
                How advisors explain the difference between the new USBRL train line and the NH-44 highway to clients.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-3 px-4 font-semibold">Travel Parameter</th>
                    <th className="py-3 px-4 font-semibold text-emerald-400 bg-emerald-950/20 rounded-t-lg">🚆 Mountain Rail (USBRL / Vande Bharat)</th>
                    <th className="py-3 px-4 font-semibold text-rose-400 bg-rose-950/20 rounded-t-lg">🚗 Highway NH-44 (Road Cab)</th>
                    <th className="py-3 px-4 font-semibold text-amber-400">Advisor Verdict & Selling Angle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {railVsRoadComparison.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-4 font-bold text-white align-top">
                        {row.parameter}
                      </td>
                      <td className="py-4 px-4 text-slate-200 bg-emerald-950/10 align-top">
                        {row.railWay}
                      </td>
                      <td className="py-4 px-4 text-slate-300 bg-rose-950/10 align-top">
                        {row.roadWay}
                      </td>
                      <td className="py-4 px-4 text-xs text-amber-300/90 font-medium align-top">
                        💡 {row.advisorVerdict}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: STATION CAB TRANSFERS & FARES */}
      {activeSubTab === 'transfers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stationTransferLogistics.map((item, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{item.station}</h4>
                      <span className="text-[11px] text-slate-400">Prepaid Cab Drop Locations</span>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4 text-xs">
                    {item.nearestDestinations.map((dest, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                        <div className="flex justify-between font-bold text-white">
                          <span>{dest.name}</span>
                          <span className="text-amber-400">{dest.distanceKm} km ({dest.travelTimeMin}m)</span>
                        </div>
                        <div className="mt-2 pt-2 border-t border-slate-800/60 flex justify-between text-slate-400">
                          <span>Sedan: <strong className="text-emerald-400">{dest.sedanFareApprox}</strong></span>
                          {dest.innovaFareApprox && (
                            <span>Innova: <strong className="text-indigo-400">{dest.innovaFareApprox}</strong></span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800">
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    <strong>Union & Protocol:</strong> {item.taxiRules}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Special Train 26404 Srinagar - Jammu Tawi Vande Bharat (Stops at Katra) */}
          <div className="border border-indigo-500/30 rounded-2xl p-6 bg-slate-950/90 shadow-xl space-y-4 mt-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Train {train26404Schedule.trainNumber} / {train26404Schedule.reverseNumber}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {train26404Schedule.frequency}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Stops at SMVD Katra (11:05 AM)
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  {train26404Schedule.name}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {train26404Schedule.totalDuration} • {train26404Schedule.totalDistanceKm} km • {train26404Schedule.totalHalts} halts (Banihal, Katra, Udhampur) • Zone: {train26404Schedule.zone}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Departs Srinagar (PF 3)</span>
                  <span className="text-sm font-bold text-amber-400">{train26404Schedule.departureTime}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Arrives Katra (PF 1)</span>
                  <span className="text-sm font-bold text-emerald-400">{train26404Schedule.katraHaltTime}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Arrives Jammu (PF 7)</span>
                  <span className="text-sm font-bold text-cyan-400">{train26404Schedule.arrivalTime}</span>
                </div>
              </div>
            </div>

            {/* Strategic Banner for Freshers */}
            <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-xs text-amber-300 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                The Katra Connection: Srinagar to Mata Vaishno Devi (Katra) in just 3 hours 05 minutes!
              </span>
              <span className="text-slate-300 text-[11px]">
                Engineering: Crosses Pir Panjal Tunnel (11.2 km) & Chenab Arch Bridge (359m)
              </span>
            </div>

            {/* Official Station Schedule Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/60">
                    <th className="py-2.5 px-3 font-semibold">#</th>
                    <th className="py-2.5 px-3 font-semibold">Code</th>
                    <th className="py-2.5 px-3 font-semibold">Station Name</th>
                    <th className="py-2.5 px-3 font-semibold">Arr</th>
                    <th className="py-2.5 px-3 font-semibold">Dep</th>
                    <th className="py-2.5 px-3 font-semibold">Halt</th>
                    <th className="py-2.5 px-3 font-semibold text-center">PF</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Km</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Speed</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Elv (m)</th>
                    <th className="py-2.5 px-3 font-semibold">Advisor Notes & Yatra Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {train26404Schedule.stations.map((stn) => {
                    const isKatra = stn.code === 'SVDK';
                    return (
                      <tr 
                        key={stn.seq} 
                        className={`hover:bg-slate-900/60 transition-colors ${
                          isKatra ? 'bg-amber-500/10 font-medium' : ''
                        }`}
                      >
                        <td className="py-3 px-3 text-slate-500 font-mono">{stn.seq}</td>
                        <td className="py-3 px-3 font-mono font-bold text-amber-400">{stn.code}</td>
                        <td className="py-3 px-3 font-bold text-white flex items-center gap-1.5">
                          <span>{stn.name}</span>
                          {isKatra && (
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-500 text-slate-950">
                              YATRA STOP
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-slate-300 font-mono">{stn.arr}</td>
                        <td className="py-3 px-3 text-emerald-400 font-mono font-bold">{stn.dep}</td>
                        <td className="py-3 px-3 text-slate-400">{stn.halt}</td>
                        <td className="py-3 px-3 text-center text-slate-400">{stn.pf}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-200">{stn.km}</td>
                        <td className="py-3 px-3 text-right font-mono text-cyan-400">{stn.spd ? `${stn.spd} km/h` : '--'}</td>
                        <td className="py-3 px-3 text-right font-mono text-indigo-300 font-semibold">{stn.elv} m</td>
                        <td className="py-3 px-3 text-xs">
                          <span className="text-white font-medium">{stn.role}</span>
                          <span className="text-slate-400 block text-[11px] mt-0.5">{stn.note}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Strategic Advice Card */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-300 leading-relaxed">
                💡 <strong>Selling Advice:</strong> {train26404Schedule.advisorSalesTip}
              </span>
              <button
                onClick={() => setActiveSubTab('openrailwaymap')}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>View Tracks on OpenRailwayMap ➔</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: RAIL SALES SCRIPTS & WHATSAPP GENERATOR */}
      {activeSubTab === 'scripts' && (
        <div className="space-y-6">
          {/* Personalization Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Live WhatsApp Pitch Generator</h4>
                <p className="text-xs text-slate-400">Type client name to instantly personalize all train pitch templates</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-400 whitespace-nowrap">Client Name:</span>
              <input 
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 w-full sm:w-48"
              />
            </div>
          </div>

          {/* Script Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {railSalesWhatsAppTemplates.map((script) => {
              const personalizedSnippet = script.snippet.replace(/\[Client Name\]/g, clientName || 'Guest');
              const isCopied = copiedId === script.id;

              return (
                <div 
                  key={script.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-all shadow-lg"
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
