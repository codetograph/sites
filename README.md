# codetograph sites

Five static Astro sites, built with pnpm and hosted on Netlify.

| Folder | Site |
| --- | --- |
| `apps/codetograph` | codetograph.com |
| `apps/ledgerline` | tupledger.codetograph.com |
| `apps/datum` | rakasync.codetograph.com |
| `apps/enclave` | pirilock.codetograph.com |
| `apps/kinukey` | kinukey.codetograph.com |

Three folders still carry an engine's working name, because each folder is a base directory in Netlify and both have to change together. The Netlify projects are `tupledger-codetograph`, `rakasync-codetograph`, `pirilock-codetograph` and `kinukey-codetograph`.

Each app is its own project with its own lockfile and `netlify.toml`.

## Work on a site

```sh
cd apps/codetograph   # or apps/ledgerline, apps/datum, apps/enclave, apps/kinukey
pnpm install
pnpm dev              # local preview
pnpm build            # writes dist/
```

Node 22.23.4 or newer is needed locally (Astro 7). Netlify builds with Node 24.

## Netlify

Each site is its own Netlify site linked to this repo:

- Base directory: `apps/codetograph`, `apps/ledgerline`, `apps/datum`, `apps/enclave` or `apps/kinukey`
- Build command: `pnpm build`
- Publish directory: `dist` (relative to the base directory)

Both settings also live in each app's `netlify.toml`.

All of them build from `main`, each only when something in its own folder changed. A push to `main` goes live, so gather small fixes into one push.

## Paths the KinuKey site leaves free

People's identity histories share kinukey.codetograph.com with the site, so the site stays off these paths:

| Path | Who answers |
| --- | --- |
| `/dids/*`, `/v1/*` | The host of identity histories. Two forced, signed rules in `apps/kinukey/netlify.toml` pass everything on to it |
| `/.well-known/*` | The site, but only on purpose. Phones and other wallets look for files here |

No page, folder, redirect, catch-all or service worker may cover them. To take the host off the website, point both rules back at `/not-found.txt` with status 404. A docs version goes under `/docs/v1`, never `/v1`.

## Developers section

RakaSync, PiriLock and TupLedger have a docs area at `/docs`, and KinuKey has its developer pages at `/docs/developers`, written in Markdown under `src/pages/docs/` with the shared `src/layouts/Docs.astro` layout. The sidebar comes from each app's `src/docs-nav.ts`; add a page there when you add a file.

KinuKey's `/docs` is a guide for anyone: a front page and six short pages, one picture each, without code.

- The order and the short names are in `guide` in `apps/kinukey/src/docs-nav.ts`. Each page is an `.astro` file that uses `src/layouts/Guide.astro`.
- The drawings are SVG strings in `src/drawings.ts`, made while the site is built. Pink is what leaves the phone, or what's yours. A gray ring is what stays.
- Every page ends with one line on what has been tested, and a second one, `planned`, if something still has to happen before the first release. When something passes on a real phone or goes online, change that line, the developer pages and the labels on the home page together.
- The old addresses of the developer pages forward from `netlify.toml`, below the two forced rules.

## Logos

- codetograph keeps its own logo (`apps/codetograph/public/logo.png` and its favicons). Product logos never replace it.
- Each product site has its logo at `public/logo.svg`. It shows in the header, the hero (not on phones, where the header sits just above it) and the docs header. `favicon.svg`, `favicon-32x32.png` and `apple-touch-icon.png` are the same artwork centred on a square.
- The product cards on codetograph.com use copies in `apps/codetograph/public/products/`. When a logo changes, change both.
- GanuKeep, the first product, has no site yet. Its coming soon card shows its logo (`public/products/ganukeep.svg`) and a picture of a home in the app (`public/products/ganukeep-home.webp`, see-through background). When it's ready, the full card replaces this one.
- Load a logo with `<img>`, never inline: every file uses the same `title` and `product-gradient` ids. Set its height and leave the width automatic so it keeps its shape. Don't recolor it.
- The sites have a dark theme only. The logos also read on white, for light browser tabs.

## Motion

- codetograph: the hero's neural orb (glowing nodes and links with light pulses) is drawn on a canvas. It shows one still frame under Reduce Motion, pauses when off screen or in a background tab, and draws fewer nodes on phones.
- TupLedger: the hero's ledger card adds a row every few seconds. It holds still under Reduce Motion and pauses when off screen.
- RakaSync, PiriLock and KinuKey: no animation beyond the shared fade-up on scroll, which is skipped under Reduce Motion.
