# Rishi P, portfolio

My portfolio site. The opening screen is a 3D ribbon of my projects: spin it, hover a tile for a summary, click to jump to the project further down the page.

**Live:** https://rishivexe-alt.github.io/portfolio/

![Preview of the site](public/preview.png)

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production version in `dist/`, and `npm run preview` serves it.

## Change the content

All the text, links and project details are in [`src/data/site.ts`](src/data/site.ts). The pictures on the ribbon tiles are in `src/assets/projects`.

To add a project, add an entry to `projects`. To put it on the ribbon as well, add its position (counting from 0) to `rows` in [`src/data/ribbon.ts`](src/data/ribbon.ts).

## How the ribbon works

- 22 rows are placed around a circle with CSS 3D transforms, with no WebGL or 3D library. [`useRibbon.ts`](src/components/useRibbon.ts) handles the spin, drag and scroll.
- The angle is written straight to the DOM each frame, so React doesn't re-render while it spins.
- It stops when it's off screen, can be paused, and stays still for anyone who has reduced motion turned on.
- On touch screens you swipe sideways to spin it, so vertical swipes still scroll the page.

## Deploy

Every push to `main` is type-checked, linted, built and published by [GitHub Actions](.github/workflows/deploy.yml). In the repository settings, **Pages → Source** has to be set to **GitHub Actions**.

If you rename the repository, update the URLs in `index.html`, the default `base` in `vite.config.ts` and the link at the top of this file, then push so the site is published at the new address.

Built with React, TypeScript and Vite. Type is set in Poppins, Hanken Grotesk and Instrument Serif.
