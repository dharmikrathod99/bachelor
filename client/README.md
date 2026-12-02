# Ranu Patel Web Expert — Next.js 15 Marketing Website

Modern, animated, SEO-optimized marketing website for **Ranu Patel Web Expert (RP Web Expert)** built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, React Bits, Motion, GSAP + ScrollTrigger, Lenis, OGL, and Lucide Icons.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/content/site.ts` — Centralized copy, services, case results, testimonials, FAQs, and links
- `src/components/reactbits/` — TypeScript + Tailwind React Bits components (`Aurora`, `SplitText`, `GradientText`, `Magnet`, `ClickSpark`, `CountUp`, `SpotlightCard`, `ScrollReveal`, `CircularText`)
- `src/components/layout/` — `Navbar.tsx`, `Footer.tsx`, `LenisProvider.tsx`, `CustomCursor.tsx`
- `src/components/sections/` — All Home page sections including the GSAP ScrollTrigger `CustomerJourney.tsx`
- `src/app/api/contact/route.ts` — Form submission handler with validation & honeypot spam protection

## Adding More React Bits Components

You can add or update components from [reactbits.dev](https://reactbits.dev) using `jsrepo` or `shadcn` CLI (TypeScript + Tailwind CSS variants):

```bash
npx jsrepo add https://reactbits.dev/ts/tailwind/Components/<ComponentName>
```

Place downloaded components in `src/components/reactbits/` and style them with the brand CSS variables.

## Changing Brand Colors

All brand tokens are defined in `src/app/globals.css`:

```css
:root {
  --color-navy: #1A3548;
  --color-navy-deep: #0F2230;
  --color-green: #91C63A;
  --color-bg: #F1F1F1;
}
```

Update those four CSS variables to restyle the entire site consistently.

## Deploying to Vercel

1. Push the `web/` directory (or repository) to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new) and set the **Root Directory** to `client`.
3. Keep the default Next.js build command (`npm run build`) and click **Deploy**.
4. Update `siteConfig.brand.url` in `src/content/site.ts` if using a custom domain.
