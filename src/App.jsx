import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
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
import { GlossaryHub } from './components/GlossaryHub';
import { FAQHub } from './components/FAQHub';
import { CareerRoadmap } from './components/CareerRoadmap';

const routeToTab = {
  '/costingcalculator': 'costing',
  '/costing': 'costing',
  '/trains': 'trains',
  '/food': 'food',
  '/emergency': 'emergency',
  '/glossary': 'glossary',
  '/salesmastery': 'salesmastery',
  '/cabs': 'cabs',
  '/hotels': 'hotels',
  '/itineraries': 'itineraries',
  '/crm': 'crm',
  '/scripts': 'scripts',
  '/history': 'history',
  '/wiki': 'wiki',
  '/matrix': 'matrix',
  '/packing': 'packing',
  '/faqs': 'faqs',
  '/career': 'career'
};

const tabToRoute = {
  costing: '/costingcalculator',
  trains: '/trains',
  food: '/food',
  emergency: '/emergency',
  glossary: '/glossary',
  salesmastery: '/salesmastery',
  cabs: '/cabs',
  hotels: '/hotels',
  itineraries: '/itineraries',
  crm: '/crm',
  scripts: '/scripts',
  history: '/history',
  wiki: '/wiki',
  matrix: '/matrix',
  packing: '/packing',
  faqs: '/faqs',
  career: '/career'
};

const getInitialTab = () => {
  if (typeof window === 'undefined') return 'costing';
  const path = window.location.pathname.toLowerCase().replace(/\/$/, '');
  const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '').replace(/\/$/, '');

  if (path === '/costingcalculator' || hash === 'costingcalculator' || hash === 'costing') {
    return 'costing';
  }
  if (routeToTab[path]) return routeToTab[path];
  if (routeToTab['/' + hash]) return routeToTab['/' + hash];
  return 'costing';
};

export function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('nst_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync theme with document element and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    }
    localStorage.setItem('nst_theme', theme);
  }, [theme]);

  // Sync URL route with activeTab (/costingcalculator, etc.)
  useEffect(() => {
    const targetRoute = tabToRoute[activeTab] || '/costingcalculator';
    const currentPath = window.location.pathname.toLowerCase();
    const currentHash = window.location.hash.toLowerCase();
    if (currentPath !== targetRoute && currentHash !== '#' + targetRoute) {
      try {
        window.history.replaceState(null, '', targetRoute);
      } catch {
        window.location.hash = targetRoute;
      }
    }
  }, [activeTab]);

  // Listen to browser popstate and hashchange for direct URL access
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/$/, '');
      const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '').replace(/\/$/, '');
      if (path === '/costingcalculator' || hash === 'costingcalculator' || hash === 'costing') {
        setActiveTab('costing');
      } else if (routeToTab[path]) {
        setActiveTab(routeToTab[path]);
      } else if (routeToTab['/' + hash]) {
        setActiveTab(routeToTab['/' + hash]);
      }
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Scroll to top instantly when changing tabs so new view starts at top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  // Track window scroll for Back to Top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 transition-colors duration-200">
      {/* Top Header & Responsive Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area - Fully responsive with min-w-0 to prevent mobile container blowout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 min-w-0 overflow-x-clip">
        {activeTab === 'costing' && <CostingEngine />}
        {activeTab === 'history' && <HistoryGuide />}
        {activeTab === 'wiki' && <DestinationWiki />}
        {activeTab === 'matrix' && <RouteMatrix />}
        {activeTab === 'trains' && <TrainGuide />}
        {activeTab === 'packing' && <PackingWeather />}
        {activeTab === 'food' && <FoodGuide />}
        {activeTab === 'cabs' && <CabFleetGuide />}
        {activeTab === 'hotels' && <HotelDirectory />}
        {activeTab === 'itineraries' && <ItineraryBuilder />}
        {activeTab === 'crm' && <LeadCRM />}
        {activeTab === 'salesmastery' && <SalesMasteryGuide />}
        {activeTab === 'scripts' && <ScriptVault />}
        {activeTab === 'emergency' && <EmergencySOSGuide />}
        {activeTab === 'glossary' && <GlossaryHub />}
        {activeTab === 'faqs' && <FAQHub />}
        {activeTab === 'career' && <CareerRoadmap />}
      </main>

      {/* Floating Back to Top Button for Smooth Mobile & Tablet Navigation */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-40 p-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-xl shadow-amber-500/30 border border-amber-300 transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center touch-manipulation"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12 text-xs text-slate-400 w-full max-w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <span className="font-bold text-white">Northern Shoveller Tour and Travels</span>
            <span className="hidden sm:inline">•</span>
            <span>Fresher Training Guide & Sales Operating System</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400 sm:text-slate-500">
              Covers 20 Districts • Fleet (Dzire, Ertiga, Sumo, Crysta, Urbania) • Verified Hotels & Houseboats • Dedicated Calculator at /costingcalculator
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
