# Reusable Premium Barbershop Website Template

A static, one-page barbershop website built with **Astro, TypeScript and Tailwind CSS**. Deploy to Cloudflare Pages for free.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:4321. Build for production:

```bash
npm run build
```

Output is written to `dist/`.

## Configure a new barbershop

Edit `src/config/business.ts`. All business-specific content lives there. Sections hide automatically when their data is missing.

Key fields:
- `name`, `tagline`, `description`
- `branding.logo` (path under `public/`, e.g. `/images/logo.svg`), `branding.primaryColor`, `branding.accentColor`
- `contact.phone`, `contact.whatsapp` (digits only, country code included), `contact.email`, `contact.address`, `contact.mapsUrl`, `contact.mapEmbedUrl`
- `hours` array of `{ day, hours }`
- `announcement` (top bar)
- `hero` (eyebrow, heading, description, image, imageAlt, rating)
- `features` (trust bar items)
- `services` (name, description, price, duration, image, icon)
- `about` (heading, description, image, stats, buttonLabel, videoUrl)
- `barbers` (name, title, bio, specialties, image) — hide section if empty
- `gallery` (src, alt) — hide section if empty
- `reviews` (name, text, rating, image) — hide section if empty
- `social` (instagram, facebook, tiktok, youtube, x)
- `seo` (title, description, keywords, ogImage, canonical)

## Replace the logo

Put your logo in `public/images/` (SVG/PNG/WebP). Update `branding.logo`. If empty, a text-based logo is generated from the business name.

## Replace photographs

Use the suggested filenames in `public/images/`:
- `hero.webp`, `shop-interior.webp`
- `haircut.webp`, `beard.webp`, `shave.webp`, `kids-haircut.webp`, `hair-design.webp`, `hair-wash.webp`
- `barber-1.webp`, `barber-2.webp`, `barber-3.webp`
- `gallery-1.webp` ... `gallery-6.webp`
- `review-1.webp` ... `review-3.webp`
- `og-image.webp`

Prefer WebP/AVIF, lazy-load below the fold. The hero image is prioritized. Set width/height to avoid layout shift.

## Services

Add, remove or edit entries in `services`. Each card shows image, icon, name, description, price, duration and an optional "Book This Service" WhatsApp button.

## WhatsApp appointments

All appointment buttons use `src/lib/whatsapp.ts`, which reads `contact.whatsapp` (or `contact.phone`) and builds a URL-encoded `wa.me` link. Messages include the business name and, for service cards, the selected service.

## Social media

Fill `social` URLs. Empty values hide the icons.

## SEO

Update `seo` (title, description, keywords, ogImage, canonical). Structured data (BarberShop) is generated from config. `robots.txt` and sitemap are included. Update the domain in `astro.config.mjs` (`site`) and `public/robots.txt`.

## Build and deploy to Cloudflare Pages (Free)

1. Run `npm run build`.
2. Deploy the `dist/` directory to Cloudflare Pages.
3. Build command: `npm run build`. Output directory: `dist`.

## Connect a custom domain

In Cloudflare Pages, add your custom domain and follow the DNS instructions.

## Notes

- No backend, CMS, database or booking engine.
- Appointments are confirmed directly by the business through WhatsApp.
- Sections hide automatically when required data is missing. Never fabricate reviews, photos or statistics.
