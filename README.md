# amontonui.dev — personal site

A single-page portfolio built with Vue 3 + Vite. No framework beyond Vue, no UI
library, no runtime dependencies in the bundle beyond Vue itself (~35 KB gzipped).

## The lattice

The animated background is a **Self-Organizing Map**, the model behind my
undergraduate thesis. Each hexagon is a neuron; a drifting scalar field keeps the
map "training", the pointer acts as an input vector, the nearest neuron becomes the
Best Matching Unit, and a Gaussian neighbourhood function pulls its neighbours
toward it. See `src/components/SomLattice.vue`.

## Editing content

All copy lives in **`src/data/profile.js`** — experience, education, projects,
skills and contact details. Nothing else needs touching to update the site.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # serve the production build
```

## Deploy

Vercel, zero-config (`vercel.json` pins the Vite preset and cache headers).
Push to `main` and Vercel builds `dist/` automatically.
