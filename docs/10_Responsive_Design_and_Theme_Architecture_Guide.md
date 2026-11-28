# Northern Shoveller Travels — Responsive Design & Day/Night Theme Architecture Guide

## 1. Overview & Screen Support Matrix

The **Northern Shoveller Tour and Travels** Operating System is engineered with a multi-device, fluid responsive layout and an instant **Day (Light) / Night (Dark)** theme engine. It is optimized to perform smoothly at 60/120fps with zero layout glitches across all device viewports:

| Device Category | Screen Resolution | Target UX & Layout Adaptations |
| :--- | :--- | :--- |
| **Small Phones** | 320px – 414px (iPhone SE, 13/14/15, Galaxy S) | Compact header branding, slide-out categorized mobile drawer, swipeable quick-pill tabs, single-column stacked grids, touch-friendly min 44px buttons, floating scroll-to-top button. |
| **Large Phones & Phablets** | 414px – 639px (Pro Max, Plus, Pixel XL) | Two-column quick-stat cards, horizontal smooth touch-scrolling tables (`min-w-[620px]`), thumb-friendly action buttons. |
| **Tablets & iPads** | 768px – 1024px (iPad, iPad Pro, Galaxy Tab) | Dual-column layouts, top category pill filters, chevron-assisted horizontal nav, split-pane district and hospital directories. |
| **Laptops & Compact Monitors** | 1024px – 1440px (MacBook Air/Pro, Laptops) | 3-column feature grids, sticky glassmorphic header, full breadcrumb context, table hover row indicators. |
| **Large Desktops & Ultra-wides** | 1440px – 2560px+ (4K Monitors, iMac, Desktops) | Centered `max-w-7xl` container preventing awkward line lengths, high-density analytical dashboards, expansive timetable views. |

---

## 2. Day & Night Theme Architecture

### 2.1 Color Token Mapping
The theme engine operates with CSS custom properties remapped via the `.light` and `.dark` document classes:

```css
/* Night Mode (Default) */
--color-slate-950: #020617; /* Deep canvas */
--color-slate-900: #0f172a; /* Card surfaces */
--color-slate-800: #1e293b; /* Containers & hover */
--color-slate-100: #f1f5f9; /* Headings */

/* Day Mode (Light) */
--color-slate-950: #f8fafc; /* Crisp off-white canvas */
--color-slate-900: #ffffff; /* Pure white card surface with subtle shadow */
--color-slate-800: #f1f5f9; /* Soft grey secondary container */
--color-slate-700: #e2e8f0; /* Crisp divider borders */
--color-slate-100: #0f172a; /* Charcoal headings */
```

### 2.2 WCAG AAA Contrast Adaptation in Day Mode
To ensure high contrast and readability on white backgrounds:
- Glowing dark-mode badge colors automatically adapt:
  - `text-amber-400` -> `#b45309` (Amber-700)
  - `text-emerald-400` -> `#047857` (Emerald-700)
  - `text-cyan-400` -> `#0e7490` (Cyan-700)
  - `text-rose-400` -> `#be123c` (Rose-700)
- Solid buttons (`bg-emerald-600`, `bg-rose-600`, `bg-amber-500`) retain pure white text (`#ffffff`) for maximum legibility.

### 2.3 Persistence
- User selection is saved to `localStorage.setItem('nst_theme', 'light' | 'dark')`.
- Default fallback dynamically inspects `window.matchMedia('(prefers-color-scheme: light)')`.

---

## 3. Responsive Navigation Hub (16 Training Modules)

To prevent mobile users from having to scroll endlessly through 16 flat tabs, navigation is organized into 4 logical hubs:

1. **🗺️ Destinations & Routes**
   - History & Heritage (`history`)
   - Destination Guide (`wiki`)
   - Route & Distance Matrix (`matrix`)
   - Train & Vande Bharat (`trains`)
   - Weather & Packing (`packing`)
   - Food & Dining Guide (`food`)
2. **🚗 Stays & Fleet**
   - Cabs & Fleet Guide (`cabs`)
   - Hotels & Stays Directory (`hotels`)
3. **💼 Sales & Costing**
   - Costing Engine (`costing`)
   - Itinerary Plans (`itineraries`)
   - CRM & Lead Tracker (`crm`)
   - Sales Mastery & AI (`salesmastery`)
   - Sales Scripts Vault (`scripts`)
4. **🚨 Operations & Career**
   - Emergency SOS & AMS Directory (`emergency`)
   - Advisor FAQs (`faqs`)
   - Operations Checklists & DSR (`career`)

---

## 4. Mobile Table Scrolling & Touch Optimization

All tables (timetables, distance matrices, costing sheets, emergency helplines) feature:
- Native iOS/Android touch momentum (`-webkit-overflow-scrolling: touch`).
- Guaranteed min-width constraint (`min-width: 620px`) inside `.overflow-x-auto` to prevent column squishing on narrow viewports.
- Sticky table headers (`sticky top-0`) for seamless reading during vertical scrolls.
- Floating "Scroll to Top" button that smoothly appears when scrolling past 300px.
