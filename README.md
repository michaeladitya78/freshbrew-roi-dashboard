# FreshBrew QSR — Scale100x.Ai ROI Dashboard

Task 2 prototype (Option C: ROI Dashboard) for the Scale100x.Ai Product & Automation Strategist assignment.

## Stack
React + Vite + Recharts, dark Stripe/Linear-style design system per the brief.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel — it auto-detects Vite. Build command `npm run build`, output dir `dist`.
3. Deploy.

## What's included
- Franchise Model card (CapEx, target revenue, gross margin, payback period)
- Animated AI Readiness Score dial + sub-scores (Financial Data Quality / Marketing Readiness / Operational Scale)
- 3-Year Revenue vs Profit area chart (Recharts, dark-themed tooltip)
- AI Benchmark Insights panel (Opportunity / Risk) with a primary CTA
- Persistent "AI: 76% | Human: 24%" pill in the navbar
- Fully responsive down to mobile (390px tested)
