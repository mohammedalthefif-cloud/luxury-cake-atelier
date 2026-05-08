# Luxury Cake Atelier

A premium digital experience for high-end patisserie, showcasing exquisite custom cakes through an immersive 3D interface and museum-style gallery presentation.

## About the Developer

**Developed by Mohammed Mujahed Al-Thafif**, a Data Science student at Sana'a University and a proficient Web Developer. This project reflects a fusion of creative UI/UX design and robust frontend engineering, combining modern web technologies with artistic visual storytelling.

## Project Overview

Luxury Cake Atelier (Maison Céleste) is a sophisticated digital storefront designed for high-end cake artisans. The application delivers an immersive, gallery-like experience that elevates confectionery to the realm of fine art.

## Features

### Custom Cake Designs
- Museum-style exhibition of bespoke cake creations
- Interactive 3D canvas with rotating golden pedestal
- Detailed product drawers showcasing luxury ingredients and their origins
- Artistic descriptions emphasizing craftsmanship and exclusivity

### Premium Ordering System
- Elegant consultation booking form
- Occasion-based reservation workflow
- Direct appointment scheduling functionality
- Seamless contact and inquiry system

### Data-Driven User Experience
- Smooth scroll-triggered animations using Framer Motion
- Responsive floating navigation with intelligent show/hide behavior
- Interactive cake selection with slide-in detail panels
- Performance-optimized 3D rendering with React Three Fiber

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **3D Graphics:** React Three Fiber, Three.js, Drei
- **Animations:** Framer Motion
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Typography:** Playfair Display, Cormorant Garamond

## Getting Started

First, install the dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout with fonts
│   └── globals.css       # Global styles and design tokens
├── components/
│   ├── luxury-canvas.tsx # 3D scene with Three.js
│   ├── luxury-loader.tsx # Entrance animation
│   ├── floating-nav.tsx  # Sticky navigation
│   ├── hero-section.tsx  # Hero with 3D canvas
│   ├── cake-pedestal.tsx # Individual cake displays
│   ├── cake-drawer.tsx   # Product detail panel
│   ├── atelier-section.tsx # About section
│   ├── contact-section.tsx # Booking form
│   └── footer.tsx        # Site footer
└── lib/
    └── cake-data.ts      # Cake product data
```

## Design Philosophy

The design embodies luxury through:
- **Dark Opulent Theme:** Deep black (#050505) with gold accents (#d4af37)
- **Minimalist Typography:** Elegant serif fonts with generous letter-spacing
- **Museum Aesthetic:** Cakes presented as art pieces on virtual pedestals
- **Subtle Animations:** Refined motion that enhances without overwhelming

## License

All rights reserved.

---

*Crafted with precision and passion for the art of digital experiences.*
