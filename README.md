# Reusable SaaS Landing Page

A modern, minimalist Next.js landing page template for SaaS, PaaS, and mobile app products. Built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Features

- **Config-driven** — swap `src/config/product.ts` + `src/config/site.ts` for any product
- **Mobile responsive** — fluid layouts from mobile to desktop
- **Animated sections & cards** — scroll-triggered reveals and hover effects
- **Hero background video** — muted autoplay with overlay
- **Waitlist CTA** — integrated with [Loops.so](https://loops.so) via server-side API route
- **Aura-inspired typography** — Inter + Playfair Display, light editorial aesthetic

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Loops.so Setup

1. Create an account at [loops.so](https://loops.so)
2. Go to **Settings → API** and copy your API key
3. Add it to `.env.local` as `LOOPS_API_KEY`
4. (Optional) Create a mailing list and set `LOOPS_MAILING_LIST_ID`

The waitlist form posts to `/api/waitlist`, which calls the Loops API server-side to keep your key secure.

## Customizing for Another Product

1. **Brand identity** — edit `src/config/product.ts` (name, URL, tagline, app domain)
2. **Page copy** — edit `src/config/site.ts` (hero, features, pricing, FAQ, etc.)

All text is written for SaaS / app product promotion and uses `product.name` where the brand appears. To add or remove sections, edit `src/components/landing/LandingPage.tsx`.

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── api/waitlist/     # Loops.so integration
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── landing/          # Page sections
│   └── ui/               # Reusable UI primitives
├── config/
│   ├── product.ts        # ← Brand name, URL, tagline (swap first)
│   └── site.ts           # ← All section copy & structure
└── lib/
    ├── animations.ts     # Framer Motion variants
    └── types.ts          # Config type definitions
```

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev) icons
- [Loops.so](https://loops.so) for waitlist collection
