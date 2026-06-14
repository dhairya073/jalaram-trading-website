# Jalaram Trading — Website

A static, fast, light-mode marketing site for **Jalaram Trading Co.**, a wholesale rice and
wheat supplier based in APMC Market Yard, Rajkot, Gujarat.

This is a complete rebuild of the previous Express + SQLite + admin-JWT stack as a
**pure-static Astro site**. No backend is required to run it.

## Stack

- [Astro 5](https://astro.build) (static output)
- Plain CSS with custom properties (no Tailwind / no UI framework — keeps the bundle tiny
  and the markup clean)
- Inter + Playfair Display from Google Fonts
- Zero JavaScript on most pages; small inline scripts only for the mobile menu and
  reveal-on-scroll

## Pages

| Path                | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `/`                 | Home — hero, marquee, about, products, stats, why-us, testimonials, contact, CTA |
| `/about/`           | Company story, values, journey timeline              |
| `/products/`        | Full catalogue: wheat, basmati, non-basmati           |
| `/quality/`         | 6-step quality process, certifications, lab equipment |
| `/contact/`         | Office, phone, email, and quote request form         |
| `/admin/`           | Admin login UI (static demo)                         |
| `/admin/dashboard/` | Admin dashboard preview with sample data             |

## Design system

- **Light mode only** — no theme toggle, no `prefers-color-scheme` switching.
- Palette: warm cream paper (`#faf6ef`) with deep forest green primary (`#225a2c`),
  gold accent (`#d4a017`) and a touch of terracotta.
- Typography: Playfair Display for display, Inter for body.
- Spacing/radii/motion exposed as CSS custom properties in `src/styles/global.css`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
```

## Production build

```bash
npm run build    # outputs to ./dist
npm run preview  # serve the build locally
```

The `dist/` folder is a fully static site — drop it on any CDN, Netlify, Vercel, GitHub
Pages, Cloudflare Pages, or a plain Nginx.

## Contact form

The contact forms POST to `https://formsubmit.co/info@jalaramtrading.com` (a no-account
form-to-email service). Replace with your own endpoint (Formspree, Netlify Forms, an
Astro SSR route, or a serverless function) before going live.

## Admin panel

The legacy site had a JWT-authenticated admin panel backed by SQLite. This static build
includes a **demo** admin UI (`/admin/` and `/admin/dashboard/`) showing the layout and
sample data, but no real authentication or database. To re-enable the full admin, either:

1. Restore the previous Express server alongside this build (serve the static site from
   Express), or
2. Add an Astro SSR route at `/admin/api/*` with a serverless database (e.g. Turso,
   Supabase, Neon).

## Project structure

```
src/
  components/        # Reusable Astro components (illustration)
  layouts/
    Base.astro       # Shared <head>, nav, footer, mobile menu, reveal-on-scroll
  pages/
    index.astro      # Home
    about.astro
    products.astro
    quality.astro
    contact.astro
    admin/
      index.astro    # Login UI
      dashboard.astro
  styles/
    global.css       # Reset, layout, nav, footer, forms, buttons
    home.css         # Home page sections (hero, products, stats, etc.)
    pages.css        # Subpage + admin styles
public/
  favicon.svg
```

## License

© Jalaram Trading Co. All rights reserved.
# jalaram-trading-website
