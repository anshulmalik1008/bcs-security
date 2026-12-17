# BCS — Cybersecurity & Business Technology Website

Next.js App Router + React + TypeScript + Tailwind CSS.

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

- `/`: Original BCS cybersecurity homepage.
- `/platform`: Endpoint, identity, cloud, SaaS, AI, SIEM, SOAR, exposure, threat intelligence, data security and additional capability categories.
- `/services`: Business and technology service catalogue.
- `/solutions`: Business solutions catalogue.
- `/[group]/[slug]`: Rich, internal detail pages with capabilities, benefits and approach.
- `/about`, `/resources`, `/contact`: Dedicated internal pages.
- Fully responsive desktop mega navigation, mobile accordion and internal search.
- Contact inquiry currently supports copying a formatted message. No CRM/email backend is configured; copying does not send a message.

## Navigation policy

All website navigation is **internal**. There are no external redirects to the company's future domain. Domain mapping should be configured **later in Vercel**, without changing site navigation.

Security category descriptions are original BCS-facing informational content informed by common industry product categories, not reproduced vendor marketing copy. Vendor-owned technology, performance figures and integration availability are not claimed. Confirm actual BCS offerings before production marketing use.

## Validation

```bash
npm run typecheck
npm run build
```

## Vercel

1. Import the GitHub repository `anshulmalik1008/bcs-security`.
2. Choose Next.js; Root Directory `./`.
3. Use `npm run build`.
4. No environment variables are currently required.
5. Configure your production domain separately when ready.

