// src/components/RouteMap.jsx
import React, { useState } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { routeLine, stops, stopColors } from "../data/routeData";
import {
  MapPin,
  Navigation,
  Milestone,
  Clock,
  AlertTriangle,
  Info,
  Compass,
  CheckCircle2,
  Sparkles,
  ExternalLink
} from 'lucide-react';

// Helper component to center map when a stop is selected
function FlyToStop({ position }) {
  const map = useMap();
  React.useEffect(() => {
    if (position) {
      map.flyTo(position, 10, { duration: 1.2 });
    }
  }, [position, map]);
  return null;
}

export default function RouteMap({ height = 520 }) {
  const [selectedStop, setSelectedStop] = useState(stops.find(s => s.name === "Srinagar") || stops[0]);
  const [filterType, setFilterType] = useState('all'); // 'all' | 'city' | 'landmark' | 'stop'
  const [mapTouchEnabled, setMapTouchEnabled] = useState(false);

  const filteredStops = filterType === 'all'
    ? stops
    : stops.filter(s => s.type === filterType);

  const cityCount = stops.filter(s => s.type === 'city').length;
  const landmarkCount = stops.filter(s => s.type === 'landmark').length;

  return (
    <div className="space-y-6 w-full max-w-full">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 rounded-2xl p-5 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 mb-2">
              <Navigation className="w-3.5 h-3.5" /> Leaflet GPS GIS Route Map • NH44 Trans-Himalayan Corridor
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Delhi to Jammu & Srinagar Interactive Road Route
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Explore the entire 840+ km lifeline corridor of National Highway 44 (NH44). 
              Tap any waypoint or city marker below to inspect rest stops, road conditions, elevation gain, and sales advice for road-tripping clients.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-center">
              <span className="text-[10px] text-slate-400 block font-medium">Corridor Distance</span>
              <span className="text-sm font-bold text-emerald-400">~840 KM</span>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-center">
              <span className="text-[10px] text-slate-400 block font-medium">Driving Time</span>
              <span className="text-sm font-bold text-amber-400">18 - 22 Hrs</span>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-center">
              <span className="text-[10px] text-slate-400 block font-medium">Waypoints</span>
              <span className="text-sm font-bold text-cyan-400">{stops.length} Stops</span>
            </div>
          </div>
        </div>

        {/* Legend & Stop Type Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-800/80 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-400 font-semibold mr-1">Filter Waypoints:</span>
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'all'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All ({stops.length})
            </button>
            <button
              onClick={() => setFilterType('city')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                filterType === 'city'
                  ? 'bg-rose-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Major Cities ({cityCount})
            </button>
            <button
              onClick={() => setFilterType('landmark')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                filterType === 'landmark'
                  ? 'bg-amber-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              Mountain Tunnels ({landmarkCount})
            </button>
            <button
              onClick={() => setFilterType('stop')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                filterType === 'stop'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Highway Stops ({stops.filter(s => s.type === 'stop').length})
            </button>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stopColors.city }}></span> Major Hubs
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stopColors.landmark }}></span> Tunnels / Passes
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stopColors.stop }}></span> Rest / Fuel
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout: Leaflet Map & Interactive Stop Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leaflet Map Container (8 Cols on lg) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-2 sm:p-3 shadow-2xl relative overflow-hidden">
          <div className="w-full h-[400px] sm:h-[520px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 relative">
            <MapContainer
              center={selectedStop ? selectedStop.pos : [31.4, 75.9]}
              zoom={6}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%", zIndex: 0 }}
            >
              <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />

              <Polyline positions={routeLine} pathOptions={{ color: "#3b82f6", weight: 5, opacity: 0.9 }} />

              {stops.map((s) => {
                const isSelected = selectedStop?.name === s.name;
                return (
                  <CircleMarker
                    key={s.name}
                    center={s.pos}
                    radius={isSelected ? 11 : s.type === "city" ? 8 : 6}
                    pathOptions={{
                      color: isSelected ? "#f59e0b" : "#ffffff",
                      weight: isSelected ? 3 : 2,
                      fillColor: stopColors[s.type],
                      fillOpacity: 1,
                    }}
                    eventHandlers={{
                      click: () => setSelectedStop(s)
                    }}
                  >
                    <Popup>
                      <div className="text-slate-900 font-sans p-1">
                        <strong className="text-sm font-bold block text-slate-950">{s.name}</strong>
                        <span className="text-[11px] text-slate-600 block mt-0.5">{s.note}</span>
                        <span className="text-[10px] text-blue-700 font-semibold block mt-1 uppercase tracking-wider">
                          Type: {s.type}
                        </span>
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}

              {selectedStop && <FlyToStop position={selectedStop.pos} />}
            </MapContainer>

            {/* Mobile Touch Unlock Overlay to Prevent Trapping Page Scroll */}
            {!mapTouchEnabled && (
              <div
                onClick={() => setMapTouchEnabled(true)}
                className="sm:hidden absolute inset-0 z-10 bg-slate-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center cursor-pointer touch-manipulation"
              >
                <span className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-lg shadow-blue-500/30 flex items-center gap-1.5">
                  👆 Tap to Pan & Zoom Highway Map
                </span>
                <span className="text-[10px] text-slate-300 mt-2 bg-slate-900/90 px-2.5 py-1 rounded border border-slate-800">
                  Swipe outside to scroll page freely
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

          {/* Map Footer Operational Note */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                Critical advisory for travel advisors: The <strong>Ramban ➔ Banihal stretch</strong> is prone to shooting stones and single-lane traffic in monsoons and winter. Always check J&K Traffic Police PCR before dispatching road cabs.
              </span>
            </div>
          </div>
        </div>

        {/* Waypoints Directory & Inspector (4 Cols on lg) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" /> Route Waypoint Inspector
              </span>
              <span className="text-[10px] text-slate-400">{filteredStops.length} Shown</span>
            </h3>

            {/* Selected Stop Highlight Box */}
            {selectedStop && (
              <div className="my-3 p-3.5 bg-blue-950/20 border border-blue-500/40 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{selectedStop.name}</span>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
                    style={{
                      backgroundColor: `${stopColors[selectedStop.type]}20`,
                      color: stopColors[selectedStop.type]
                    }}
                  >
                    {selectedStop.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  💡 {selectedStop.note}
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 pt-1 font-mono">
                  <span>Lat: {selectedStop.pos[0].toFixed(3)}°</span>
                  <span>•</span>
                  <span>Lon: {selectedStop.pos[1].toFixed(3)}°</span>
                </div>
              </div>
            )}

            {/* Scrollable Waypoints List */}
            <div className="space-y-1.5 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
              {filteredStops.map((stop, index) => {
                const isSelected = selectedStop?.name === stop.name;
                return (
                  <button
                    key={stop.name}
                    onClick={() => setSelectedStop(stop)}
                    className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-2 border touch-manipulation ${
                      isSelected
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-sm'
                        : 'bg-slate-950/60 hover:bg-slate-800 border-slate-800/80 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-mono text-slate-500 w-4 text-right">
                        {index + 1}.
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: stopColors[stop.type] }}
                      ></span>
                      <span className="text-xs font-semibold truncate">{stop.name}</span>
                    </div>

                    <span className="text-[10px] text-slate-400 shrink-0">
                      {stop.type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
