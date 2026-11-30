# Colaxus — Remote Staffing Agency Website

A modern, SEO-optimized, AIO-ready website for **colaxus.com** — a remote staffing agency serving businesses across the **USA & Canada**.

## Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Language | TypeScript |
| Styling | **Tailwind CSS v4** |
| Font | Geist (Google Fonts) |
| Deployment | Vercel (recommended) |

## Pages

| Route | Page |
|---|---|
| `/` | Home — Hero, Services preview, How it works, Why Colaxus, CTA |
| `/about` | About — Mission, Values, Team |
| `/services` | Services — Full 6-service breakdown |
| `/pricing` | Pricing — 3-tier per-seat pricing + FAQ |
| `/portfolio` | Portfolio — 6 client case studies |
| `/blog` | Blog — Article listing (ready to extend) |
| `/faq` | FAQ — 4 categories, 12 questions |
| `/contact` | Contact — Form + contact methods |
| `/privacy` | Privacy Policy |

## SEO & AIO Features

- ✅ Full `Metadata` API (Open Graph, Twitter Card, keywords, canonical)
- ✅ JSON-LD Organization schema in `<head>`
- ✅ Auto-generated `sitemap.xml` at `/sitemap.xml`
- ✅ `robots.txt` at `/robots.txt`
- ✅ Semantic HTML5 structure
- ✅ Mobile-first responsive design
- ✅ Core Web Vitals optimized (Next.js Image, font optimization)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment (Vercel)

1. Push this repo to GitHub
2. Import into [vercel.com](https://vercel.com)
3. Set domain to `colaxus.com`
4. Deploy — Vercel handles CI/CD automatically

## Customization Checklist

- [ ] Replace `your-google-verification-code` in `layout.tsx` with real code
- [ ] Update the contact form `action` URL in `contact/page.tsx` with your Formspree ID
- [ ] Add a real `og-image.png` (1200×630) to `/public/`
- [ ] Add your logo as `/public/logo.png`
- [ ] Update social media URLs in `Footer.tsx` and `layout.tsx`
- [ ] Add real blog post pages under `/app/blog/[slug]/page.tsx`
- [ ] Update Google Analytics ID in layout (optional)
