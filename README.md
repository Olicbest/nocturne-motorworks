# Nocturne Motorworks

A portfolio piece for a private car dealership — Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Signature features

- **Cursor-driven "headlight reveal" hero** — the hero image sits in near-darkness; your cursor acts as a moving light source that uncovers the car through a soft radial mask, with a trailing copper glow (`components/Hero.tsx`).
- **Custom cursor** — a magnetic dot + trailing ambient glow + ring that expands over clickable elements, built with Framer Motion springs for a slight cinematic lag (`components/CustomCursor.tsx`). Automatically disables itself on touch devices.
- **Slow-motion scroll reveals** — inventory cards fade/blur/translate in on scroll using a slowed cubic-bezier easing (`ease-slowmo` in `tailwind.config.ts`), rather than a snappy default ease.
- **Film grain overlay** — a subtle animated noise layer over the whole site for texture (`.grain-overlay` in `globals.css`).
- **Vehicle detail modal** — click any car for a cinematic blurred zoom-in with specs (0–60, top speed, power).
- **Category filters** — All / Electric / Under $100k / Supercar, filtering your real inventory client-side.
- Fully responsive, keyboard-focusable, and respects `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires an internet connection on first build — the display/body/mono fonts (Instrument Serif, Inter, JetBrains Mono) load from Google Fonts via `next/font`.

To build for production:

```bash
npm run build
npm start
```

## Customizing

- **Inventory**: all car data lives in `lib/vehicles.ts` — id, make, model, price, specs, blurb, and image path. Add/edit/remove entries there; the grid and modal update automatically.
- **Images**: swap files in `public/images/`. Keep the same filenames referenced in `lib/vehicles.ts`, or update the `image` field per vehicle.
- **Brand name / copy**: search for "Nocturne" across `components/` and `app/layout.tsx` to rename.
- **Colors**: all tokens are defined in `tailwind.config.ts` under `theme.extend.colors` (ink, graphite, copper, moonlight, steel).
- **Contact form**: `components/Footer.tsx` currently just shows a success state on submit — wire the `handleSubmit` function up to your email service or form backend (e.g. Formspree, Resend) when you deploy.

## Deploying

Works out of the box on Vercel (recommended for Next.js) — push to a GitHub repo and import it at vercel.com/new, or run `npx vercel`.

## Attribution note

Photography is currently the set of car images you provided — verify you have usage rights for any images you keep in the public portfolio build.
