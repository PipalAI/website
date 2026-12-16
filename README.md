# Pipal website

[www.pipalai.org](https://www.pipalai.org/) introduces Pipal, a self-hosted chat workspace built on Pi Durable. [The Pipal Book](https://www.pipalai.org/book/) is an illustrated guide to its architecture. [Pipal's source](https://github.com/PipalAI/pipal) is on GitHub.

The opening tree animates with CSS and stays still when reduced motion is enabled. The routine planner runs entirely in your browser. Copy a prompt into a connected Pipal chat to create a real routine.

The [Shade page](https://www.pipalai.org/shade/) lets you try the palettes and appearance settings on a sample chat. Changes stay in the preview.

## Local development

Use Node.js 22.23.4 or later and pnpm 12. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev          # Serve the site and /book/ at localhost:4321
pnpm check        # Check the site and the book
pnpm build        # Build the site, book, and search index into dist/
```

Run `pnpm preview` after the build to try book search. Stop the preview with `pnpm astro preview stop` if it started in the background. See [the book README](book/README.md) for manuscript checks, browser tests, and screenshots.

`SITE_URL` sets the public origin for canonical and social links and defaults to `https://www.pipalai.org`. `SITE_BASE` sets the path for the whole site and defaults to `/`. This build serves the book at `/pipal-website/book/`.

```sh
SITE_URL=https://example.org SITE_BASE=/pipal-website/ pnpm build
```

## Deploy

Build from the repository root and deploy `dist/` to the website Worker.

```sh
pnpm build
wrangler deploy
```

Once `https://www.pipalai.org/book/` serves the book, deploy the redirect Worker to the existing `book.pipalai.org` custom domain. It redirects old URLs to the corresponding paths on the website and keeps query strings.

```sh
wrangler deploy --config book/wrangler.jsonc
```

## Source map

```text
src/
  pages/        Homepage, Shade, and 404
  layouts/      Document head, fonts, and theme selection
  components/   Page sections, icons, and the illustrated tree
  data/         Site name, tagline, link helpers, and Shade palettes
  lib/          Logo paths and root growth
  styles/       Design tokens and shared styles
```

At build time, `src/lib/roots.ts` grows the hero illustration from the logo’s three roots. It scatters points through a shallow patch of soil. Each point draws its nearest root toward it until the root arrives. A branch thickens with the number of tips it feeds. A fixed seed gives every build the same SVG.

The manuscript, reading interface, and book tools live in [book/](book/).

Use the book’s pinned Pipal source when refreshing the screenshots. `public/new-chat.png` comes from Pipal’s README. The screenshots and licenses in `public/shade-assets/` and the Fira Code font in `src/assets/` come from `packages/web/src/extensions/shade/`. Check the names in `src/data/shade.ts` and colors in `src/styles/tokens.css` against Shade’s `themes/` directory.

## Social previews

`src/components/PageMeta.astro` writes the Open Graph and Twitter tags for both sites. The homepage uses `public/og.png`. The [book cover](book/README.md#repository-artwork) appears on book links with the title and summary of the page you share.

To refresh `public/shade-assets/social-preview.png`, run these commands from the repository root with the book’s Playwright Chromium installed. The script uses the tree, fonts, and colors from the built Shade page. The next build includes the new image.

```sh
pnpm astro build
node book/scripts/shade-preview.mjs
```

## Contributing

See the [repository guidelines](AGENTS.md) for the rules the page follows and the [commit message format](AGENTS.md#commit-messages).
