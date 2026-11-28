import React, { useState, useRef, useEffect } from 'react';
import {
  Compass, Calculator, CalendarDays, Users, MessageSquareQuote, TrendingUp, Sparkles,
  ShieldCheck, Car, BedDouble, BookOpen, HelpCircle, Milestone, CloudSun, Train,
  UtensilsCrossed, ShieldAlert, Target, Sun, Moon, Menu, X, ChevronRight, ChevronLeft, Library
} from 'lucide-react';

export const Header = ({ activeTab, setActiveTab, theme, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navScrollRef = useRef(null);
  const mobileNavRef = useRef(null);

  const categories = [
    { id: 'all', label: 'All Guides' },
    { id: 'destinations', label: '🗺️ Destinations & Routes' },
    { id: 'fleet', label: '🚗 Stays & Fleet' },
    { id: 'sales', label: '💼 Sales & Costing' },
    { id: 'operations', label: '🚨 Operations & Career' }
  ];

  const tabs = [
    { id: 'history', label: 'History & Heritage', icon: BookOpen, badge: 'Satisar to Modern', category: 'destinations' },
    { id: 'wiki', label: 'Destination Guide', icon: Compass, badge: '20 Districts', category: 'destinations' },
    { id: 'matrix', label: 'Route & Distance Matrix', icon: Milestone, badge: 'KM & Altitudes', category: 'destinations' },
    { id: 'trains', label: 'Train & Vande Bharat', icon: Train, badge: 'Chenab Bridge & USBRL', category: 'destinations' },
    { id: 'packing', label: 'Weather & Packing', icon: CloudSun, badge: '12 Months Radar', category: 'destinations' },
    { id: 'food', label: 'Food & Dining Guide', icon: UtensilsCrossed, badge: 'Pure Veg, Jain & Wazwan', category: 'destinations' },
    { id: 'cabs', label: 'Cabs & Fleet Guide', icon: Car, badge: 'Ertiga, Sumo, Crysta', category: 'fleet' },
    { id: 'hotels', label: 'Hotels & Stays', icon: BedDouble, badge: 'Categories & Directory', category: 'fleet' },
    { id: 'costing', label: 'Costing Calculator', icon: Calculator, badge: 'Pre-Sales & Profit', category: 'sales' },
    { id: 'itineraries', label: 'Itinerary Plans', icon: CalendarDays, badge: '6 Packages', category: 'sales' },
    { id: 'crm', label: 'CRM & Lead Tracker', icon: Users, badge: 'Excel Export', category: 'sales' },
    { id: 'salesmastery', label: 'Sales Mastery & AI', icon: Target, badge: 'DISCOVER & Closing', category: 'sales' },
    { id: 'scripts', label: 'Sales Scripts', icon: MessageSquareQuote, badge: 'WhatsApp & Email', category: 'sales' },
    { id: 'emergency', label: 'Emergency SOS & AMS', icon: ShieldAlert, badge: '20 Dists & Hospitals', category: 'operations' },
    { id: 'glossary', label: 'Trade Glossary', icon: Library, badge: 'Chapter 10 & Lingo', category: 'operations' },
    { id: 'faqs', label: 'Advisor FAQs', icon: HelpCircle, badge: 'Easy Answers', category: 'operations' },
    { id: 'career', label: 'Operations & Career', icon: TrendingUp, badge: 'Checklists & DSR', category: 'operations' }
  ];

  // Lock background scroll when mobile drawer is open so touch interactions don't collide
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  // Scroll active tab into view in mobile bar
  useEffect(() => {
    if (mobileNavRef.current) {
      const activeBtn = mobileNavRef.current.querySelector('[data-active="true"]');
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeTab]);

  const filteredTabs = selectedCategory === 'all'
    ? tabs
    : tabs.filter(t => t.category === selectedCategory);

  const scrollNav = (direction) => {
    if (navScrollRef.current) {
      const offset = direction === 'left' ? -220 : 220;
      navScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 w-full max-w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Navbar Row */}
        <div className="flex items-center justify-between py-2 sm:py-3.5 gap-2">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white font-black text-lg sm:text-xl shrink-0">
              🦆
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <h1 className="text-sm sm:text-lg md:text-xl font-bold text-white tracking-tight leading-tight truncate m-0">
                  Northern Shoveller <span className="hidden sm:inline">Tour and Travels</span>
                </h1>
                <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 whitespace-nowrap">
                  <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Academy
                </span>
              </div>
              <p className="hidden md:block text-xs text-slate-400 m-0 mt-0.5 truncate">
                Srinagar & Kashmir Tours • Destinations, Cabs, Hotels, Costing, CRM & Customer Communication
              </p>
            </div>
          </div>

          {/* Right Action Tools: Badge, Day/Night Switch, Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Quick Info Badge (Hidden on mobile) */}
            <div className="hidden xl:flex items-center gap-2 text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Official Training OS • Verified Hotels & Fleet</span>
            </div>

            {/* Day / Night Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Day Light mode' : 'Switch to Night Dark mode'}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all duration-200 cursor-pointer shadow-sm touch-manipulation"
              title={theme === 'dark' ? 'Switch to Day Light mode' : 'Switch to Night Dark mode'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                  <span className="hidden sm:inline">Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span className="hidden sm:inline">Night</span>
                </>
              )}
            </button>

            {/* Mobile Menu Hamburger Button (< md screens) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden flex items-center justify-center p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 cursor-pointer touch-manipulation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Category Quick Filter Pills (visible on medium & large screens) */}
        <div className="hidden sm:flex items-center gap-1.5 py-1.5 border-t border-slate-800/60 overflow-x-auto no-scrollbar text-xs">
          <span className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mr-1">Section:</span>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer touch-manipulation ${
                selectedCategory === cat.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Desktop & Tablet Horizontal Tab Strip */}
        <div className="hidden md:relative md:flex items-center py-2 border-t sm:border-t-0 border-slate-800/60">
          {/* Left Scroll Button */}
          <button
            onClick={() => scrollNav('left')}
            className="p-1.5 rounded-md bg-slate-800/90 text-slate-400 hover:text-white hover:bg-slate-700 mr-1 shrink-0 cursor-pointer border border-slate-700"
            title="Scroll tabs left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable Tabs */}
          <nav
            ref={navScrollRef}
            className="flex items-center space-x-1 overflow-x-auto no-scrollbar smooth-scroll w-full py-1 min-w-0"
          >
            {filteredTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${
                      isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Scroll Button */}
          <button
            onClick={() => scrollNav('right')}
            className="p-1.5 rounded-md bg-slate-800/90 text-slate-400 hover:text-white hover:bg-slate-700 ml-1 shrink-0 cursor-pointer border border-slate-700"
            title="Scroll tabs right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Horizontal Quick-Swipe Tab Strip (< md screens) */}
        <div
          ref={mobileNavRef}
          className="md:hidden mobile-scroll-x space-x-1.5 py-2 border-t border-slate-800/60"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                data-active={isActive ? 'true' : 'false'}
                onClick={() => handleTabSelect(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer shrink-0 touch-manipulation transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-800/80 text-slate-300 border border-slate-700/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Navigation Overlay (< md screens) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 bottom-0 top-[52px] z-50 bg-slate-950/98 backdrop-blur-2xl border-t border-slate-800 flex flex-col mobile-scroll-y p-4 overscroll-contain">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 shrink-0">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Explore 16 Training Hubs
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded border border-slate-700 cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {/* Grouped Category Sections in Mobile Drawer */}
          <div className="space-y-4 pt-3 pb-16 flex-1">
            {categories.filter(c => c.id !== 'all').map(cat => {
              const catTabs = tabs.filter(t => t.category === cat.id);
              return (
                <div key={cat.id} className="space-y-1.5">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                    {cat.label}
                  </h4>
                  <div className="grid grid-cols-1 gap-1.5">
                    {catTabs.map(tab => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabSelect(tab.id)}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all cursor-pointer touch-manipulation ${
                            isActive
                              ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                              : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                            <span className="font-medium">{tab.label}</span>
                          </div>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full ${
                              isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400 border border-slate-700'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
