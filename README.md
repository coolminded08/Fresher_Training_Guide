# J&K Travel Sales Executive Operating System & Training Academy

> **The Definitive Handbook & Interactive Portal for Tour & Travel Sales Associates (Trip Advisors) selling Jammu & Kashmir Holiday Packages.**

---

## 🌟 What This Project Provides

This repository is an end-to-end operational operating system designed to train travel freshers into top-earning Trip Advisors and give sales teams ready-to-use tools on their desks:

1. **J&K Destination Encyclopedia (All 20 Districts):**
   * History & cultural roots (Sage Kashyapa, Emperor Jahangir, Lalitaditya, Wazwan, Kahwa, Pashmina, Saffron).
   * 4-Season Sales Pitch Matrix (Tulip spring, Summer meadows, Golden Chinar autumn, Snow winter).
   * Connectivity routes (SXR/IXJ flights, USBRL railway with Chenab Bridge, NH-44 tunnels, Mughal Road).
   * Complete breakdowns of Srinagar, Gulmarg, Tangmarg, Pahalgam, Sonamarg, Doodhpathri, Gurez Valley, Lolab, Bangus, Katra (Vaishno Devi), Patnitop, Jammu, and offbeat districts.
   * Crucial local taxi union regulations (Pahalgam ABC rule, Sonamarg Zero Point rule, Tangmarg winter snow chains).

2. **Automated Tour Costing & Pricing Engine:**
   * Dynamic mathematical calculator for 2 to 50 pax.
   * Star category rate matrices (Standard, 3★ Deluxe, 4★ Super Deluxe, 5★ Luxury, Houseboat).
   * Meal plans (EP, CP, MAP, AP) with net modifiers.
   * Vehicle classifications (Dzire/Etios sedan, Ertiga, Innova Crysta, Tempo Traveller).
   * Margin controls (Fixed ₹ margin per pax or % markup) + 5% GST calculation.
   * 1-Click "Copy Quote for WhatsApp" generator.

3. **High-Converting Itinerary Blueprints:**
   * 3N/4D Quick Kashmir Escape
   * 4N/5D Classic Kashmir Explorer
   * 5N/6D Jewels of Kashmir (Bestseller)
   * 6N/7D Grand Kashmir & Doodhpathri
   * 7N/8D Holy Vaishno Devi + Kashmir Combo
   * 5N/6D Offbeat Gurez Valley & Frontier Kashmir
   * Day-by-day distances, driving times, sightseeing, hotel vouchers, and inclusion/exclusion lists.

4. **Lead CRM Simulator & Excel Exporter:**
   * Complete lead lifecycle (`New`, `Contacted`, `Proposal Sent`, `Follow Up`, `Negotiation`, `Won`, `Lost`).
   * Speed-to-lead 5-minute rule & BANT qualification checklist.
   * Live KPI dashboard: Pipeline value, won revenue, conversion rate %.
   * **Direct Export to Microsoft Excel / CSV** button.
   * Built-in Daily Sales Report (DSR) WhatsApp compiler for Team Leads and Managers.

5. **Sales Scripts, Pitching & Communication Bible:**
   * Live personalization bar (type client name, quote amount, and scripts auto-populate).
   * 5-minute WhatsApp first touch script.
   * WhatsApp PDF quotation pitch.
   * Urgency & 24-hour hotel hold script.
   * Master objection handling matrix (*"Is Kashmir safe?"*, *"Competitor is cheaper"*, *"Why aren't Gondola tickets included?"*, *"Will there be snow?"*).
   * Formal corporate email proposal template.

6. **Career Architecture & Compensation Roadmap:**
   * 5-Step Career Ladder (Trainee -> Sales Executive -> Senior Specialist -> Team Leader -> Sales Manager).
   * Hour-by-hour daily timetable (09:30 AM to 07:00 PM).
   * Interactive Monthly Incentive & Take-Home Salary Calculator.

---

## 🚀 Quick Start Guide

### Launching the Interactive Web Portal
```bash
# 1. Install dependencies (already pre-installed)
npm install

# 2. Start the local development server
npm run dev
```
Open your browser at `http://localhost:5173` to interact with the full dashboard, live costing calculator, CRM simulator, and script generator.

---

## 📁 Repository Directory Structure

```
d:\Fresher Guide for Travel
├── src/
│   ├── components/
│   │   ├── Header.jsx             # Main navigation & brand badge
│   │   ├── DestinationWiki.jsx    # 20 Districts, 4-seasons, history & union rules
│   │   ├── CostingEngine.jsx      # Dynamic B2B/B2C tour costing calculator
│   │   ├── ItineraryBuilder.jsx   # Day-wise tour blueprints & copy tools
│   │   ├── LeadCRM.jsx            # Lead pipeline board, DSR & CSV exporter
│   │   ├── ScriptVault.jsx        # WhatsApp scripts, objection handling & emails
│   │   └── CareerRoadmap.jsx      # Designation ladder, timetable & salary calc
│   ├── data/
│   │   ├── districtsData.js       # Complete encyclopedic data for all 20 districts
│   │   ├── costingData.js         # Rate cards, vehicles, union costs & formulas
│   │   ├── itinerariesData.js     # Standard & custom tour plans
│   │   ├── scriptsData.js         # Battle-tested WhatsApp & Email templates
│   │   └── careerData.js          # Steps, KPIs, routine & compensation models
│   ├── App.jsx                    # Core layout
│   └── main.jsx
├── docs/                          # Comprehensive Printable Master Handbooks
│   ├── 01_JK_Destination_Master_Guide.md
│   ├── 02_Tour_Costing_Pricing_Handbook.md
│   ├── 03_CRM_Lead_Management_DSR_Guide.md
│   └── 04_Sales_Scripts_Email_WhatsApp_Bible.md
├── templates/
│   └── JK_Travel_Sales_Lead_Tracker_Template.csv  # Spreadsheet template for Excel/Google Sheets
├── package.json
└── vite.config.js
```
