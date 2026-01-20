# Hotel Booking Website (Frontend)

A polished hotel booking flow built with React + Vite.

## Flow

- Home: enter city + dates + guests
- Search: view results and refine search
- Hotel details: gallery, amenities, total price, and guest details
- Confirmation: booking summary

## Animations

- Fade-in on scroll using IntersectionObserver (`src/components/animations/FadeInOnScroll.jsx`)
- Hover glare card effect (`src/components/GlareCard.jsx`)

## Note on “React Bits”

I initially started by vendoring React Bits components, but the upstream license (MIT + Commons Clause) restricts redistributing the components themselves. Since this is intended to be a public repo, that vendored code was removed and replaced with locally implemented equivalents.

## Tech

- React 19
- React Router
- Vite 6 (pinned to work on Node 20.17)

## Run locally

```bash
npm install
npm run dev
```

## Data

Hotels are mock data in `src/data/hotels.js`. Images are loaded from Unsplash URLs (demo-only).
