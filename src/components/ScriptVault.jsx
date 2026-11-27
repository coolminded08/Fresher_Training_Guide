import React, { useState } from 'react';
import { whatsappScripts, objectionScripts, emailTemplates } from '../data/scriptsData';
import { MessageSquareQuote, Copy, CheckCircle2, ShieldCheck, Mail, Sparkles, MessageCircle, HelpCircle } from 'lucide-react';

export const ScriptVault = () => {
  const [activeTab, setActiveTab] = useState('whatsapp'); // 'whatsapp', 'objections', 'email'
  const [copiedId, setCopiedId] = useState(null);

  // Dynamic variables for live script personalization
  const [clientName, setClientName] = useState('Vikram');
  const [agentName, setAgentName] = useState('Rahul');
  const [companyName, setCompanyName] = useState('Paradise Journeys');
  const [quoteAmount, setQuoteAmount] = useState('24,999');

  const replaceVariables = (text) => {
    return text
      .replace(/\[Client Name\]/g, clientName || '[Client Name]')
      .replace(/\[Your Name\]/g, agentName || '[Your Name]')
      .replace(/\[Company Name\]/g, companyName || '[Company Name]')
      .replace(/24,999/g, quoteAmount || '24,999');
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(replaceVariables(text));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <MessageSquareQuote className="w-3.5 h-3.5" /> High-Converting Sales Communication Bible
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            WhatsApp Pitches, Objection Handling & Email Quotes
          </h2>
          <p className="text-xs text-slate-400">
            Personalize client and pricing variables below to instantly customize battle-tested WhatsApp scripts, objection replies, and formal email quotations.
          </p>
        </div>
      </div>

      {/* Dynamic Personalization Toolbar */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Live Script Personalizer (Auto-fills in all templates)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-[11px] text-slate-400 font-semibold block mb-1">
              Client Name:
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 font-semibold block mb-1">
              Your Name (Advisor):
            </label>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 font-semibold block mb-1">
              Agency Name:
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 font-semibold block mb-1">
              Per Pax Quote (₹):
            </label>
            <input
              type="text"
              value={quoteAmount}
              onChange={(e) => setQuoteAmount(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-amber-400 font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'whatsapp'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Scripts ({whatsappScripts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('objections')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'objections'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Objection Handling ({objectionScripts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('email')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'email'
              ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Email Proposals ({emailTemplates.length})</span>
        </button>
      </div>

      {/* Tab 1: WhatsApp Scripts */}
      {activeTab === 'whatsapp' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whatsappScripts.map((script) => (
            <div
              key={script.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {script.stage}
                  </span>
                  <span className="text-xs font-semibold text-white">{script.title}</span>
                </div>
                <div className="bg-slate-900/90 rounded-xl p-3.5 mt-3 border border-slate-800 font-sans text-xs text-slate-200 whitespace-pre-line leading-relaxed max-h-80 overflow-y-auto">
                  {replaceVariables(script.content)}
                </div>
              </div>

              <button
                onClick={() => handleCopy(script.id, script.content)}
                className="w-full mt-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                {copiedId === script.id ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                <span>{copiedId === script.id ? 'Script Copied to Clipboard!' : 'Copy WhatsApp Message'}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Objection Handling */}
      {activeTab === 'objections' && (
        <div className="space-y-4">
          {objectionScripts.map((obj) => (
            <div
              key={obj.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Objection: "{obj.objection}"
                </h4>
                <button
                  onClick={() => handleCopy(obj.id, obj.pitch)}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer border border-slate-700"
                >
                  {copiedId === obj.id ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === obj.id ? 'Copied!' : 'Copy Script'}</span>
                </button>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                {replaceVariables(obj.pitch)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Formal Email Templates */}
      {activeTab === 'email' && (
        <div className="space-y-4">
          {emailTemplates.map((email) => (
            <div
              key={email.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-700">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                    High Conversion Email Template
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">{email.title}</h4>
                </div>
                <button
                  onClick={() => handleCopy(email.id, email.body)}
                  className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
                >
                  {copiedId === email.id ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedId === email.id ? 'Email Copied!' : 'Copy Email Body'}</span>
                </button>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700/50 text-xs">
                <span className="text-slate-400 font-semibold block">Suggested Subject Line:</span>
                <span className="text-amber-300 font-mono mt-0.5 block">
                  {replaceVariables(email.subject)}
                </span>
              </div>

              <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-line leading-relaxed max-h-96 overflow-y-auto">
                {replaceVariables(email.body)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
