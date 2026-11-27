import React, { useState } from 'react';
import { careerHierarchy, dailyRoutine } from '../data/careerData';
import { TrendingUp, Clock, Award, DollarSign, Target, CheckCircle2, ShieldCheck, ChevronRight, Calculator, Sparkles } from 'lucide-react';

export const CareerRoadmap = () => {
  const [activeStep, setActiveStep] = useState(1);

  // Incentive Calculator State
  const [baseSalary, setBaseSalary] = useState(25000);
  const [closedFiles, setClosedFiles] = useState(6);
  const [incentivePerFile, setIncentivePerFile] = useState(1500);

  const totalIncentive = closedFiles * incentivePerFile;
  const totalMonthlyEarning = baseSalary + totalIncentive;

  const currentRole = careerHierarchy.find((r) => r.step === activeStep) || careerHierarchy[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <TrendingUp className="w-3.5 h-3.5" /> Career Architecture & Growth Path
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Designation Ladder, Daily Timetable & Salary Calculator
          </h2>
          <p className="text-xs text-slate-400">
            From Day 1 Fresher Trainee to Sales Manager — understand key responsibilities, daily work rhythms, KPIs, and monthly incentive earning potential.
          </p>
        </div>
      </div>

      {/* Career Ladder Stepper */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" /> 5-Stage Travel Sales Career Ladder
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {careerHierarchy.map((role) => {
            const isSelected = activeStep === role.step;
            return (
              <button
                key={role.step}
                onClick={() => setActiveStep(role.step)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                    : 'bg-slate-800/60 border-slate-700/70 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                    Step {role.step}
                  </span>
                  <span className="text-[10px] text-slate-400">{role.experience}</span>
                </div>
                <h4 className="text-xs font-bold text-white mt-1 line-clamp-2">{role.designation}</h4>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Role Detailed Card */}
      <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-700/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                Step {currentRole.step} Designation
              </span>
              <span className="text-xs text-slate-400">{currentRole.experience} Experience</span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">{currentRole.designation}</h3>
          </div>

          <div className="bg-slate-900 px-4 py-2 rounded-xl border border-amber-500/30 text-right">
            <span className="text-[10px] text-amber-400 uppercase font-bold block">
              Industry Salary Package
            </span>
            <span className="text-sm font-black text-white">{currentRole.salaryRange}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Responsibilities */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Target className="w-4 h-4 text-amber-400" /> Core Roles & Daily Responsibilities
            </h4>
            <ul className="space-y-2">
              {currentRole.coreResponsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-200">
                  <span className="text-amber-400 font-bold shrink-0 mt-0.5">▸</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* KPIs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Success Metrics & Monthly KPIs
            </h4>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2.5">
              {currentRole.kpis.map((kpi, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{kpi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hourly Daily Routine (09:30 AM to 07:00 PM) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" /> Daily Work Schedule of a High-Earning Trip Advisor
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dailyRoutine.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 border border-slate-700/70 rounded-xl p-4 space-y-2 hover:border-amber-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {item.time}
                </span>
                <span className="text-[10px] font-mono text-slate-400">Phase {idx + 1}</span>
              </div>
              <h4 className="text-xs font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{item.task}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Incentive & Take-Home Calculator */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
          <Calculator className="w-5 h-5 text-amber-400" /> Monthly Earning & Incentive Calculator
        </div>
        <p className="text-xs text-slate-300">
          In travel sales, fixed base salary is just the foundation. High-performing Trip Advisors double or triple their income through monthly conversion incentives!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1">
              Fixed Base Salary (₹/month):
            </label>
            <input
              type="number"
              value={baseSalary}
              onChange={(e) => setBaseSalary(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1">
              Target Bookings Closed This Month:
            </label>
            <input
              type="number"
              min="0"
              value={closedFiles}
              onChange={(e) => setClosedFiles(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1">
              Incentive Commission Per Booking (₹):
            </label>
            <input
              type="number"
              step="250"
              value={incentivePerFile}
              onChange={(e) => setIncentivePerFile(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-emerald-400 font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Calculation Result */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3">
          <div className="flex items-center gap-6 text-xs text-slate-300">
            <div>
              <span className="text-slate-400 block">Base Pay:</span>
              <span className="font-bold text-white text-sm">₹{baseSalary.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-slate-400 block">+ Incentive ({closedFiles} files):</span>
              <span className="font-bold text-emerald-400 text-sm">₹{totalIncentive.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider block">
              Estimated Monthly Take-Home Pay
            </span>
            <span className="text-2xl font-black text-white">
              ₹{totalMonthlyEarning.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
