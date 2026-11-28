import React, { useState } from 'react';
import { 
  industryBenchmarks, 
  salesLandscapeForces, 
  revenueImpactLevels, 
  discoverFramework, 
  upsellingTechniques, 
  whenNotToUpsellRules, 
  objectionHandlingMatrix, 
  closingTechniques, 
  followUpCadence, 
  aiCoachingLandscape, 
  channelMasteryTactics, 
  salesPerformanceManagement 
} from '../data/salesMasteryData';
import { 
  Target, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Bot, 
  Users, 
  MessageSquare, 
  Copy, 
  Check, 
  Award, 
  BarChart3, 
  PhoneCall, 
  Mail, 
  Send, 
  ShieldCheck, 
  Compass, 
  Layers, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export const SalesMasteryGuide = () => {
  const [activeSubTab, setActiveSubTab] = useState('benchmarks'); // 'benchmarks' | 'discover' | 'upselling' | 'objections' | 'closing' | 'followup' | 'aicoaching' | 'kpis'
  const [clientName, setClientName] = useState('Rohan Sharma');
  const [copiedId, setCopiedId] = useState(null);

  const subTabs = [
    { id: 'benchmarks', label: 'Benchmarks & Market Forces', icon: TrendingUp, badge: 'Real Data' },
    { id: 'discover', label: 'DISCOVER Needs Analysis', icon: Compass, badge: '8 Steps' },
    { id: 'upselling', label: 'Upselling & When NOT to Upsell', icon: Layers, badge: 'Revenue Lift' },
    { id: 'objections', label: 'Objection Handling', icon: MessageSquare, badge: 'Price & Safety' },
    { id: 'closing', label: '6 Closing Techniques', icon: Target, badge: 'Action Scripts' },
    { id: 'followup', label: 'Follow-Up & Quote Chasing', icon: Clock, badge: '24-72-7 Cadence' },
    { id: 'aicoaching', label: 'AI Coaching & Hard Limits', icon: Bot, badge: 'Realistic Balance' },
    { id: 'kpis', label: '90-Day Roadmap & KPIs', icon: BarChart3, badge: 'Career Metrics' }
  ];

  const handleCopy = (text, id) => {
    const formatted = text.replace(/\[Client Name\]/g, clientName || 'Guest');
    navigator.clipboard.writeText(formatted);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <Target className="w-3.5 h-3.5" /> High-Performance Sales Academy
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <TrendingUp className="w-3.5 h-3.5" /> 25% - 35% Conversion Benchmark
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Compass className="w-3.5 h-3.5" /> The DISCOVER Framework
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Travel Sales Landscape & Consultative Closing Mastery
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            In an era of online travel agencies (OTAs) and abundant information, competing on price alone tends to erode margins. 
            Top-earning travel advisors master <strong>deep needs analysis</strong>, <strong>value framing</strong>, and <strong>empathetic closing</strong> — 
            turning inbound inquiries into lifelong holiday clients.
          </p>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Conversion Target</span>
              <span className="text-xl font-bold text-emerald-400">25% - 35%</span>
              <span className="text-[11px] text-slate-500 block">ASTA & Phocuswright</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Speed-to-Lead Lift</span>
              <span className="text-xl font-bold text-cyan-400">391% Under 5m</span>
              <span className="text-[11px] text-slate-500 block">Harvard Business Review</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Upsell Attach Rate</span>
              <span className="text-xl font-bold text-amber-400">+18% to +22%</span>
              <span className="text-[11px] text-slate-500 block">Sabre & Amadeus</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Consultative Retention</span>
              <span className="text-xl font-bold text-purple-400">42% Repeat</span>
              <span className="text-[11px] text-slate-500 block">Bain & Company</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Navigation */}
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
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-400'}`} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                isActive ? 'bg-blue-900 text-blue-200' : 'bg-slate-800 text-slate-400'
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: BENCHMARKS & FORCES */}
      {activeSubTab === 'benchmarks' && (
        <div className="space-y-6">
          {/* 4 Real-World Verified Benchmarks */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Verified Industry Benchmarks & Research Evidence
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {industryBenchmarks.map(bm => (
                <div key={bm.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                        {bm.metric}
                      </span>
                    </div>
                    <span className="text-[11px] text-blue-400 font-bold block mb-2">{bm.source}</span>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {bm.benchmarkComparison}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 italic">
                    💡 {bm.keyTakeaway}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Forces Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-2">6 Market Forces Shaping Modern Travel Sales</h3>
            <p className="text-xs text-slate-400 mb-6">
              Why traditional order-taking fails and how modern consultative selling wins.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {salesLandscapeForces.map((f, i) => (
                <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                  <span className="font-bold text-amber-400 block text-sm mb-1">{f.force}</span>
                  <p className="text-slate-300 leading-relaxed">{f.impact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Impact Tiers */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-2">Advisor Skill Progression & Revenue Impact</h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-950">
                    <th className="py-2.5 px-3 font-semibold">Skill Level</th>
                    <th className="py-2.5 px-3 font-semibold">Typical Sales Pattern</th>
                    <th className="py-2.5 px-3 font-semibold">Revenue Potential</th>
                    <th className="py-2.5 px-3 font-semibold">Avg Conversion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {revenueImpactLevels.map((lvl, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30">
                      <td className="py-3 px-3 font-bold text-white">{lvl.level}</td>
                      <td className="py-3 px-3 text-slate-300">{lvl.pattern}</td>
                      <td className="py-3 px-3 font-bold text-emerald-400 font-mono">{lvl.revenuePotential}</td>
                      <td className="py-3 px-3 font-semibold text-blue-300 font-mono">{lvl.conversionAverage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DISCOVER FRAMEWORK */}
      {activeSubTab === 'discover' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Core Consultation Architecture
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">
                The DISCOVER Needs Analysis Framework
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                Consultative selling begins by understanding what the traveler genuinely desires before generating a cost sheet. 
                Follow these 8 structured questions on your initial discovery phone calls.
              </p>
            </div>

            <div className="space-y-4">
              {discoverFramework.map((item) => (
                <div key={item.letter} className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 hover:border-blue-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 font-black text-lg flex items-center justify-center shrink-0">
                      {item.letter}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                        {item.dimension}
                      </span>
                      <p className="text-sm font-semibold text-white mt-1 leading-snug">
                        "{item.question}"
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        🎯 <strong>Strategic Purpose:</strong> {item.purpose}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(item.question, `disc_${item.letter}`)}
                    className="self-end md:self-center shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
                  >
                    {copiedId === `disc_${item.letter}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === `disc_${item.letter}` ? 'Copied' : 'Copy Question'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UPSELLING & WHEN NOT TO UPSELL */}
      {activeSubTab === 'upselling' && (
        <div className="space-y-6">
          {/* Upselling Techniques */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Strategic Upselling & Value-Added Additions</h3>
            <p className="text-xs text-slate-400 mb-6">
              How to lift booking values by presenting natural, high-delight upgrades instead of aggressive pitching.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upsellingTechniques.map((tech, i) => (
                <div key={i} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base mb-1 text-emerald-300">{tech.technique}</h4>
                    <p className="text-xs text-slate-400 mb-2">{tech.application}</p>
                    <span className="text-xs font-semibold text-blue-400 block mb-3">📈 {tech.revenueImpact}</span>
                    <p className="text-xs text-slate-300 italic bg-slate-900 p-3 rounded-lg border border-slate-800/80">
                      {tech.script}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CRITICAL SAFETY BOX: WHEN NOT TO UPSELL */}
          <div className="bg-slate-950 border-2 border-rose-500/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0" />
              <h3 className="text-lg font-bold text-rose-400 uppercase tracking-wider">
                Crucial Safety Guide: When NOT to Upsell
              </h3>
            </div>
            <p className="text-xs text-slate-300 mb-6 max-w-3xl leading-relaxed">
              Greedy upselling damages customer relationships. In these 5 scenarios, attempting to upsell causes clients to lose trust or ghost entirely:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {whenNotToUpsellRules.map((rule, idx) => (
                <div key={idx} className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  <span className="font-bold text-white block mb-1 text-amber-300">{rule.scenario}</span>
                  <p className="text-slate-400 mb-2">{rule.reason}</p>
                  <p className="text-emerald-400 font-medium">✅ {rule.advisoryAction}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: OBJECTION HANDLING */}
      {activeSubTab === 'objections' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Master Objection Handling Matrix</h3>
            <p className="text-xs text-slate-400 mb-6">
              Convert hesitation into commitment by addressing the unstated fear behind the customer's objection.
            </p>

            <div className="space-y-4">
              {objectionHandlingMatrix.map((obj, i) => (
                <div key={i} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 justify-between">
                  <div className="md:w-1/3">
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">{obj.category}</span>
                    <h4 className="font-bold text-white text-sm mb-1">{obj.customerSays}</h4>
                    <span className="text-xs text-slate-400 italic">💭 What they mean: {obj.whatTheyMean}</span>
                  </div>

                  <div className="md:w-2/3 bg-slate-900 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-emerald-400 block mb-1">Recommended Consultative Approach:</strong>
                    {obj.agentApproach}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CLOSING TECHNIQUES */}
      {activeSubTab === 'closing' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">6 Consultative Closing Techniques</h3>
            <p className="text-xs text-slate-400 mb-6">
              Move discussions into confirmed bookings without ever appearing pushy or aggressive.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {closingTechniques.map((close, i) => (
                <div key={i} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base mb-1 text-cyan-300">{close.name}</h4>
                    <p className="text-xs text-slate-400 mb-2">{close.description}</p>
                    <span className="text-xs text-amber-400 font-medium block mb-3">🎯 Best Used: {close.bestUsedWhen}</span>
                    <p className="text-xs text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800 italic">
                      {close.script}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCopy(close.script, `close_${i}`)}
                    className="mt-4 flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg text-xs bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
                  >
                    {copiedId === `close_${i}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === `close_${i}` ? 'Copied Script' : 'Copy Script'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: FOLLOW-UP & QUOTE CHASING */}
      {activeSubTab === 'followup' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Systematic Conversion Discipline
                </span>
                <h3 className="text-xl font-bold text-white mt-2">
                  The 24-72-7 Follow-Up & Quote-Chasing Cadence
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Over 60% of bookings are won during follow-up. Use this polite, structured cadence to convert inquiries.
                </p>
              </div>

              {/* Personalization */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 whitespace-nowrap">Client:</span>
                <input 
                  type="text" 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white w-36"
                />
              </div>
            </div>

            <div className="space-y-6">
              {followUpCadence.map((step, idx) => {
                const personalizedScript = step.script.replace(/\[Client Name\]/g, clientName || 'Guest');
                return (
                  <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between gap-4">
                    <div className="md:w-1/3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <h4 className="font-bold text-white text-sm">{step.stage}</h4>
                      </div>
                      <span className="text-xs text-emerald-400 font-mono block mb-1">⏱️ Timing: {step.timing}</span>
                      <span className="text-xs text-slate-400 block mb-1">📱 Channel: {step.channel}</span>
                      <p className="text-xs text-amber-300/90 mt-1">🎯 Goal: {step.goal}</p>
                    </div>

                    <div className="md:w-2/3 flex flex-col justify-between">
                      <pre className="text-xs text-slate-300 bg-slate-900 p-3 rounded-xl border border-slate-800/80 whitespace-pre-wrap font-sans leading-relaxed">
                        {personalizedScript}
                      </pre>
                      <button
                        onClick={() => handleCopy(personalizedScript, `fup_${idx}`)}
                        className="self-end mt-2 flex items-center gap-1.5 px-3 py-1 rounded text-xs bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                      >
                        {copiedId === `fup_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === `fup_${idx}` ? 'Copied' : 'Copy Message'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: AI COACHING & OPERATIONAL LIMITS */}
      {activeSubTab === 'aicoaching' && (
        <div className="space-y-6">
          {/* Comparison Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Developing Sales Skills with AI: Traditional vs AI-Assisted</h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-950">
                    <th className="py-2.5 px-3 font-semibold">Training Dimension</th>
                    <th className="py-2.5 px-3 font-semibold text-rose-400">Traditional Sales Workshop</th>
                    <th className="py-2.5 px-3 font-semibold text-emerald-400">AI-Powered Coaching Simulation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {aiCoachingLandscape.traditionalVsAI.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-800/30">
                      <td className="py-3 px-3 font-bold text-white">{row.parameter}</td>
                      <td className="py-3 px-3 text-slate-400">{row.traditional}</td>
                      <td className="py-3 px-3 text-emerald-300 font-medium">{row.aiAssisted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CRITICAL REALITY BOX: HARD OPERATIONAL LIMITS OF AI */}
          <div className="bg-slate-950 border-2 border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-lg font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              Balanced Reality: The 4 Hard Operational Limits of AI
            </h3>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed max-w-3xl">
              While AI provides outstanding 24/7 roleplay practice and pitch scoring, human travel advisors must understand where AI stops and human expertise is irreplaceable:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {aiCoachingLandscape.criticalOperationalLimits.map((lim, idx) => (
                <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <span className="font-bold text-rose-400 block mb-1 text-sm">{lim.limit}</span>
                  <p className="text-slate-300 leading-relaxed">{lim.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: 90-DAY PERFORMANCE ROADMAP & KPIS */}
      {activeSubTab === 'kpis' && (
        <div className="space-y-6">
          {/* KPIs */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2">Essential Travel Sales Performance KPIs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs mt-4">
              {salesPerformanceManagement.kpis.map((kpi, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="font-bold text-white text-sm block mb-1">{kpi.kpi}</span>
                  <span className="text-slate-400 block text-[11px] mb-2">{kpi.formula}</span>
                  <span className="text-emerald-400 font-bold font-mono">Target: {kpi.target}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 90-Day Progression Plan */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-4">The 90-Day Advisor Progression Plan</h3>
            <div className="space-y-4">
              {salesPerformanceManagement.ninetyDayRoadmap.map((phase, i) => (
                <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <h4 className="font-bold text-amber-400 text-sm">{phase.phase}</h4>
                    <p className="text-slate-300 mt-0.5">{phase.focus}</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-indigo-950 text-indigo-300 border border-indigo-900 shrink-0 font-semibold">
                    🎯 {phase.milestone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
