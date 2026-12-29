# codetograph sites

Four static Astro sites, built with pnpm and hosted on Netlify.

| Folder | Site |
| --- | --- |
| `apps/codetograph` | codetograph.com |
| `apps/ledgerline` | tupledger.codetograph.com |
| `apps/datum` | rakasync.codetograph.com |
| `apps/enclave` | pirilock.codetograph.com |

TupLedger was called Ledgerline, RakaSync was called Datum and PiriLock was called Enclave. The folders keep the old names. The Netlify projects are `tupledger-codetograph`, `rakasync-codetograph` and `pirilock-codetograph`, and each keeps its old web address as a domain alias so that old links forward.

Each app is its own project with its own lockfile and `netlify.toml`.

## Work on a site

```sh
cd apps/codetograph   # or apps/ledgerline, apps/datum, apps/enclave
pnpm install
pnpm dev              # local preview
pnpm build            # writes dist/
```

Node 22.23.4 or newer is needed locally (Astro 7). Netlify builds with Node 24.

## Netlify

Each site is its own Netlify site linked to this repo:

- Base directory: `apps/codetograph`, `apps/ledgerline`, `apps/datum` or `apps/enclave`
- Build command: `pnpm build`
- Publish directory: `dist` (relative to the base directory)

Both settings also live in each app's `netlify.toml`.

## Developers section

RakaSync, PiriLock and TupLedger each have a docs area at `/docs`, written in Markdown under `src/pages/docs/` with the shared `src/layouts/Docs.astro` layout. The sidebar comes from each app's `src/docs-nav.ts`; add a page there when you add a file.

## Logos

- codetograph keeps its own logo (`apps/codetograph/public/logo.png` and its favicons). Product logos never replace it.
- Each product site has its logo at `public/logo.svg`. It shows in the header, the hero (not on phones, where the header sits just above it) and the docs header. `favicon.svg`, `favicon-32x32.png` and `apple-touch-icon.png` are the same artwork centred on a square.
- The product cards on codetograph.com use copies in `apps/codetograph/public/products/`. When a logo changes, change both.
- Load a logo with `<img>`, never inline: every file uses the same `title` and `product-gradient` ids. Set its height and leave the width automatic so it keeps its shape. Don't recolor it.
- The sites have a dark theme only. The logos also read on white, for light browser tabs.

## Motion

- codetograph: the hero's neural orb (glowing nodes and links with light pulses) is drawn on a canvas. It shows one still frame under Reduce Motion, pauses when off screen or in a background tab, and draws fewer nodes on phones.
- TupLedger: the hero's ledger card adds a row every few seconds. It holds still under Reduce Motion and pauses when off screen.
- RakaSync and PiriLock: no animation beyond the shared fade-up on scroll, which is skipped under Reduce Motion.
