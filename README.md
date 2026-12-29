# codetograph sites

Two static Astro sites, built with pnpm and hosted on Netlify.

| Folder | Site |
| --- | --- |
| `apps/codetograph` | codetograph.com |
| `apps/ledgerline` | ledgerline.codetograph.com |

Each app is its own project with its own lockfile and `netlify.toml`.

## Work on a site

```sh
cd apps/codetograph   # or apps/ledgerline
pnpm install
pnpm dev              # local preview
pnpm build            # writes dist/
```

Node 22.23.4 or newer is needed locally (Astro 7). Netlify builds with Node 24.

## Netlify

Each site is its own Netlify site linked to this repo:

- Base directory: `apps/codetograph` or `apps/ledgerline`
- Build command: `pnpm build`
- Publish directory: `dist` (relative to the base directory)

Both settings also live in each app's `netlify.toml`.

## Motion

- codetograph: the hero's neural orb (glowing nodes and links with light pulses) is drawn on a canvas. It shows one still frame under Reduce Motion, pauses when off screen or in a background tab, and draws fewer nodes on phones.
- Ledgerline: the hero's ledger card adds a row every few seconds. It holds still under Reduce Motion and pauses when off screen.
