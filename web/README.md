# CV Web App

> Interactive web version of my CV built with SvelteKit. Shows experience, skills, projects, and achievements in a nice format with navigation between sections. No LaTeX required — PDF is generated from HTML in the browser.

This app is deployed to [mwakidenis1.github.io/cv](https://mwakidenis1.github.io/cv/).
And the code is in the [`web/`](https://github.com/mwakidenis1/cv/tree/main/web) folder of my [cv repo](https://github.com/mwakidenis1/cv).

## Quick Start

```bash
npm install     # Install dependencies
npm run dev     # Start dev server (http://localhost:5173)
npm run build   # Build for production
npm run preview # Preview production build
```

## Structure

- [`src/routes/`](https://github.com/mwakidenis1/cv/tree/main/web/src/routes) - Page routes (intro, experience, skills, etc.)
- [`src/components/`](https://github.com/mwakidenis1/cv/tree/main/web/src/components) - Reusable components
- [`src/styles/`](https://github.com/mwakidenis1/cv/tree/main/web/src/styles) - SCSS styling
- [`static/data/`](https://github.com/mwakidenis1/cv/tree/main/web/static/data) - Additional CV data

## Features

- Multi-page navigation between CV sections
- Responsive design that works on mobile
- PDF download functionality (generated from HTML, no LaTeX)
- Dark/light theme support
- Built with modern web standards

Config files: [`svelte.config.js`](https://github.com/mwakidenis1/cv/blob/main/web/svelte.config.js), [`vite.config.ts`](https://github.com/mwakidenis1/cv/blob/main/web/vite.config.ts)

## Tech Stack

Built with SvelteKit, hosted on Cloudflare Pages.

## Troubleshooting

If you get Rollup errors on Apple Silicon, just clear cache first:

```bash
rm -rf node_modules package-lock.json yarn.lock && npm install
```

## License

See [`LICENSE`](https://github.com/mwakidenis1/cv/blob/main/LICENSE).
