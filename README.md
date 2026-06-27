# ClearHealth Clinic — AI-Powered Medical Clinic Demo

A polished, mobile-responsive demo for a modern medical practice, built to showcase an AI health assistant, online booking, a patient portal, and a fully customizable white-label template.

**Tagline:** _Modern Care, Powered by AI_

## ✨ Features

- **Landing page** — hero, services (General Practice, Preventive Care, Chronic Disease Management, Mental Wellness, Lab Work, Telehealth), stats, "how it works", and CTA.
- **Clara, the AI Health Assistant** — a floating chat widget on every page, streaming from Claude via the Vercel AI SDK. Clara explains symptoms in plain language, helps patients decide whether to book, and always reminds them she provides information, not medical advice.
- **Book Appointment** — a full patient intake form (name, DOB, insurance, reason, preferred doctor, specialty, date/time, in-person vs. telehealth) with a confirmation screen.
- **Patient Portal** — upcoming appointments, recent lab results, vitals, current medications, and a health summary (demo data).
- **Settings / Template panel** (`/settings`) — change the clinic name, tagline, primary color, doctors, specialties, hours, phone, and address. Saved to `localStorage` and applied live across the site.

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)-style components
- [Vercel AI SDK](https://sdk.vercel.ai/) (`ai`) + [`@ai-sdk/anthropic`](https://sdk.vercel.ai/providers/ai-sdk-providers/anthropic)
- Claude `claude-sonnet-4-6`

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # then add your key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🔑 Environment variables

| Variable            | Description                                   |
| ------------------- | --------------------------------------------- |
| `ANTHROPIC_API_KEY` | Anthropic API key used by `/api/chat` (Clara) |

The chat UI degrades gracefully with a helpful message if the key is missing.

## ⚕️ Disclaimer

This is a demonstration website. It is not a real medical provider, and the AI
assistant provides general information only — not medical advice. Always consult
a qualified clinician for diagnosis and treatment.
