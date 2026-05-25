# CharanVandan

> **सेवा • संस्कार • समर्पण** — Seva, Culture, Dedication

CharanVandan is a spiritual seva platform dedicated to uplifting communities through selfless service, sacred wisdom, and compassionate action rooted in the values of Sanatan Dharma.

---

## Live Link

> *Deploy to Vercel and add your URL here.*
> [Deploy with Vercel](https://vercel.com/new)

---

## Tech Stack


| Package                                         | Version | Purpose                                            |
| ----------------------------------------------- | ------- | -------------------------------------------------- |
| [Next.js](https://nextjs.org)                   | 16.2.6  | React framework — routing, SSG, image optimisation |
| [React](https://react.dev)                      | 19      | UI component library                               |
| [TypeScript](https://www.typescriptlang.org)    | 5       | Static typing across the codebase                  |
| [Tailwind CSS](https://tailwindcss.com)         | 4       | Utility-first styling with custom theme tokens     |
| [Framer Motion](https://www.framer.com/motion/) | 12      | Scroll animations, entrance effects, page loader   |
| [Swiper.js](https://swiperjs.com)               | 12      | Touch-friendly seva campaign card carousel         |
| [Lucide React](https://lucide.dev)              | 1       | Icon set used across feature cards and UI          |


---

## Features

- **Animated loader** — cycling Shiv mantras with gold progress bar on first visit
- **Animated header** — slides in after loader; nav links reveal Hindi text on hover
- **Smooth scroll** — clicking any nav link smoothly scrolls to the target section with header offset
- **Framer Motion scroll animations** — every section animates as it enters the viewport
- **Swiper carousel** — seva campaigns swipe 4-up on desktop, 1-up on mobile
- **Fully responsive** — optimised layouts for mobile, tablet, and desktop
- **Next.js Image** — all images optimised with proper `sizes` and priority loading
- **Google Fonts** — Cormorant Garamond, Inter, Noto Serif Devanagari loaded via `next/font`

---

## Folder Structure

```
nextjs-mvp1/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx          # Fixed nav with Hindi hover animation
│   │   │   └── footer.tsx          # Footer with quick links and email subscribe
│   │   ├── sections/
│   │   │   ├── hero.tsx            # Hero with background image and Sanskrit quote
│   │   │   ├── about.tsx           # About with feature cards and image badge
│   │   │   ├── services.tsx        # Seva campaigns Swiper carousel
│   │   │   ├── impact.tsx          # Dark mission panel with image
│   │   │   ├── stats.tsx           # 4-stat impact counter cards
│   │   │   ├── testimonials.tsx    # Testimonial cards with avatars
│   │   │   ├── contact.tsx         # Contact form
│   │   │   └── donation-cta.tsx    # Saffron CTA banner with floating diya
│   │   └── ui/
│   │       ├── loader.tsx          # Full-screen mantra loader (first visit)
│   │       └── scroll-to-top.tsx   # Fixed scroll-to-top button
│   ├── lib/
│   │   └── motion.ts               # Shared Framer Motion variants and viewport config
│   ├── fonts.ts                    # next/font Google Font definitions
│   ├── globals.css                 # Tailwind base, theme tokens, Swiper overrides
│   ├── layout.tsx                  # Root layout — fonts, metadata
│   └── page.tsx                    # Home page — composes all sections, manages loader state
├── public/
│   ├── icon.png                    # Logo
│   ├── shiv-hero-4.png             # Hero background image
│   ├── about-us.jpg                # About section image
│   ├── our-impact.png              # Impact section image
│   ├── diya.png                    # Donation CTA diya image
│   └── services/                   # Seva campaign card images
│       ├── AnnaDaan.png
│       ├── GurukulEducation.png
│       ├── GauSeva.png
│       ├── TempleRestoration.png
│       ├── DisasterRelief.png
│       └── WomenEmpowerment.png
├── tailwind.config.ts              # Custom colors, fonts, shadows
├── next.config.ts                  # Remote image domains (DiceBear avatars)
├── tsconfig.json
└── package.json
```

---

## Color Tokens


| Token         | Hex       | Usage                                |
| ------------- | --------- | ------------------------------------ |
| `saffron`     | `#E67E22` | Primary CTAs, highlights, icons      |
| `deepSaffron` | `#C65D00` | Hover states, borders, accents       |
| `gold`        | `#D4AF37` | Dividers, badges, dark-panel accents |
| `ivory`       | `#FFF8E7` | Page background                      |
| `dark`        | `#2F1E12` | Primary text                         |
| `muted`       | `#6E5A45` | Secondary text, descriptions         |


---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) — `npm i -g pnpm`

### Clone & Install

```bash
git clone 
cd 
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
pnpm build
pnpm start
```

---

## Deployment

The easiest way to deploy is via [Vercel](https://vercel.com):

1. Push the repo to GitHub
2. Import the project on Vercel
3. Set the **Root Directory** to `nextjs-mvp1`
4. Click **Deploy**

---

## Credits

- Fonts — [Google Fonts](https://fonts.google.com): Cormorant Garamond, Inter, Noto Serif Devanagari
- Avatars — [DiceBear](https://dicebear.com) (Thumbs style)
- Icons — [Lucide](https://lucide.dev)

---

© 2025 CharanVandan. All Rights Reserved.