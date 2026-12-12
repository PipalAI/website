# Pipal website

[www.pipalai.org](https://www.pipalai.org/) is a single-page field guide to Pipal, a self-hosted chat workspace built on Pi Durable. It introduces the project and points readers to [the book](https://book.pipalai.org/) and [the source](https://github.com/PipalAI/pipal).

The opening tree animates with CSS and stays still when reduced motion is enabled. The routine planner runs entirely in your browser. Copy a prompt into a connected Pipal chat to create a real routine.

## Local development

Use Node.js 22.23.4 or later and pnpm 12. Run these commands from the repository root.

```sh
pnpm install      # Install the site dependencies
pnpm dev          # Start the Astro dev server
pnpm check        # Check Astro components and TypeScript
pnpm build        # Write the static site to dist/
```

For deployment, `SITE_URL` sets the public origin for canonical and social links (default `https://www.pipalai.org`). `SITE_BASE` sets the path where the site is hosted (default `/`). Set either variable before building, as in this subpath deployment.

```sh
SITE_URL=https://example.org SITE_BASE=/pipal-website/ pnpm build
```

## Source map

```text
src/
  pages/        Home page and 404
  layouts/      Document head, fonts, and theme selection
  components/   Page sections, icons, and the illustrated tree
  data/         Site name, tagline, and link helpers
  lib/          Logo paths and root growth
  styles/       Design tokens and shared styles
```

At build time, `src/lib/roots.ts` grows the hero illustration from the logo’s three roots. It scatters points through a shallow patch of soil. Each point draws its nearest root toward it until the root arrives. A branch thickens with the number of tips it feeds. A fixed seed gives every build the same SVG.

## Contributing

See the [repository guidelines](AGENTS.md) for the rules the page follows and the [commit message format](AGENTS.md#commit-messages).
