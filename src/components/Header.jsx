import React from 'react';
import { Compass, Calculator, CalendarDays, Users, MessageSquareQuote, TrendingUp, Sparkles, ShieldCheck, Car, BedDouble, BookOpen, HelpCircle, Milestone, CloudSun, Train, UtensilsCrossed, ShieldAlert, Target } from 'lucide-react';

export const Header = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'history', label: 'History & Heritage', icon: BookOpen, badge: 'Satisar to Modern' },
    { id: 'wiki', label: 'Destination Guide', icon: Compass, badge: '20 Districts' },
    { id: 'matrix', label: 'Route & Distance Matrix', icon: Milestone, badge: 'KM & Altitudes' },
    { id: 'trains', label: 'Train & Vande Bharat', icon: Train, badge: 'Chenab Bridge & USBRL' },
    { id: 'packing', label: 'Weather & Packing', icon: CloudSun, badge: '12 Months Radar' },
    { id: 'food', label: 'Food & Dining Guide', icon: UtensilsCrossed, badge: 'Pure Veg, Jain & Wazwan' },
    { id: 'cabs', label: 'Cabs & Fleet Guide', icon: Car, badge: 'Ertiga, Sumo, Crysta' },
    { id: 'hotels', label: 'Hotels & Stays', icon: BedDouble, badge: 'Categories & Directory' },
    { id: 'costing', label: 'Costing Engine', icon: Calculator, badge: 'B2B/B2C Math' },
    { id: 'itineraries', label: 'Itinerary Plans', icon: CalendarDays, badge: '6 Packages' },
    { id: 'crm', label: 'CRM & Lead Tracker', icon: Users, badge: 'Excel Export' },
    { id: 'salesmastery', label: 'Sales Mastery & AI', icon: Target, badge: 'DISCOVER & Closing' },
    { id: 'scripts', label: 'Sales Scripts', icon: MessageSquareQuote, badge: 'WhatsApp & Email' },
    { id: 'emergency', label: 'Emergency SOS & AMS', icon: ShieldAlert, badge: '20 Dists & Hospitals' },
    { id: 'faqs', label: 'Advisor FAQs', icon: HelpCircle, badge: 'Easy Answers' },
    { id: 'career', label: 'Operations & Career', icon: TrendingUp, badge: 'Checklists & DSR' }
  ];

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3.5">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white font-black text-xl">
              🦆
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight leading-none m-0">
                  Northern Shoveller Tour and Travels
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <Sparkles className="w-3 h-3" /> Fresher Training Academy
                </span>
              </div>
              <p className="text-xs text-slate-400 m-0 mt-0.5">
                Srinagar & Kashmir Tours • Destinations, Cabs, Hotels, Costing, CRM & Customer Communication
              </p>
            </div>
          </div>

          {/* Quick Info Badge */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Official Training OS • Verified Hotels, Fleet & Local Union Rules</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 overflow-x-auto py-2 no-scrollbar border-t border-slate-800/60">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                    isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
