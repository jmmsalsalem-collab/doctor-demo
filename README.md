# ClearHealth Clinic — Practice Management CRM (Demo)

A polished, fully responsive, **bilingual (English / Arabic)** practice-management CRM demo for a premium medical clinic in **Kuwait City** — the kind of dashboard a real practice manager would use day to day. Built as a reusable, white-label template with realistic dummy data throughout.

- **Bilingual + RTL** — toggle EN / عربي in the top bar. Arabic switches the whole UI to a right-to-left layout (`dir="rtl"`) with the Cairo font; preference is saved to `localStorage`.
- **Kuwaiti Dinar (KWD)** — all amounts in KD with realistic Gulf pricing (consultations 15–50 KD, monthly revenue ~8–18k KD).
- **Premium clinical design** — white-dominant, navy `#0A1628` sidebar, teal `#0D9488` accent, flat cards with accent left-borders, minimal Recharts, and monospace IDs.

## ✨ Modules

- **Dashboard** — KPI cards (patients seen today, appointments this week, outstanding invoices, new patients, monthly revenue), an appointments-by-day bar chart, a 12-month revenue trend, and today's schedule.
- **Patients** — searchable/filterable CRM table (ID, name, DOB, phone, insurance, last visit, next appointment, balance) with a rich patient detail page: demographics, visit history, diagnoses (ICD-10), prescriptions, documents, and billing history.
- **Appointments** — calendar with day / week / month views plus a list view. Each appointment shows patient, provider, type, room, time, and status.
- **Billing & Claims** — invoices table with CPT-coded services, insurance claim status (Submitted / Approved / Denied / Pending), patient balance, and a revenue-summary sidebar.
- **Doctors & Staff** — staff roster with role (MD / NP / RN / Admin), specialty, monthly patient volume, schedule, and duty status.
- **Records** — searchable medical-document list (visit notes, lab results, imaging, referrals) — demo data, no real PHI.
- **AI Assistant** — an integrated "ClearHealth AI Agent" with a convincing example conversation. Locked by default; add an Anthropic API key in Settings to flip it to an "Active" state.
- **Settings** — white-label the whole app: clinic name, color theme, providers, specialties, accepted insurance, and AI integration. Saved to `localStorage`.

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)-style components
- Lightweight, dependency-free SVG/CSS charts
- No AI SDK / no backend — all data is local and realistic

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🔌 AI Assistant (optional, visual demo)

The AI Assistant page ships with a hardcoded example conversation and is **locked** by default. In **Settings → AI Integration** you can paste an Anthropic API key, choose a model, and toggle "Enable AI Assistant" — this flips the status badge to **Active** and unlocks the chat input. The key is stored only in your browser's `localStorage`; it is never sent anywhere, and no real API calls are made in this demo.

## ⚕️ Disclaimer

This is a demonstration template. All patients, providers, diagnoses, invoices, and records are fictional. It contains no real protected health information (PHI).
