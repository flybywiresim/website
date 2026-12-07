![FlyByWire Simulations](https://raw.githubusercontent.com/flybywiresim/branding/master/tails-with-text/FBW-Color-Dark.svg#gh-light-mode-only)
![FlyByWire Simulations](https://raw.githubusercontent.com/flybywiresim/branding/master/tails-with-text/FBW-Color-Light.svg#gh-dark-mode-only)

This is the website repository for the [FlyByWire Simulations website](https://flybywiresim.com/).

## Getting Started

Install dependencies.

```sh
npm install
```

Start development server.

```sh
npm run dev
```

The map tiles need a [CARTO basemaps API key](https://carto.com/basemaps/apikey/) restricted to `localhost`. Put it in `.env.local`:

```sh
NEXT_PUBLIC_CARTO_API_KEY=<your key>
```

To build the website for production, run the following command. It writes the static site to `out/`.

```sh
npm run build
```

To preview the production build locally, run `npm run start` after building.

## Images

Render images with `src/components/Utils/Image` instead of `next/image`, and pass a path in `public/` (such as `/img/…`) rather than an imported file. `npm run build` resizes every image in `public/` into WebP copies at the widths in `src/lib/images/sizes.js` ([next-image-export-optimizer](https://github.com/Niels-IO/next-image-export-optimizer)), and the component serves the right size for each screen. `npm run dev` serves the original files.

Where the component can't be used, such as a plain `<img>`, get the `srcset` from `optimisedSrcSet` in `src/lib/images/optimised.ts`. Local images in NOTAM Markdown get theirs at build time.

The resized copies are kept in `public/**/nextImageExportOptimizer/` (ignored by git), so later builds only resize new or changed images.

## Relevant Documentation

- [Next.js](https://nextjs.org) used to build our page.
- [React](https://reactjs.org/) javascript library used to make UI.
- [tailwindcss](https://tailwindcss.com/) low level CSS classes.
