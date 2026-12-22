# CodersArth

A React website built with Vite.

## Development

```sh
npm install
npm run dev
```

## Routes

- `/` renders the homepage.
- `/blog` renders the blog index.
- `/blog/:slug` renders a blog article.
- `/:slug` renders a page from `src/data/page-content.json`.

Route matching lives in `src/lib/routes.js`; the site header and footer are shared through `src/components/site-shell.jsx`.

## Scripts

- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm test` runs the route tests.
- `npm run lint` checks the JavaScript source.
