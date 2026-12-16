# The Pipal Book

[![The Pipal Book, an illustrated guide with a botanical map of Pipal's architecture.](public/social-preview.png)](https://www.pipalai.org/book/)

An illustrated guide to Pipal, a self-hosted AI chat workspace built with Pi, Hono, and Svelte. The tour follows the architecture in reading order. Deep dives point to the code at the pinned revision.

[Read the book](https://www.pipalai.org/book/) · [Browse the contents](https://www.pipalai.org/book/contents/) · [Pipal source](https://github.com/PipalAI/pipal)

## Run and build

Use Node.js 26 and the pnpm version in `package.json`. From the [repository root](../README.md), run `pnpm install --frozen-lockfile` and `pnpm dev` to develop the homepage and book together. The book opens at `http://localhost:4321/book/`.

Run book commands from this directory.

```sh
pnpm check
pnpm build
pnpm test
```

The book and its Pagefind index land in `../dist/book/`. Run `pnpm preview` from the repository root to serve the whole site. Run `pnpm exec playwright install chromium` to set up the browser for tests and screenshots. Use `pnpm shoot / /style-guide/` to capture book pages without opening a port.

To build the book on its own for another origin and path, set the book's output directory as well.

```sh
BOOK_SITE=https://example.com BOOK_BASE=/pipal-book/ BOOK_OUT_DIR=dist pnpm build
```

Serve the contents of `dist/` at `/pipal-book/`, with directory indexes and `404.html` as the error page. The book serves its fonts and search index locally.

## Repository map

| Path | Contents |
| --- | --- |
| `AUTHORING.md` | Chapter structure, prose conventions, and component reference |
| `src/data/book.ts` | Parts, chapter order, reading paths, and pinned revisions |
| `src/content/chapters/` | Chapter MDX and glossary frontmatter |
| `src/content/examples/style-guide.mdx` | The rendered reference for chapter authors |
| `src/components/mdx/` | Components available to chapter MDX |
| `src/components/interactive/` | Interactive figures |
| `src/components/book/`, `src/layouts/`, `src/pages/` | Site furniture, reading layout, and routes |
| `src/styles/` | Design tokens and book styles |
| `scripts/` | Source sync, manuscript checks, and screenshots |
| `.source/` | Local, read-only evidence for quotes and citations |

## Update the pinned revision

1. Update `pipal.commit` and its date in `src/data/book.ts`. Update the Pi version and commit if Pipal changed its pins.
2. Make sure the target commit exists in your Pipal checkout and its matching Pi packages are installed. Run `pnpm source:sync`. It uses the `pipal` checkout next to the website repository by default. Set `PIPAL_REPO` to use another checkout. It archives tracked files at the commit and skips the checkout’s `data/` and `config.toml`.
3. Run `pnpm build` to list mismatched excerpts before rendering the pages. Use `pnpm check:book` to also check chapter citations and structure, then update the prose and quotes against `.source/`.
4. Run `pnpm check` and rebuild. Use `pnpm check:book [files…] --strict` when every chapter should be present.

A build from a fresh clone can render without `.source/`. Sync the snapshot before editing or verifying quoted code.

## Repository artwork

`public/social-preview.png` is the README banner and the preview image for shared links to the book and its chapters. It uses the book's cover illustration, fonts, and design tokens. Run these commands to regenerate the PNG after changing the cover.

```sh
pnpm build
node scripts/social-preview.mjs
```
