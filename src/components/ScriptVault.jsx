import React, { useState } from 'react';
import { whatsappScripts, objectionScripts, emailTemplates } from '../data/scriptsData';
import { MessageSquareQuote, Copy, CheckCircle2, ShieldCheck, Mail, Sparkles, MessageCircle, HelpCircle } from 'lucide-react';

export const ScriptVault = () => {
  const [activeTab, setActiveTab] = useState('whatsapp'); // 'whatsapp', 'objections', 'email'
  const [copiedId, setCopiedId] = useState(null);

  // Dynamic variables for live script personalization with Northern Shoveller defaults
  const [clientName, setClientName] = useState('Sharma');
  const [agentName, setAgentName] = useState('Rahul');
  const [companyName, setCompanyName] = useState('Northern Shoveller Tour and Travels');
  const [quoteAmount, setQuoteAmount] = useState('28,369');
  const [bookingId, setBookingId] = useState('NST-1042');

  const replaceVariables = (text) => {
    return text
      .replace(/\[Client Name\]/g, clientName || '[Client Name]')
      .replace(/\[Last Name\]/g, clientName || '[Last Name]')
      .replace(/\[First name\]/g, clientName || '[First name]')
      .replace(/\[Name\]/g, clientName || '[Name]')
      .replace(/\[Your Name\]/g, agentName || '[Your Name]')
      .replace(/\[Your name\]/g, agentName || '[Your name]')
      .replace(/\[Company Name\]/g, companyName || '[Company Name]')
      .replace(/Northern Shoveller Tour and Travels/g, companyName)
      .replace(/\[NST-0000\]/g, bookingId || '[NST-0000]')
      .replace(/\[NST-XXXX\]/g, bookingId || '[NST-XXXX]')
      .replace(/\[JK-XXXX\]/g, bookingId || '[NST-XXXX]')
      .replace(/24,999/g, quoteAmount || '28,369');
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
            <MessageSquareQuote className="w-3.5 h-3.5" /> Chapter 7 & 8: Communication & Objection Bible
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Northern Shoveller Calling Scripts, WhatsApp & Email Templates
          </h2>
          <p className="text-xs text-slate-400">
            Pre-loaded with official Northern Shoveller confirmation formats (NST Booking IDs, formal/informal emails, 6 WhatsApp touchpoints, and tough objection handling).
          </p>
        </div>
      </div>

      {/* Dynamic Personalization Toolbar */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Live Template Personalizer (Updates all WhatsApp & Email scripts)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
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
              Company Name:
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
              Booking ID:
            </label>
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-emerald-400 font-mono font-bold focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 font-semibold block mb-1">
              Quoted Per Pax (₹):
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
          <span>Objection Handling & Calling Tips</span>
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
          <span>Formal & Informal Email Proposals</span>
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

      {/* Tab 2: Objection Handling & Calling Protocols */}
      {activeTab === 'objections' && (
        <div className="space-y-4">
          <div className="bg-slate-800/60 p-4 rounded-xl border border-amber-500/30 text-xs text-slate-300 space-y-1.5">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Northern Shoveller 5-Step Call Architecture
            </h4>
            <p>1. <strong>Greet:</strong> "Good morning, this is [Name] from Northern Shoveller Tour and Travels."</p>
            <p>2. <strong>Confirm:</strong> "Am I speaking with Mr. Sharma? Is this a good time for two minutes?"</p>
            <p>3. <strong>Understand:</strong> Ask BANT (Budget, Authority, Need, Timeline). Listen more than you speak.</p>
            <p>4. <strong>Suggest:</strong> Offer one or two tailored options (e.g. 5N/6D Classic or 4N/5D).</p>
            <p>5. <strong>Close:</strong> "I will send the itinerary on WhatsApp right now. May I call you tomorrow at 11 AM?"</p>
          </div>

          <div className="space-y-3">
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
        </div>
      )}

      {/* Tab 3: Formal & Informal Email Templates */}
      {activeTab === 'email' && (
        <div className="space-y-5">
          {/* Formal Email */}
          <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-700">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                  Sample 1: Formal Booking Confirmation Email
                </span>
                <h4 className="text-base font-bold text-white mt-1">
                  Official Confirmation with Inclusions, Balance Due & Vouchers
                </h4>
              </div>
              <button
                onClick={() =>
                  handleCopy(
                    'formal_email',
                    `Subject: Booking Confirmation: Kashmir Tour Package (Booking ID: [NST-0000]) | [Travel dates]\nTo: [customer email]\n\nDear Mr./Ms. [Last Name],\n\nGreetings from Northern Shoveller Tour and Travels.\n\nWe are pleased to confirm your booking for the Kashmir tour package. Please find the details below.\n\nBooking ID: [NST-0000]\nLead guest: [Full name as on ID]\nTravellers: 2 adults\nTravel dates: [arrival date] to [departure date] (5 nights and 6 days)\nItinerary: Srinagar / Sonamarg / Gulmarg / Pahalgam as per the attached day-by-day plan\nHotels: 3-Star Deluxe Verified Stays, MAP Plan (Breakfast + Dinner)\nTransport: Dedicated Private Sedan (Dzire/Etios) for airport transfers and sightseeing as per itinerary\nInclusions: Accommodation on MAP plan, 1-Hour Dal Lake Shikara ride, dedicated vehicle, fuel, driver DA, tolls, parking, and 24x7 ground support\nExclusions: Flights, Gulmarg Gondola tickets, local union cabs (Pahalgam/Sonamarg), personal expenses, 5% GST\nTotal package cost: Rs. [amount]\nAmount received: Rs. 15,000/- advance on [date]\nBalance: Rs. [amount - 15000], payable before arrival\n\nCancellation and refund: As per the company policy attached with this email.\nDocuments required: A valid government photo ID for every guest, to be shown at hotel check-in.\n\nHotel vouchers and driver contact details will be shared 2 days before arrival.\n\nThank you for choosing Northern Shoveller Tour and Travels. We look forward to hosting you in Kashmir.\n\nWarm regards,\n[Your Name], Trip Advisor\nNorthern Shoveller Tour and Travels`
                  )
                }
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
              >
                {copiedId === 'formal_email' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedId === 'formal_email' ? 'Formal Email Copied!' : 'Copy Formal Email'}</span>
              </button>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700/50 text-xs">
              <span className="text-slate-400 font-semibold block">Subject Line:</span>
              <span className="text-amber-300 font-mono mt-0.5 block">
                Booking Confirmation: Kashmir Tour Package (Booking ID: {bookingId}) | {companyName}
              </span>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-line leading-relaxed">
              {replaceVariables(`Dear Mr./Ms. [Last Name],

Greetings from Northern Shoveller Tour and Travels.

We are pleased to confirm your booking for the Kashmir tour package. Please find the details below.

Booking ID: [NST-0000]
Lead guest: [Client Name]
Travellers: 2 Adults
Travel dates: [Arrival Date] to [Departure Date] (5 Nights and 6 Days)
Itinerary: Srinagar / Sonamarg / Gulmarg / Pahalgam as per the attached day-by-day plan
Hotels: 3-Star Deluxe Verified Stays, MAP Plan (Breakfast + Dinner)
Transport: Dedicated Private Sedan (Dzire/Etios) for airport transfers and sightseeing as per itinerary
Inclusions: Accommodation on MAP plan, 1-Hour Dal Lake Shikara ride, dedicated vehicle, fuel, driver DA, tolls, parking, and 24x7 ground support
Exclusions: Flights, Gulmarg Gondola tickets, local union cabs (Pahalgam/Sonamarg), personal expenses, 5% GST
Total package cost: Rs. 24,999/- per person (Rs. 49,998/- total)
Amount received: Rs. 15,000/- advance on [date]
Balance: Rs. 34,998/-, payable before arrival

Cancellation and refund: As per terms attached with this email.
Documents required: A valid government photo ID for every guest, to be shown at hotel check-in.

Hotel vouchers and driver contact details will be shared 2 days before arrival.

Thank you for choosing Northern Shoveller Tour and Travels. We look forward to hosting you in Kashmir.

Warm regards,
[Your Name] | Trip Advisor
Northern Shoveller Tour and Travels`)}
            </div>
          </div>

          {/* Informal Friendly Email */}
          <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-700">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                  Sample 2: Informal / Friendly Confirmation Email
                </span>
                <h4 className="text-base font-bold text-white mt-1">
                  Warm, Personal Confirmation for Repeat or Casual Guests
                </h4>
              </div>
              <button
                onClick={() =>
                  handleCopy(
                    'informal_email',
                    `Subject: Your Kashmir trip is confirmed! 🏔️✨\n\nHi [First name],\n\nGreat news: your Kashmir trip is confirmed, and we are really happy to have you travelling with Northern Shoveller Tour and Travels!\n\nHere is the quick summary:\nDates: [arrival] to [departure]\nWhere you will go: Srinagar, Gulmarg, Pahalgam, Sonamarg\nWhere you will stay: Handpicked 3★ Deluxe Hotels + 1 Night Deluxe Dal Lake Houseboat\nYour cab: Dedicated Private Cab with chauffeur for the whole trip\nPaid so far: Rs. 15,000/- advance. Balance of Rs. [amount] is due before travel.\n\nI have attached the full itinerary. Please keep a photo ID for everyone handy, since hotels will ask for it at check-in. It can get cold in the evenings, so do pack warm layers.\n\nIf you want to change anything or have any questions, just reply here or message me on WhatsApp. I will send hotel vouchers a few days before you travel.\n\nLooking forward to making this a lovely trip for you!\n\nBest wishes,\n[Your Name]\nNorthern Shoveller Tour and Travels`
                  )
                }
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-emerald-600/20"
              >
                {copiedId === 'informal_email' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedId === 'informal_email' ? 'Informal Email Copied!' : 'Copy Friendly Email'}</span>
              </button>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-line leading-relaxed">
              {replaceVariables(`Hi [First name],

Great news: your Kashmir trip is confirmed, and we are really happy to have you travelling with Northern Shoveller Tour and Travels!

Here is the quick summary:
• Dates: [Arrival Date] to [Departure Date]
• Where you will go: Srinagar, Gulmarg, Pahalgam, Sonamarg
• Where you will stay: Handpicked 3★ Deluxe Hotels + 1 Night Deluxe Dal Lake Houseboat
• Your cab: Dedicated Private Cab with chauffeur for the whole trip
• Paid so far: Rs. 15,000/- advance. Balance is due before arrival.

I have attached the full itinerary. Please keep a photo ID for everyone handy, since hotels will ask for it at check-in. It can get cold in the evenings, so do pack warm layers!

If you want to change anything or have any questions, just reply here or message me on WhatsApp. I will send hotel vouchers a few days before you travel.

Looking forward to making this a lovely trip for you!

Best wishes,
[Your Name]
Northern Shoveller Tour and Travels`)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
