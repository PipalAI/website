# Repository guidelines

This repository serves the Pipal homepage and The Pipal Book at www.pipalai.org. Keep the homepage to one page and link to the book at `/book/` for detail. See [book/AGENTS.md](book/AGENTS.md) for work on the book.

- Every claim on the page must match Pipal's README or the book. Check there before you change the copy.
- Write in the book's voice. Use plain words, real names, and short sentences. See the [Voice section](book/AUTHORING.md#voice).
- Colors, type and spacing come from `src/styles/tokens.css`. Do not hard-code them. Update shared values in both `src/styles/tokens.css` and `book/src/styles/tokens.css`.
- The logo paths in `src/lib/logo.ts` are copied from the brand file. Do not redraw them.
- `src/lib/roots.ts` grows the root illustrations at build time from a fixed seed. A change to the seed or the options changes the picture, so look at the result in light and dark, on a desktop and a phone.
- Run `pnpm check` and `pnpm build` before you report work as done.
- `pnpm preview` starts a background server. Stop it with `pnpm astro preview stop`.
- Do not add dependencies without asking.

Coding agents may create a Git commit only when the user explicitly asks for one.

## Commit messages

Start each commit message with a lowercase type and an optional scope in parentheses. Follow it with a colon, a space, and a short imperative subject, as in `feat(hero): add plate labels` or `docs: clarify setup`.
