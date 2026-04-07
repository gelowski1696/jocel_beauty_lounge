# ✦ Jocel Beauty Lounge — Website

A stunning, animated beauty salon website built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

![Jocel Beauty Lounge](https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=400&fit=crop)

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Playfair Display, Cormorant Garamond, Manrope

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          → Root layout with fonts & SEO
│   ├── page.tsx            → Landing page (assembles sections)
│   └── globals.css         → Tailwind + custom CSS
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx  → Fixed nav, frosted glass scroll
│   │   └── Footer.tsx      → Gold-accented footer
│   ├── sections/
│   │   ├── HeroSection.tsx       → Ken Burns hero + staggered text
│   │   ├── MarqueeBanner.tsx     → Auto-scrolling service ticker
│   │   ├── AboutSection.tsx      → Image collage + stats
│   │   ├── ServicesSection.tsx   → 4 hover-reveal service cards
│   │   ├── ParallaxQuote.tsx     → Scroll parallax quote
│   │   ├── GallerySection.tsx    → 6-image grid + social links
│   │   ├── TestimonialsSection.tsx → Auto-rotating testimonials
│   │   └── ContactSection.tsx    → Info cards + booking CTA
│   └── shared/
│       ├── FadeInUp.tsx          → Scroll-triggered animation
│       ├── TextReveal.tsx        → Word-by-word text reveal
│       ├── MagneticButton.tsx    → Cursor-following button
│       └── SectionHeader.tsx     → Reusable section title
└── lib/
    ├── data.ts             → All content & configuration
    └── utils.ts            → cn() utility
```

## 🎨 Customization

### Replace Images
Swap the Unsplash placeholder images in `src/lib/data.ts` with actual photos from:
- 📸 [Instagram @jocelbeautylounge](https://www.instagram.com/jocelbeautylounge)
- 📘 [Facebook /jocelbeautylounge](https://www.facebook.com/jocelbeautylounge/)

Save images to `public/images/` and update the paths in `data.ts`.

### Update Content
All text, services, pricing, testimonials, and contact info live in:
```
src/lib/data.ts
```

### Colors & Fonts
Design tokens are in:
```
tailwind.config.ts   → Tailwind color/font extensions
src/app/globals.css  → CSS custom properties
```

## 🚀 Deploy to Vercel

```bash
npm run build
npx vercel
```

Or connect to GitHub and deploy automatically via [vercel.com](https://vercel.com).

## 📝 License

Built for Jocel Beauty Lounge. All rights reserved.
