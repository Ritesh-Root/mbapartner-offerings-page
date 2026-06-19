# MBA Partner — Courses / Offerings Page

A redesigned, end-to-end **Courses / Offerings** experience for [mbapartner.in](https://mbapartner.in),
built for **Tech Launchpad 1.0**. A fully linked, functional prototype (not a static mockup):
every link and button navigates to a real page or opens a popup.

🔗 **Live demo:** https://course-navigator-two.vercel.app
📦 **Repo:** https://github.com/Ritesh-Root/mbapartner-offerings-page

> The course copy and pricing here are professional **sample/placeholder** content for the
> prototype round. The data shape is final — real course data drops into the same fields.

## What's inside

- **Courses landing** — hero, browse-by-category, all-offerings grid with category filter + price sort, combos teaser, and a "Talk to us" CTA.
- **Category pages** — per-category listing of offerings.
- **Offering detail page** — one reusable, data-driven template: hero with pricing, overview, what-you-get, who-it's-for, collapsible syllabus, outcomes, gallery, FAQ accordion, related offerings, and a sticky enrol bar.
- **Combos page** — bundled offerings with savings.
- **Cart** — add offerings/combos, quantity steppers, live subtotal, checkout stub (no payment this round).
- **Popups (lightboxes)** — add-to-cart confirmation, combo selector, mini-cart, and an enquiry form.

Every CTA is wired — no dead links.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React + SSR, file-based routing)
- React + TypeScript, Tailwind CSS v4, shadcn/ui, lucide icons
- Bun (package manager / runtime), Vite

## Getting started

```bash
bun install
bun dev          # http://localhost:8080
```

Other scripts:

```bash
bun run build    # production build (emits .vercel/output via nitro)
bun run lint     # eslint
bun run format   # prettier
```

## Deploy

Deployed on **Vercel**. TanStack Start uses nitro for the server build; the Vercel preset is
set in [`vite.config.ts`](vite.config.ts) (`nitro: { preset: "vercel" }`) so SSR routes are
served correctly:

```bash
bun run build
npx vercel deploy --prod --prebuilt
```

## Project structure

```
src/
  routes/                     file-based routes (index, courses, courses.$slug, …, cart)
  components/courses/         SiteHeader, SiteFooter, OfferingCard, Lightboxes, Breadcrumbs
  components/ui/              shadcn/ui primitives
  lib/
    courses-data.ts           sample catalogue data + lookup helpers
    cart-store.ts             cart state (useSyncExternalStore)
    lightbox-store.ts         popup state
    format.ts                 INR price formatting
```

## Wix integration

The structure (category list, dynamic detail pages, lightbox popups, cart) maps directly onto
standard Wix building blocks (Repeaters, Dynamic Pages, Lightboxes, Wix Data) for integration
into the existing Wix site.
