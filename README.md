# VELORÉ — Luxury Fashion E-commerce

A from-scratch Italian-inspired luxury fashion storefront concept. This project consolidates the homepage, product catalogue, product detail interactions, shopping bag, responsive layouts, motion and an interactive Three.js showcase.

## Stack
- React 18 + Vite 5
- Three.js for the interactive 3D sculpture
- Framer Motion for entrance, layout, modal, drawer and toast transitions
- Lucide React for interface icons
- Custom CSS responsive design system

## Run locally
Use Node.js 18.18+ or 20+.

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

The Vite React plugin is pinned to `^4.3.4` to remain compatible with Vite 5. Do not change it to `latest` unless Vite is upgraded to a compatible major version.

## Features
- Editorial hero and responsive navigation with mobile menu
- Product catalogue for Women, Men and Accessories
- Category filters, live search and price sorting
- Product detail modal with colour, size and quantity selection
- Shopping bag with quantity updates, item removal and subtotal calculation
- Curated collection cards and brand story section
- Interactive Three.js metallic sculpture; pointer movement changes its orientation
- Framer Motion transitions and scroll progress indicator
- Newsletter form demo and responsive desktop/tablet/mobile styling
- Reduced-motion preference support

## Day 3: 3D and animation notes
The 3D showcase is built directly with Three.js in `src/App.jsx`:
- A metallic TorusKnotGeometry sculpture, orbit ring and small accent object
- Ambient, directional and point lighting with ACES tone mapping
- Pointer-driven rotation with eased interpolation
- Resize handling and renderer cleanup on component unmount

Framer Motion handles:
- Hero entrance
- Product card reveal and layout transitions
- Product detail modal and shopping bag drawer
- Search panel and toast notifications

CSS handles:
- Hero slow zoom
- Product image hover zoom
- Navigation and collection hover states
- Responsive breakpoints and reduced-motion fallback

## Important limitations
- This is a front-end demonstration. The cart is held in React state and resets on refresh.
- Checkout is a demo interaction only; no payment is collected.
- Newsletter subscription is not connected to an email service.
- Product data is local sample data. No inventory, authentication, order or admin backend is connected.
- Images are remote Unsplash URLs. Replace them with owned/licensed campaign assets before commercial use.
- No production deployment or GitHub push is performed by this project archive.

## Suggested Git workflow
```bash
git add .
git commit -m "Add interactive Three.js fashion showcase"
git commit -am "Polish responsive layouts and motion"
git push origin main
```
