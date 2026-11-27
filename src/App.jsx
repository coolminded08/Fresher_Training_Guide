import React, { useState } from 'react';
import { Header } from './components/Header';
import { DestinationWiki } from './components/DestinationWiki';
import { CostingEngine } from './components/CostingEngine';
import { ItineraryBuilder } from './components/ItineraryBuilder';
import { LeadCRM } from './components/LeadCRM';
import { ScriptVault } from './components/ScriptVault';
import { CareerRoadmap } from './components/CareerRoadmap';
import { Sparkles, Compass, Calculator, CalendarDays, Users, MessageSquareQuote, TrendingUp, BookOpen, ExternalLink, Heart } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState('wiki');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header & Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'wiki' && <DestinationWiki />}
        {activeTab === 'costing' && <CostingEngine />}
        {activeTab === 'itineraries' && <ItineraryBuilder />}
        {activeTab === 'crm' && <LeadCRM />}
        {activeTab === 'scripts' && <ScriptVault />}
        {activeTab === 'career' && <CareerRoadmap />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">J&K Travel Sales Operating System</span>
            <span>•</span>
            <span>Fresher Guide for Travel & Trip Advisors</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-500">
              Covers 20 Districts • USBRL Rail Link • Union Cabs • FIT/GIT Costing
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
