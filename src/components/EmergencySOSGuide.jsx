import React, { useState } from 'react';
import { 
  universalHelplines, 
  districtEmergencyDirectory, 
  altitudeSicknessMasterGuide, 
  medicalOxygenVendorsSrinagar, 
  emergencyCrisisSOPs, 
  emergencyWhatsAppTemplates 
} from '../data/emergencyData';
import { 
  ShieldAlert, 
  PhoneCall, 
  Hospital, 
  Mountain, 
  Wind, 
  Search, 
  Copy, 
  Check, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Car, 
  ArrowRight, 
  HeartHandshake, 
  Activity,
  MapPin,
  Clock,
  ShieldCheck,
  Send
} from 'lucide-react';

export const EmergencySOSGuide = () => {
  const [activeSubTab, setActiveSubTab] = useState('universal'); // 'universal' | 'districts' | 'ams' | 'hospitals' | 'oxygen' | 'crisissops' | 'sosgenerator'
  const [districtFilter, setDistrictFilter] = useState('All');
  const [districtSearchQuery, setDistrictSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(districtEmergencyDirectory[0]); // default Srinagar
  const [copiedId, setCopiedId] = useState(null);

  // Live SOS Generator Form State
  const [sosGuestName, setSosGuestName] = useState('Suresh Patel');
  const [sosGuestPhone, setSosGuestPhone] = useState('+91-9825012345');
  const [sosGuestAge, setSosGuestAge] = useState('58');
  const [sosLocation, setSosLocation] = useState('Gulmarg Phase 1 (Kongdoori)');
  const [sosCabNumber, setSosCabNumber] = useState('JK01AJ4582');
  const [sosDriverName, setSosDriverName] = useState('Bashir Ahmad');
  const [sosDriverPhone, setSosDriverPhone] = useState('+91-9419123456');
  const [sosHotelName, setSosHotelName] = useState('Hotel Pine Palace Gulmarg');
  const [sosHospitalChoice, setSosHospitalChoice] = useState('SDH Tangmarg / PHC Gulmarg');

  const subTabs = [
    { id: 'universal', label: 'Universal 24/7 Helplines', icon: PhoneCall, badge: '112 / 108 / TRC' },
    { id: 'districts', label: 'All 20 District Directory', icon: MapPin, badge: 'DC & Police' },
    { id: 'ams', label: 'Altitude Sickness (AMS) Guide', icon: Mountain, badge: 'Apharwat & Zero Point' },
    { id: 'hospitals', label: 'Hospitals & Trauma Centers', icon: Hospital, badge: 'SKIMS, SMHS, SDHs' },
    { id: 'oxygen', label: 'Medical Oxygen Suppliers', icon: Wind, badge: 'Cylinders & Cans' },
    { id: 'crisissops', label: 'Crisis Management SOPs', icon: AlertTriangle, badge: 'Lost Items & Snow' },
    { id: 'sosgenerator', label: 'Live SOS Alert Generator', icon: Send, badge: 'WhatsApp Ready' }
  ];

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredDistricts = districtEmergencyDirectory.filter(d => {
    const matchesRegion = districtFilter === 'All' || 
      (districtFilter === 'Kashmir' && d.region.includes('Kashmir')) ||
      (districtFilter === 'Jammu' && (d.region.includes('Jammu') || d.region.includes('Chenab') || d.region.includes('Pir Panjal') || d.region.includes('Mountain')));
    
    const query = districtSearchQuery.toLowerCase();
    const matchesSearch = d.district.toLowerCase().includes(query) ||
      d.keyAreas.toLowerCase().includes(query) ||
      d.region.toLowerCase().includes(query);

    return matchesRegion && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 border border-rose-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
              <ShieldAlert className="w-3.5 h-3.5" /> 24/7 Crisis & Emergency Response
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <Mountain className="w-3.5 h-3.5" /> High-Altitude AMS Protocols
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <MapPin className="w-3.5 h-3.5" /> All 20 Districts Covered
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Emergency SOS, AMS Protocols & District Helplines Directory
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            The complete operational crisis management and duty-of-care directory for Northern Shoveller travel associates. 
            Instant access to verified 24/7 hospital lines, <strong>Police Control Rooms across all 20 districts</strong>, 
            high-altitude oxygen vendors, and life-saving protocols for Acute Mountain Sickness (AMS) at Gulmarg Phase 2 and Sonamarg Zero Point.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Unified Emergency</span>
              <span className="text-xl font-bold text-rose-400">Dial 112 / 108</span>
              <span className="text-[11px] text-slate-500 block">Ambulance, Police, Disaster</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Tourist Police (TRC)</span>
              <span className="text-base font-bold text-amber-400">0194-2502274</span>
              <span className="text-[11px] text-slate-500 block">Srinagar, Gulmarg, Pahalgam</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Highway Traffic (NH-44)</span>
              <span className="text-base font-bold text-cyan-400">0194-2450022</span>
              <span className="text-[11px] text-slate-500 block">Ramban & Banihal Status</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Coverage Network</span>
              <span className="text-xl font-bold text-emerald-400">20 Districts</span>
              <span className="text-[11px] text-slate-500 block">All J&K DCs & Hospitals</span>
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
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-rose-400'}`} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                isActive ? 'bg-rose-900 text-rose-200' : 'bg-slate-800 text-slate-400'
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: UNIVERSAL HELPLINES */}
      {activeSubTab === 'universal' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {universalHelplines.map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg hover:border-rose-500/40 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {item.service}
                    </span>
                    {item.isTollFree && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                        Toll Free
                      </span>
                    )}
                  </div>

                  <div className="my-3">
                    <span className="text-2xl font-black text-white font-mono block">
                      {item.number}
                    </span>
                    {item.alt && (
                      <span className="text-xs text-amber-400 font-mono block mt-0.5">
                        Alt: {item.alt}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                    {item.note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <a 
                    href={`tel:${item.number.split(' ')[0]}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> Call Now
                  </a>
                  <button
                    onClick={() => handleCopy(item.number, `univ_${idx}`)}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    {copiedId === `univ_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === `univ_${idx}` ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Notice Card */}
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-3 text-xs text-slate-300">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              <strong>Advisor Protocol:</strong> All Northern Shoveller clients should be advised to save <strong>112</strong> and the <strong>Tourist Police TRC line (0194-2502274)</strong> on their mobile phones upon arrival at Srinagar Airport or Railway Station.
            </span>
          </div>
        </div>
      )}

      {/* TAB 2: ALL 20 DISTRICT EMERGENCY DIRECTORY */}
      {activeSubTab === 'districts' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {['All', 'Kashmir', 'Jammu'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setDistrictFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    districtFilter === filter
                      ? 'bg-rose-600 text-white font-bold'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {filter} Region
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search district, hospital, or city..."
                value={districtSearchQuery}
                onChange={(e) => setDistrictSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          {/* Master District Master-Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* District List (Natural flow on mobile, scrollable on lg) */}
            <div className="lg:col-span-2 space-y-3 lg:max-h-[700px] lg:overflow-y-auto pr-0 lg:pr-2 no-scrollbar">
              {filteredDistricts.map((d) => {
                const isSelected = selectedDistrict?.id === d.id;
                return (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDistrict(d)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-rose-950/40 border-rose-500 shadow-md shadow-rose-500/10'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-xl shrink-0 ${
                        isSelected ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-base leading-tight">
                            {d.district}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700">
                            {d.region}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                          📍 {d.keyAreas}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs mt-2 text-slate-300">
                          <span>PCR: <strong className="text-rose-400 font-mono">{d.pcrPolice.split('/')[0]}</strong></span>
                          <span>•</span>
                          <span>DC Control: <strong className="text-emerald-400 font-mono">{d.dcControlRoom.split('/')[0]}</strong></span>
                        </div>
                      </div>
                    </div>

                    <ArrowRight className={`w-5 h-5 shrink-0 ${isSelected ? 'text-rose-400' : 'text-slate-600'}`} />
                  </div>
                );
              })}

              {filteredDistricts.length === 0 && (
                <div className="p-8 text-center text-slate-400 bg-slate-900 rounded-xl border border-slate-800">
                  No districts match your search. Try adjusting your query or filter.
                </div>
              )}
            </div>

            {/* Selected District Deep-Dive Inspector (Col 3 on lg) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sticky top-24 self-start space-y-4 shadow-xl">
              {selectedDistrict ? (
                <>
                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider block">
                      Emergency District Inspector
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      {selectedDistrict.district}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {selectedDistrict.region} • Key Areas: {selectedDistrict.keyAreas}
                    </p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400 block font-medium">Police Control Room (PCR):</span>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-rose-400 font-mono font-bold text-sm">{selectedDistrict.pcrPolice}</span>
                        <a href={`tel:${selectedDistrict.pcrPolice.split('/')[0].trim()}`} className="text-xs text-emerald-400 hover:underline">Call</a>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400 block font-medium">Deputy Commissioner (DC) Control:</span>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-emerald-400 font-mono font-bold">{selectedDistrict.dcControlRoom}</span>
                        <a href={`tel:${selectedDistrict.dcControlRoom.split('/')[0].trim()}`} className="text-xs text-emerald-400 hover:underline">Call</a>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400 block font-medium">Tourist Police Post:</span>
                      <span className="text-amber-400 font-mono font-bold block mt-1">{selectedDistrict.touristPolice}</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400 block font-medium">Traffic Police Control:</span>
                      <span className="text-cyan-400 font-mono font-bold block mt-1">{selectedDistrict.trafficPolice}</span>
                    </div>

                    {selectedDistrict.keyHospitals && (
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-slate-400 block font-medium mb-1.5">Emergency Hospitals & Trauma Units:</span>
                        <div className="space-y-1.5">
                          {selectedDistrict.keyHospitals.map((hosp, idx) => (
                            <div key={idx} className="p-2 bg-slate-950 rounded-lg border border-slate-800/60">
                              <div className="flex justify-between font-bold text-white text-[11px]">
                                <span>{hosp.name}</span>
                                {hosp.oxygenAvailable && (
                                  <span className="text-[10px] text-cyan-400">O₂ Ready</span>
                                )}
                              </div>
                              <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
                                <span>{hosp.type}</span>
                                <span className="font-mono text-emerald-400">{hosp.phone}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedDistrict.advisorTip && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs">
                        <strong>💡 Operational Advice:</strong> {selectedDistrict.advisorTip}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-slate-400 text-sm">Select a district to view details.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ALTITUDE SICKNESS (AMS) GUIDE */}
      {activeSubTab === 'ams' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                High-Altitude Medical Defense
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">
                {altitudeSicknessMasterGuide.title}
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                When tourists ascend rapidly to Gulmarg Phase 2 (12,293 ft), Sonamarg Zero Point (11,575 ft), or Razdan Pass (11,672 ft), atmospheric pressure and oxygen partial pressure drop significantly. 
                Learn the symptoms, emergency stages, and life-saving protocols.
              </p>
            </div>

            {/* Altitude Risk Tiers Table */}
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Mountain className="w-4 h-4 text-cyan-400" />
              Altitude Risk Tiers Across Kashmir Spots
            </h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-950">
                    <th className="py-2.5 px-3 font-semibold">Tourist Destination</th>
                    <th className="py-2.5 px-3 font-semibold">Elevation</th>
                    <th className="py-2.5 px-3 font-semibold">AMS Risk Level</th>
                    <th className="py-2.5 px-3 font-semibold">Expected Body Reaction & Precautions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {altitudeSicknessMasterGuide.altitudeRiskTiers.map((tier, idx) => {
                    const isHigh = tier.riskLevel.includes('HIGH');
                    return (
                      <tr key={idx} className={`hover:bg-slate-800/30 transition-colors ${isHigh ? 'bg-rose-950/10' : ''}`}>
                        <td className="py-2.5 px-3 font-bold text-white">{tier.spot}</td>
                        <td className="py-2.5 px-3 font-mono text-cyan-400 font-semibold">{tier.altitude}</td>
                        <td className="py-2.5 px-3 font-bold">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            isHigh ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {tier.riskLevel}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-300">{tier.symptomsExpected}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Symptom Stages Cards */}
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-rose-400" />
              Symptom Stages & Exact Actions Required
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {altitudeSicknessMasterGuide.symptomStages.map((st, i) => (
                <div key={i} className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-amber-400 block mb-2">{st.stage}</span>
                    <ul className="space-y-1.5 text-xs text-slate-300 mb-4">
                      {st.symptoms.map((sym, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-1.5">
                          <span className="text-rose-400">•</span>
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                    <strong className="text-emerald-400 block mb-0.5">Action Protocol:</strong>
                    <p className="text-slate-300">{st.actionRequired}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Prevention Rules for Travel Advisors */}
            <div className="p-5 bg-slate-950 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> 6 Golden Rules of AMS Prevention for Advisors
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                {altitudeSicknessMasterGuide.preventionRulesForAdvisors.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5"></span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HOSPITALS & TRAUMA UNITS DIRECTORY */}
      {activeSubTab === 'hospitals' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Major Tertiary & Mountain Resort Hospitals</h3>
            <p className="text-xs text-slate-400 mb-6">
              When a guest requires hospital admission or trauma intervention, dispatch the vehicle directly to these verified 24/7 facilities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {[
                { name: "SKIMS (Sher-i-Kashmir Institute of Medical Sciences)", location: "Soura, Srinagar", phone: "0194-2401013 / 2401014", spec: "Premier Apex Tertiary Care, Advanced Trauma, Neuro & Cardiac ICU", open: "24/7 Emergency" },
                { name: "SMHS Hospital (Shri Maharaja Hari Singh)", location: "Karan Nagar, Srinagar", phone: "0194-2504114 / 2504119", spec: "Major Medical Emergency & Multi-Specialty Trauma Center", open: "24/7 Emergency" },
                { name: "Bone & Joint Hospital", location: "Barzulla, Srinagar", phone: "0194-2430040", spec: "Dedicated Orthopedic, Spine & Skiing Fracture Emergency", open: "24/7 Emergency" },
                { name: "SDH Tangmarg (Sub-District Hospital)", location: "Tangmarg (Gulmarg Foothills)", phone: "01954-252224", spec: "First response for Gulmarg snow accidents & high-flow oxygen treatment", open: "24/7 Emergency" },
                { name: "SDH Pahalgam (Sub-District Hospital)", location: "Main Market, Pahalgam", phone: "01936-243224", spec: "24/7 Trauma, Cardiac & High-Altitude Yatra Emergency Unit", open: "24/7 Emergency" },
                { name: "SMVD Narayana Super Specialty Hospital", location: "Kakryal, Katra", phone: "01991-285555", spec: "World-Class Tertiary Cardiac, Oncology & Trauma Center with Helipad", open: "24/7 Emergency" }
              ].map((h, i) => (
                <div key={i} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block mb-1">{h.open}</span>
                    <h4 className="text-base font-bold text-white mb-1">{h.name}</h4>
                    <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" /> {h.location}
                    </p>
                    <p className="text-slate-300 leading-relaxed mb-3 bg-slate-900 p-2.5 rounded-lg border border-slate-800/80">
                      {h.spec}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="font-mono font-bold text-emerald-400 text-xs">{h.phone.split('/')[0]}</span>
                    <a href={`tel:${h.phone.split('/')[0].trim()}`} className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold">Call</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MEDICAL OXYGEN VENDORS */}
      {activeSubTab === 'oxygen' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Medical Oxygen Cylinder & Concentrator Suppliers (Srinagar)</h3>
            <p className="text-xs text-slate-400 mb-6">
              For senior citizen groups, asthma patients, or guests visiting high passes, advisors can pre-arrange oxygen equipment delivered directly to hotels or placed in cabs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {medicalOxygenVendorsSrinagar.map((v, i) => (
                <div key={i} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                      <Wind className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">Emergency Oxygen Supply</span>
                    </div>
                    <h4 className="font-bold text-white text-base mb-1">{v.name}</h4>
                    <span className="text-xs text-slate-400 block mb-3">{v.location}</span>
                    <div className="space-y-2 text-xs text-slate-300 mb-4">
                      <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                        <strong className="text-slate-400 block">Services:</strong>
                        <span>{v.services}</span>
                      </div>
                      <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                        <strong className="text-emerald-400 block">Indicative Tariffs:</strong>
                        <span>{v.approxTariff}</span>
                      </div>
                      {v.portableCanisters && (
                        <div className="p-2.5 bg-indigo-950/30 rounded-lg border border-indigo-900/40 text-indigo-300">
                          <strong>Portable Kit:</strong> {v.portableCanisters}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="font-mono text-emerald-400 text-xs font-bold">{v.phone.split('/')[0]}</span>
                    <a href={`tel:${v.phone.split('/')[0].trim()}`} className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs">Call Vendor</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CRISIS MANAGEMENT SOPS */}
      {activeSubTab === 'crisissops' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
              <h4 className="font-bold text-white text-base mb-3 flex items-center gap-2 text-amber-400">
                <Car className="w-5 h-5" />
                Lost Property in Cab SOP
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {emergencyCrisisSOPs.lostItemInCab.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-amber-400 font-bold shrink-0">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
              <h4 className="font-bold text-white text-base mb-3 flex items-center gap-2 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                NH-44 Landslide Blockade SOP
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {emergencyCrisisSOPs.roadBlockadeLandslide.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-rose-400 font-bold shrink-0">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
              <h4 className="font-bold text-white text-base mb-3 flex items-center gap-2 text-cyan-400">
                <Activity className="w-5 h-5" />
                Winter Flight Cancellation SOP
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {emergencyCrisisSOPs.winterFlightCancellation.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-cyan-400 font-bold shrink-0">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: LIVE SOS ALERT GENERATOR */}
      {activeSubTab === 'sosgenerator' && (
        <div className="space-y-6">
          {/* Live Interactive Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
              <Send className="w-5 h-5 text-rose-500" />
              Live Emergency SOS WhatsApp Dispatcher
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              When an urgent medical crisis or lost property escalation occurs, fill the fields below to instantly generate a standardized dispatch alert for fleet managers, team leaders, and local authorities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs mb-6">
              <div>
                <label className="text-slate-400 block mb-1">Guest Full Name:</label>
                <input 
                  type="text" 
                  value={sosGuestName}
                  onChange={(e) => setSosGuestName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Guest Phone Number:</label>
                <input 
                  type="text" 
                  value={sosGuestPhone}
                  onChange={(e) => setSosGuestPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Guest Age:</label>
                <input 
                  type="text" 
                  value={sosGuestAge}
                  onChange={(e) => setSosGuestAge(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Current Exact Location:</label>
                <input 
                  type="text" 
                  value={sosLocation}
                  onChange={(e) => setSosLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Vehicle Reg Number:</label>
                <input 
                  type="text" 
                  value={sosCabNumber}
                  onChange={(e) => setSosCabNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Driver Name & Phone:</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={sosDriverName}
                    onChange={(e) => setSosDriverName(e.target.value)}
                    placeholder="Name"
                    className="w-1/2 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                  <input 
                    type="text" 
                    value={sosDriverPhone}
                    onChange={(e) => setSosDriverPhone(e.target.value)}
                    placeholder="Phone"
                    className="w-1/2 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Hotel Stay Name:</label>
                <input 
                  type="text" 
                  value={sosHotelName}
                  onChange={(e) => setSosHotelName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-slate-400 block mb-1">Dispatched Hospital Target:</label>
                <input 
                  type="text" 
                  value={sosHospitalChoice}
                  onChange={(e) => setSosHospitalChoice(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            {/* Generated Templates */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
              {emergencyWhatsAppTemplates.map((tpl) => {
                const formatted = tpl.snippet
                  .replace(/\[Client Name\]/g, sosGuestName)
                  .replace(/\[Age\]/g, sosGuestAge)
                  .replace(/\[Client Phone\]/g, sosGuestPhone)
                  .replace(/\[Current Location \/ Landmark\]/g, sosLocation)
                  .replace(/\[Cab Number\]/g, sosCabNumber)
                  .replace(/\[Driver Name\]/g, sosDriverName)
                  .replace(/\[Driver Phone\]/g, sosDriverPhone)
                  .replace(/\[Hotel Name\]/g, sosHotelName)
                  .replace(/\[Nearest Hospital Name \/ SDH Tangmarg \/ SKIMS\]/g, sosHospitalChoice)
                  .replace(/\[Item Description\]/g, 'Black Leather Bag with Passport & Phone');

                const isCopied = copiedId === tpl.id;

                return (
                  <div key={tpl.id} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-white text-sm">{tpl.title}</h4>
                        <button
                          onClick={() => handleCopy(formatted, tpl.id)}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                            isCopied ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
                          }`}
                        >
                          {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>

                      <pre className="text-[11px] text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800/80 whitespace-pre-wrap font-sans leading-relaxed">
                        {formatted}
                      </pre>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
