# BCS — Responsive Corporate Website

Next.js App Router + React + strict TypeScript + Tailwind CSS.

## Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Pages and features

- Responsive mega-menu navigation for **Platform** and **Solutions**, inspired by the reference layout.
- Mouse hover with delayed closing; clickable desktop toggles, accessible Escape and outside-click dismissal.
- Mobile accordion navigation.
- Search across capability names and descriptions.
- Dynamic service category pages (`/platform`, `/solutions`).
- Dedicated navigable service overview pages (`/platform/[slug]`, `/solutions/[slug]`).
- Tailwind CSS responsive design and Lucide icons.

## Data notes

The source site is https://budgetreecs.com/. It describes business services including recruitment, staffing, payroll, software development, data analytics, BI, finance/tax and consulting. Menu labels, grouping and short summaries were editorially adapted as a **proposed website information architecture**, not as verified product claims. This is **not** an endorsement by CrowdStrike and does not claim cybersecurity-specific offerings BCS has not verified.

To replace copy with approved BCS service details, edit `src/lib/navigation.ts`. Replace placeholder "BCS" logo with the company's own licensed logo.

## Build

```bash
npm run typecheck
npm run build
```
