# POV Nepal

A modern, visually rich website for **POV Nepal** — showcasing Nepal from a first-person point of view through photos and videos of hiking, trekking, festivals, jatras, places, hotels, restaurants, nature, and events.

## Tech Stack

- **Next.js 14** (React, App Router)
- **Tailwind CSS** (earthy theme: green, brown, sky blue, white)
- **next-themes** (dark mode)
- **lucide-react** (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # App Router pages
│   ├── page.tsx            # Home
│   ├── explore/            # Explore by category
│   ├── gallery/            # Media gallery (masonry + lightbox)
│   ├── blog/               # Stories & blog
│   ├── blog/[slug]/        # Single blog post
│   ├── map/                # Map explore (placeholder for Mapbox/Leaflet)
│   ├── about/              # About POV Nepal
│   ├── contact/            # Contact & submit content
│   └── search/             # Search + tag filter
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── MediaCard.tsx
│   ├── CategoryCard.tsx
│   ├── Lightbox.tsx
│   └── ThemeProvider.tsx   # Dark mode
├── data/
│   └── sampleData.ts      # Dummy data for posts, categories, places
└── types/
    └── index.ts
```

## Features

- **Home**: Hero with Nepal imagery, featured sections (Latest Adventures, Popular Hikes, Festivals, Food & Places), media grid, CTA to follow POV Nepal
- **Explore**: Categories (Hikes & Treks, Festivals & Jatras, Nature, Hotels & Restaurants, Events, Nepal News) with cards and filtered media
- **Gallery**: Masonry-style grid (Instagram-like), lightbox on click
- **Blog / Stories**: Article listing and individual posts (travel, trekking guides, festivals, hidden places)
- **Map Explore**: List of locations with coordinates (ready for Mapbox/Leaflet integration)
- **About**: Brand story and what we cover
- **Contact**: Email/Instagram and form to submit photos, videos, travel stories
- **Search**: Keyword search and tag filter across media and blog
- **Dark mode**: Toggle in navbar
- **Mobile responsive**: All pages and components

## Branding

- **Logo**: The navbar uses a circular “POV” text logo (earthy terracotta circle with white “POV” text). To use your POV logo image instead, add your logo as `public/logo.png` and in `src/components/Navbar.tsx` replace the `<span>POV</span>` inside the logo div with:  
  `<Image src="/logo.png" alt="POV Nepal" width={40} height={40} className="object-cover w-full h-full" />` (and add `import Image from "next/image";` at the top).
- **Colors**: Earthy green, brown, terracotta, sky blue, cream, and white (see `tailwind.config.ts` and `globals.css`).

## SEO

- Metadata (title, description, Open Graph) set in `layout.tsx` and per-page where needed.
- Semantic HTML and headings used across pages.

## Build

```bash
npm run build
npm start
```

## License

Private. All rights reserved.
