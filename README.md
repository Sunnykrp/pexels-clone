
# Pexels-like Minimal Clone

A minimal, SEO-friendly Pexels-inspired homepage built with Next.js.

Deliverables

- GitHub repository: Replace the URL below with your repo link (example):

	[https://github.com/<your-username>/pexels-clone](https://github.com/Sunnykrp/pexels-clone)

- README: This file (usage, features, run instructions).

Quick start — run locally

1. Clone the repository (replace with your repo URL):

```bash
git clone https://github.com/<your-username>/pexels-clone.git
cd pexels-clone
```

2. Install dependencies

```bash
npm install
```

3. Run in development

```bash
npm run dev
```

4. Build for production (optional)

```bash
npm run build
npm start
```

Open http://localhost:3000

Features

- Hero with search bar (filters by title/prompt)
- Responsive gallery (3/2/1 columns)
- Image cards: thumbnail, title, prompt, short description
- Download button (uses `/api/download` proxy)
- Like button (UI-only) and local comment form
- SEO meta tags, semantic HTML, `robots.txt` and `sitemap.xml`

Notes

- Images are from `picsum.photos`; `next.config.js` allows this domain for `next/image`.
- Comments are stored in component local state (no backend persistence).

License: MIT
# Pexels-like Minimal Clone

A minimal, SEO-friendly Pexels-inspired homepage built with Next.js. This repository is intended as a demo / applicant exercise and implements a responsive image gallery, individual image cards, a hero with search, and basic accessibility and SEO features.

## Project goals
- Build a simple Pexels-like homepage with server-side rendering (Next.js).
- Provide a responsive gallery (desktop/tablet/mobile) with at least 10 sample images.
- Implement image cards with thumbnail, title, prompt, short description, download, like button (UI only), and a simple local comment UI.
- Include SEO tags (title, description, OG, Twitter), semantic HTML, robots/sitemap, and accessibility considerations.

## Features implemented

- Hero section with background image and search bar (filters by title or prompt).
- Responsive CSS grid gallery (3 / 2 / 1 columns depending on viewport).
- ImageCard component with:
	- Thumbnail (optimized via `next/image`)
	- Title (links to `/photo/[id]`)
	- Prompt (small text under title)
	- Description (clamped to 2–3 lines)
	- Download button (uses `/api/download` proxy to send Content-Disposition)
	- Like button (UI-only, accessible with aria-pressed)
	- Comment form that adds comments to local state instantly (aria-live for updates)
- SEO: title, description, OG tags, Twitter card metadata present on homepage and photo pages; JSON-LD ImageObject included on photo pages.
- Accessibility: skip link, aria labels, visible focus outlines, keyboard-accessible controls.
- robots.txt and a static sitemap.xml included in `public/`.

## Files of interest

- `pages/index.js` — Homepage (SSR via `getServerSideProps`), sets meta tags and provides origin for canonical URLs.
- `pages/photo/[id].js` — Photo detail page with JSON-LD and SEO metadata.
- `components/Hero.js` — Hero and search bar.
- `components/Gallery.js` — Grid and "Load more" behavior.
- `components/ImageCard.js` — The card UI, comments, like and download actions.
- `pages/api/download.js` — Download proxy endpoint (buffers remote image and returns it with Content-Disposition header for download).
- `data/images.js` — Sample dataset (10 images) — uses `picsum.photos` placeholders.
- `styles/globals.css` — Styling, responsive grid, hover effects, focus styles.
- `next.config.js` — Allows external images from `picsum.photos`.

## Quick start (run locally)

1. Install dependencies

```bash
cd /home/user/Desktop/pexels
npm install
```

2. Start development server

```bash
npm run dev
```

Open http://localhost:3000

3. Build for production (optional)

```bash
npm run build
npm start
```

## Notes & recommendations

- Data / images: The project uses external placeholder images from `picsum.photos`. `next.config.js` includes this domain so `next/image` can optimize them.
- Download proxy: `/api/download` buffers the remote image in memory (simple and reliable for demo). For production, consider streaming the response to avoid memory pressure for large files.
- SSR vs SSG: The homepage and photo pages currently use `getServerSideProps` (SSR) which is great for SEO. If your image list doesn't change often, consider `getStaticProps` + ISR for better caching and performance.
- Sitemap/robots: `public/sitemap.xml` currently points at `http://localhost:3000`. Update this to your production origin (or generate dynamically at build-time) when deploying.
- Accessibility: Basic ARIA and keyboard handling is present. Consider additional focus management for modals/overlays and more thorough accessibility testing.

## How this repo maps to the assignment checklist

- Hero with search bar: ✔
- Responsive grid with ≥10 images: ✔
- Image card with title, prompt, clamped description: ✔
- Download button (simulated via proxy): ✔
- Like button UI only: ✔
- Comment form showing comments locally: ✔
- Search filtering by title/prompt: ✔
- Next.js SSR and SEO-friendly routing: ✔
- SEO meta tags (OG/Twitter): ✔
- Semantic HTML and alt attributes: ✔
- robots.txt and sitemap.xml: ✔

## Next steps (suggested improvements)

1. Stream downloads in `pages/api/download.js` instead of buffering.
2. Replace SSR with SSG+ISR for the homepage if the dataset is static.
3. Add automated tests for `Gallery` and `ImageCard` components.
4. Generate sitemap at build-time and set canonical URLs to your production origin.

## License

MIT

---

If you'd like, I can make one of the suggested improvements now (streaming downloads, SSG/ISR conversion, sitemap generation, or small unit tests). Which would you like me to do next?
