import React, { useState } from 'react';
import { Header } from './components/Header';
import { HistoryGuide } from './components/HistoryGuide';
import { DestinationWiki } from './components/DestinationWiki';
import { RouteMatrix } from './components/RouteMatrix';
import { TrainGuide } from './components/TrainGuide';
import { PackingWeather } from './components/PackingWeather';
import { FoodGuide } from './components/FoodGuide';
import { CabFleetGuide } from './components/CabFleetGuide';
import { HotelDirectory } from './components/HotelDirectory';
import { CostingEngine } from './components/CostingEngine';
import { ItineraryBuilder } from './components/ItineraryBuilder';
import { LeadCRM } from './components/LeadCRM';
import { SalesMasteryGuide } from './components/SalesMasteryGuide';
import { ScriptVault } from './components/ScriptVault';
import { EmergencySOSGuide } from './components/EmergencySOSGuide';
import { FAQHub } from './components/FAQHub';
import { CareerRoadmap } from './components/CareerRoadmap';

export function App() {
  const [activeTab, setActiveTab] = useState('salesmastery');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header & Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'history' && <HistoryGuide />}
        {activeTab === 'wiki' && <DestinationWiki />}
        {activeTab === 'matrix' && <RouteMatrix />}
        {activeTab === 'trains' && <TrainGuide />}
        {activeTab === 'packing' && <PackingWeather />}
        {activeTab === 'food' && <FoodGuide />}
        {activeTab === 'cabs' && <CabFleetGuide />}
        {activeTab === 'hotels' && <HotelDirectory />}
        {activeTab === 'costing' && <CostingEngine />}
        {activeTab === 'itineraries' && <ItineraryBuilder />}
        {activeTab === 'crm' && <LeadCRM />}
        {activeTab === 'salesmastery' && <SalesMasteryGuide />}
        {activeTab === 'scripts' && <ScriptVault />}
        {activeTab === 'emergency' && <EmergencySOSGuide />}
        {activeTab === 'faqs' && <FAQHub />}
        {activeTab === 'career' && <CareerRoadmap />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">Northern Shoveller Tour and Travels</span>
            <span>•</span>
            <span>Fresher Training Guide & Sales Operating System</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-500">
              Covers 20 Districts • Fleet (Dzire, Ertiga, Sumo, Crysta, Urbania) • Verified Hotels & Houseboats • NST Vouchers
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
