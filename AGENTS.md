# Repository guidelines

This repository is the Pipal website, the single page at www.pipalai.org, built with Astro. The book at book.pipalai.org holds the documentation. Keep the site to one page and link to the book for detail.

- Every claim on the page must match Pipal's README or the book. Check there before you change the copy.
- Write in the book's voice: plain words, real names, short sentences, no hype. The Voice section of the book's `AUTHORING.md` has the rules.
- Colors, type and spacing come from `src/styles/tokens.css`. Do not hard-code them. The values mirror the book's tokens, so change a shared value in both repositories.
- The logo paths in `src/lib/logo.ts` are copied from the brand file. Do not redraw them.
- `src/lib/roots.ts` grows the root illustrations at build time from a fixed seed. A change to the seed or the options changes the picture, so look at the result in light and dark, on a desktop and a phone.
- Run `pnpm check` and `pnpm build` before you report work as done.
- `pnpm preview` starts a background server. Stop it with `pnpm astro preview stop`.
- Do not add dependencies without asking.

Coding agents may create a Git commit only when the user explicitly asks for one.

## Commit messages

Start each commit message with a lowercase type and an optional scope in parentheses. Follow it with a colon, a space, and a short imperative subject, as in `feat(hero): add plate labels` or `docs: clarify setup`.
