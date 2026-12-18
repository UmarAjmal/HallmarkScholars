# Hallmark Scholars

Research mentoring site for Master's and PhD students. Next.js (App Router), TypeScript, Tailwind CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.9+ (LTS recommended)

## Setup

```powershell
cd d:\peronal\HallmarkScholars
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical public URL: `https://hallmarkscholars.com` (no trailing slash). Used in sitemap, canonicals, and `llms.txt`. |
| `NEXT_PUBLIC_SITE_NAME` | Optional | Display name |
| `NEXT_PUBLIC_CALENDLY_URL` | Recommended | Booking link |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Footer contact |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Social |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional | Social |
| `NEXT_PUBLIC_X_URL` | Optional | Social |
| `NEXT_PUBLIC_WHATSAPP_URL` | Optional | Social |

Copy lives in `lib/content.ts` (English + Arabic). Language toggle persists in `localStorage`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run lint` | ESLint |