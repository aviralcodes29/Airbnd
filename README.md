# Nestara — Airbnb Homepage Clone

A fully responsive clone of the Airbnb homepage, built from scratch with **React**, **Tailwind CSS**, and **lucide-react** icons, as part of a frontend development internship project. The core layout follows Airbnb's real homepage (search pill, scrollable category bar, listing grid, footer), with a few original features layered on top.

> Branded as **"Nestara"** with an original logo/wordmark rather than Airbnb's actual trademarked name and logo — this keeps the project safe to publish publicly while the layout, spacing, and interaction patterns stay a faithful clone.

## Live features

- **Sticky navbar** with logo, search pill, and account menu, matching Airbnb's real header behavior.
- **Scrollable category bar** (Cabins, Beachfront, Amazing views, Tiny homes, etc.) that filters the listing grid live.
- **Responsive listing grid** — 2 columns on mobile up to 6 on large desktops — with image carousels per card (hover arrows + dot indicators).
- **Guest favorite badges** and star ratings on cards, styled after the real site.
- **Fade-in animation** as cards enter the grid.

## Creative additions (beyond the original brief)

These are the "your own creative touches" requested in the brief:

1. **Dark mode** — toggle in the navbar, persisted across visits via `localStorage`, with a dedicated dark palette (not just inverted colors).
2. **Wishlist drawer** — heart any listing to save it; a slide-out panel (with an animated heart "pop") shows everything you've saved, also persisted to `localStorage`.
3. **"Surprise me" button** — a floating action button that jumps to a random listing and highlights it with a temporary ring, useful for indecisive travellers.

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/) — component architecture & fast dev server
- [Tailwind CSS 3](https://tailwindcss.com/) — utility-first responsive styling, custom theme tokens (see `tailwind.config.js`)
- [lucide-react](https://lucide.dev/) — icon set
- Plain React state + Context (`src/context/AppContext.jsx`) for dark mode and wishlist — no extra state library needed for this scope

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx          # Logo, search pill, dark mode + wishlist buttons
│   ├── CategoryBar.jsx     # Scrollable filter pills
│   ├── PropertyCard.jsx    # Single listing card (carousel, heart, price)
│   ├── PropertyGrid.jsx    # Grid + empty state (standalone reusable version)
│   ├── WishlistDrawer.jsx  # Slide-out saved-listings panel
│   ├── Footer.jsx          # Link columns + language/currency
│   └── SurpriseButton.jsx  # Floating "Surprise me" FAB
├── context/
│   └── AppContext.jsx      # Dark mode + wishlist state, localStorage sync
├── data/
│   └── listings.js         # Mock listing + category data (swap for a real API)
├── App.jsx                 # Page composition + category filtering logic
├── main.jsx                # React entry point
└── index.css               # Tailwind directives + small global styles
```

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deployment

The `dist/` folder produced by `npm run build` is a static site and can be deployed anywhere that serves static files:

**Vercel**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**GitHub Pages**
1. `npm install -D gh-pages`
2. Add to `package.json`: `"homepage": "https://<username>.github.io/<repo>"` and a `"deploy": "gh-pages -d dist"` script.
3. `npm run build && npm run deploy`

## Notes & next steps

- Listing photos are placeholder Unsplash images (`src/data/listings.js`) — swap in your own photography or a real API/backend before shipping this beyond a portfolio piece.
- `PropertyGrid.jsx` is included as a clean, reusable grid component; `App.jsx` currently renders its own grid inline so it can apply the "Surprise me" highlight ring per-card.
- Ideas for extending further: a real search/date-picker flow, a map-split view, guest reviews per listing, or hooking `listings.js` up to a Node/Express + MongoDB backend (pairs well with MERN stack experience).

---
Built by [aviralcodes29](https://github.com/aviralcodes29) as a frontend development internship project.
