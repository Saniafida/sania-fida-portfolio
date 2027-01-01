# Sania Fida portfolio

Next.js (static export), React Three Fiber, GSAP, Framer Motion, Lenis, Tailwind CSS.

## Run it
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in out/

## Before you publish: edit `lib/content.ts`
- `contact`: email, LinkedIn, GitHub. Empty ones show "Coming soon".
- Contact form: set `formEndpoint` (e.g. a Formspree URL) to receive messages directly.
  With only an email set, the form opens the visitor's email app. With neither, it says nothing was sent.
- `projects`: check each summary, then add `role`, `stack`, `link` and `image`.
  Put real screenshots in `public/` and set `image: "/name.png"`; they replace the concept renders in `public/art/`.
- `experience`: add `period` dates and check the descriptions.
- `education`: add your institution, years and any details.

## Deploy
Vercel: import the repository, no settings needed. Netlify or any static host: publish `out/`.
For a sub-path host such as GitHub Pages project sites, set `basePath` in `next.config.mjs`
and use the same prefix on screenshot paths.

## Where things are
- `components/` one file per section; `components/three/` the 3D scenes
- `components/three/Stage.tsx` one shared canvas whose scenes follow `data-stage` elements
- `app/globals.css` colours, fonts and shared styles
