# BeautyBliss — Luxury Beauty & Wellness Studio

> **Portfolio Showcase Project** built for **Sitely Digital Studio, Karachi**.  
> All services, PKR pricing, specialist profiles, and bookings are sample demonstration data.

BeautyBliss is a quiet-luxury, editorial-style appointment booking web application and studio operations dashboard for a fictional beauty and wellness sanctuary in Clifton Block 4, Karachi.

## Key Features

### Customer Experience (`/`)
- **Editorial Homepage**: Asymmetric hero, studio philosophy, featured rituals, specialist preview, sample client reviews, and live studio hours.
- **Services Catalog (`/services` & `/services/:slug`)**: Category filtering, live search, sorting, treatment detail pages, and qualified specialist matching.
- **Specialists Directory (`/staff`)**: Profiles with dynamic weekly schedule summaries and direct booking links.
- **5-Step Appointment Booking (`/book`)**: URL pre-selection (`?serviceId=...&staffId=...`), **"Any Available Specialist"** resolution, real-time slot calculation with buffer & conflict prevention, Pakistani mobile validation, and instant confirmation receipt.
- **Booking Lookup (`/lookup`)**: Case-insensitive reference + normalized Pakistani phone lookup with one-click demo sample presets and self-service cancellation.

### Admin Dashboard (`/admin`)
- **Executive Overview (`/admin`)**: Dynamic KPI cards (Today's Appointments, Upcoming, Completed, Sample PKR Revenue), Today's Schedule Feed, and Recent Activity.
- **Appointments Manager (`/admin/appointments`)**: Search, multi-facet filters, responsive table/cards, status updates, and Walk-In / Manual Booking modal.
- **Schedule Calendar (`/admin/schedule`)**: Date navigator with specialist day-column timeline (`10:00`–`20:00`) and click-to-book empty slots.
- **Services & Staff Managers (`/admin/services`, `/admin/staff`)**: Full CRUD, active/featured toggles, treatment assignments, and 7-day shift editors.
- **Studio Settings & Activity Log (`/admin/settings`, `/admin/logs`)**: Editable studio hours, slot intervals, buffer minutes, and full audit trail.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` + `Plus Jakarta Sans`)
- **Routing & Motion**: `react-router-dom`, `framer-motion`, `lucide-react`
- **State & Persistence**: React Context + `localStorage` abstraction (`src/services/storageService.ts`)

## Local Setup

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
