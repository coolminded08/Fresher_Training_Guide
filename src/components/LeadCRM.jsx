import React, { useState } from 'react';
import { Users, Plus, Download, Filter, Phone, Mail, MapPin, Calendar, CheckCircle2, AlertCircle, TrendingUp, Clock, Copy, Send } from 'lucide-react';

const initialLeads = [
  {
    id: 'NST-0001',
    date: '2024-10-01',
    name: 'Amit Sharma',
    phone: '+91 98201 12345',
    email: 'amit.sharma@example.com',
    city: 'Mumbai',
    pax: 2,
    month: 'December',
    duration: '5N/6D',
    hotelTier: '3-Star Deluxe',
    cab: 'Sedan',
    quote: 52000,
    status: 'Won',
    followup: '2024-10-05',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Token ₹15,000 received. Honeymoon couple. Flower bed decoration requested on Dal Lake Houseboat.'
  },
  {
    id: 'NST-0002',
    date: '2024-10-02',
    name: 'Priya Patel',
    phone: '+91 98795 67890',
    email: 'priya.patel@example.com',
    city: 'Ahmedabad',
    pax: 4,
    month: 'January',
    duration: '6N/7D',
    hotelTier: '4-Star Premium',
    cab: 'Innova Crysta',
    quote: 118000,
    status: 'Negotiation',
    followup: '2024-10-06',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Family with senior citizens. Demanded ground-floor rooms with heating and wheelchair assistance.'
  },
  {
    id: 'NST-0003',
    date: '2024-10-03',
    name: 'Rohan Deshmukh',
    phone: '+91 99220 34567',
    email: 'rohan.d@example.com',
    city: 'Pune',
    pax: 2,
    month: 'November',
    duration: '4N/5D',
    hotelTier: '3-Star Deluxe',
    cab: 'Sedan',
    quote: 44000,
    status: 'Proposal Sent',
    followup: '2024-10-05',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Sent quote on WhatsApp. Followed up on Day 2. Checking with wife.'
  },
  {
    id: 'NST-0004',
    date: '2024-10-03',
    name: 'Vikas Gupta',
    phone: '+91 98111 89012',
    email: 'vikas.gupta@example.com',
    city: 'Delhi',
    pax: 6,
    month: 'December',
    duration: '5N/6D',
    hotelTier: '3-Star Deluxe',
    cab: 'Innova',
    quote: 135000,
    status: 'Contacted',
    followup: '2024-10-04',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Called within 5 mins. Wants Vaishno Devi (Katra) + Srinagar combo. Customizing plan.'
  },
  {
    id: 'NST-0005',
    date: '2024-10-04',
    name: 'Suresh Menon',
    phone: '+91 94470 56789',
    email: 'suresh.m@example.com',
    city: 'Kochi',
    pax: 2,
    month: 'March',
    duration: '5N/6D',
    hotelTier: '5-Star Luxury',
    cab: 'Innova Crysta',
    quote: 142000,
    status: 'New',
    followup: '2024-10-04',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Inquired for Tulip season. High-end client interested in The Khyber or Vivanta.'
  },
  {
    id: 'NST-0006',
    date: '2024-10-04',
    name: 'Kavita Rao',
    phone: '+91 98450 23456',
    email: 'kavita.rao@example.com',
    city: 'Bengaluru',
    pax: 3,
    month: 'December',
    duration: '5N/6D',
    hotelTier: '3-Star Deluxe',
    cab: 'Sedan',
    quote: 69000,
    status: 'Follow Up',
    followup: '2024-10-06',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Sent Gondola booking tutorial. Waiting for flight tickets to be finalized.'
  },
  {
    id: 'NST-0007',
    date: '2024-10-04',
    name: 'Manish Agarwal',
    phone: '+91 93300 78901',
    email: 'manish.a@example.com',
    city: 'Kolkata',
    pax: 5,
    month: 'April',
    duration: '6N/7D',
    hotelTier: '3-Star Deluxe',
    cab: 'Innova',
    quote: 125000,
    status: 'Lost',
    followup: '2024-10-05',
    assignedTo: 'Northern Shoveller Rep',
    notes: 'Postponed trip due to school board exams. Marked for re-engagement in May.'
  }
];

export const LeadCRM = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedDsr, setCopiedDsr] = useState(false);

  // New Lead Form State
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    city: '',
    pax: 2,
    month: 'December',
    duration: '5N/6D',
    hotelTier: '3-Star Deluxe',
    quote: 50000,
    notes: ''
  });

  const statuses = ['All', 'New', 'Contacted', 'Proposal Sent', 'Follow Up', 'Negotiation', 'Won', 'Lost'];

  const filteredLeads = leads.filter((lead) =>
    filterStatus === 'All' ? true : lead.status === filterStatus
  );

  // KPIs
  const totalLeads = leads.length;
  const wonLeads = leads.filter((l) => l.status === 'Won');
  const wonCount = wonLeads.length;
  const wonValue = wonLeads.reduce((acc, l) => acc + l.quote, 0);
  const conversionRate = totalLeads > 0 ? ((wonCount / totalLeads) * 100).toFixed(1) : 0;
  const pipelineValue = leads
    .filter((l) => ['Proposal Sent', 'Follow Up', 'Negotiation'].includes(l.status))
    .reduce((acc, l) => acc + l.quote, 0);

  // Status Updater
  const updateStatus = (id, newStatus) => {
    setLeads(leads.map((l) => (l.id === id ? { ...l, status: newStatus } : l)));
  };

  // Add Lead
  const handleAddLead = (e) => {
    e.preventDefault();
    if (!newLead.name || !newLead.phone) return;

    const created = {
      id: `NST-${1000 + leads.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      name: newLead.name,
      phone: newLead.phone,
      email: `${newLead.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
      city: newLead.city || 'Delhi',
      pax: parseInt(newLead.pax) || 2,
      month: newLead.month,
      duration: newLead.duration,
      hotelTier: newLead.hotelTier,
      cab: 'Sedan',
      quote: parseInt(newLead.quote) || 50000,
      status: 'New',
      followup: new Date().toISOString().split('T')[0],
      assignedTo: 'Northern Shoveller Advisor',
      notes: newLead.notes || 'Inbound inquiry captured.'
    };

    setLeads([created, ...leads]);
    setShowAddModal(false);
    setNewLead({
      name: '',
      phone: '',
      city: '',
      pax: 2,
      month: 'December',
      duration: '5N/6D',
      hotelTier: '3-Star Deluxe',
      quote: 50000,
      notes: ''
    });
  };

  // Export to CSV for Excel
  const exportToCSV = () => {
    const headers = [
      'Booking_ID',
      'Date_Received',
      'Client_Name',
      'Phone_Number',
      'Email',
      'Origin_City',
      'Pax',
      'Travel_Month',
      'Duration',
      'Hotel_Category',
      'Quote_Amount',
      'Status',
      'Next_Followup_Date',
      'Assigned_To',
      'Notes'
    ];

    const rows = leads.map((l) => [
      l.id,
      l.date,
      `"${l.name}"`,
      `"${l.phone}"`,
      l.email,
      `"${l.city}"`,
      l.pax,
      l.month,
      l.duration,
      `"${l.hotelTier}"`,
      l.quote,
      l.status,
      l.followup,
      `"${l.assignedTo}"`,
      `"${l.notes.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Northern_Shoveller_Lead_Tracker_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Copy DSR report to clipboard
  const copyDSR = () => {
    const dsrText = `==================================================
NORTHERN SHOVELLER TOUR AND TRAVELS
DAILY SALES REPORT (DSR)
Date: ${new Date().toLocaleDateString('en-IN')}
Trip Advisor: Sales Specialist | Team Leader Desk
==================================================
1. Total Inquiries in Pipeline:  ${totalLeads}
2. Formal Proposals Sent:        ${leads.filter((l) => l.status === 'Proposal Sent').length}
3. Follow-ups Done Today:        ${leads.filter((l) => l.status === 'Follow Up').length}
4. Active Negotiation Pipeline:  Rs. ${pipelineValue.toLocaleString('en-IN')}
5. Bookings Confirmed (Won):     ${wonCount} (Rs. ${wonValue.toLocaleString('en-IN')})
6. Lead Conversion Efficiency:   ${conversionRate}%
==================================================
Top File Status:
"NST-0002 (Priya Patel, 4 Pax, Innova Crysta) in active negotiation. Expecting advance token tomorrow."`;

    navigator.clipboard.writeText(dsrText);
    setCopiedDsr(true);
    setTimeout(() => setCopiedDsr(false), 2500);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Won':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Lost':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'Negotiation':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Proposal Sent':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
      case 'Follow Up':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Contacted':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-2">
            <Users className="w-3.5 h-3.5" /> Chapter 9: Daily Operations & CRM Lead Tracker
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Northern Shoveller Lead Pipeline & Daily Sales Report (DSR)
          </h2>
          <p className="text-xs text-slate-400">
            Track inquiries through the 7-stage booking life-cycle with official NST booking IDs, manage follow-up cadences, and export directly to Microsoft Excel / CSV.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-amber-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add Inbound Lead</span>
          </button>
          <button
            onClick={copyDSR}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer"
          >
            {copiedDsr ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedDsr ? 'DSR Copied!' : 'Copy Daily DSR'}</span>
          </button>
          <button
            onClick={exportToCSV}
            className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer border border-slate-700"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export to Excel</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Active Leads in Funnel
          </span>
          <div className="text-2xl font-black text-white">{totalLeads}</div>
          <span className="text-[10px] text-sky-400">Total inquiries captured</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Hot Pipeline Value
          </span>
          <div className="text-2xl font-black text-amber-400">
            ₹{pipelineValue.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-amber-300">Under proposal & negotiation</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Confirmed Bookings (Won)
          </span>
          <div className="text-2xl font-black text-emerald-400">
            {wonCount} <span className="text-sm font-semibold text-slate-400">Files</span>
          </div>
          <span className="text-[10px] text-emerald-300">₹{wonValue.toLocaleString('en-IN')} revenue confirmed</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Conversion Rate
          </span>
          <div className="text-2xl font-black text-white">{conversionRate}%</div>
          <span className="text-[10px] text-purple-400">Lead-to-booking efficiency</span>
        </div>
      </div>

      {/* Lead Status Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-1 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Stage:
        </span>
        {statuses.map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filterStatus === st
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {st} {st !== 'All' && `(${leads.filter((l) => l.status === st).length})`}
          </button>
        ))}
      </div>

      {/* Leads Table */}
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-800/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-700 text-[11px]">
                <th className="py-3 px-4">Booking ID & Date</th>
                <th className="py-3 px-4">Client Details</th>
                <th className="py-3 px-4">Travel Plan</th>
                <th className="py-3 px-4">Quote (₹)</th>
                <th className="py-3 px-4">Lead Stage</th>
                <th className="py-3 px-4">Follow-up & Notes</th>
                <th className="py-3 px-4 text-right">Quick Stage Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                  {/* Lead ID & Date */}
                  <td className="py-3.5 px-4 font-mono">
                    <span className="text-amber-400 font-bold block">{lead.id}</span>
                    <span className="text-[10px] text-slate-400">{lead.date}</span>
                  </td>

                  {/* Client Details */}
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-white text-sm">{lead.name}</div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-emerald-400" /> {lead.phone}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-sky-400" /> {lead.city}
                      </span>
                    </div>
                  </td>

                  {/* Travel Plan */}
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-200 block">
                      {lead.duration} • {lead.pax} Adults
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      🗓️ {lead.month} | {lead.hotelTier}
                    </span>
                  </td>

                  {/* Quote */}
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-white text-sm">
                      ₹{lead.quote.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      (₹{(lead.quote / lead.pax).toFixed(0)}/pax)
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold border ${getStatusBadge(
                        lead.status
                      )}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  {/* Follow-up & Notes */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="flex items-center gap-1 text-[11px] text-amber-300 font-medium">
                      <Clock className="w-3 h-3" /> Due: {lead.followup}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 italic">
                      "{lead.notes}"
                    </p>
                  </td>

                  {/* Quick Status Dropdown */}
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white font-medium focus:outline-none focus:border-amber-400 cursor-pointer"
                    >
                      {statuses
                        .filter((s) => s !== 'All')
                        .map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full max-h-[90vh] mobile-scroll-y p-5 sm:p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-400" /> Log New Northern Shoveller Lead
            </h3>

            <form onSubmit={handleAddLead} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-medium block mb-1">Client Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Malhotra"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Phone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98..."
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Origin City</label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai, Delhi"
                    value={newLead.city}
                    onChange={(e) => setNewLead({ ...newLead, city: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Adults (Pax)</label>
                  <input
                    type="number"
                    min="1"
                    value={newLead.pax}
                    onChange={(e) => setNewLead({ ...newLead, pax: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Duration</label>
                  <select
                    value={newLead.duration}
                    onChange={(e) => setNewLead({ ...newLead, duration: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-2 text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="3N/4D">3N/4D</option>
                    <option value="4N/5D">4N/5D</option>
                    <option value="5N/6D">5N/6D</option>
                    <option value="6N/7D">6N/7D</option>
                    <option value="7N/8D">7N/8D</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Quote (₹)</label>
                  <input
                    type="number"
                    value={newLead.quote}
                    onChange={(e) => setNewLead({ ...newLead, quote: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-medium block mb-1">Requirement Notes</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Honeymoon couple, wants private shikara and candlelight dinner..."
                  value={newLead.notes}
                  onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
