---
layout: ../../layouts/Docs.astro
title: Getting started
description: Add TupLedger's inventory engine to an Expo app.
lead: Track things in nested places on an append-only ledger, in an Expo app on iOS and Android.
---

TupLedger was called Ledgerline until December 2026. The package and the names in code still say `ledgerline`.

## 1. Install

```bash
npx expo install @codetograph/ledgerline expo-sqlite expo-crypto
```

## 2. Open the engine

Open each database once and share the engine across your app. Two engines on the same file wouldn't take turns writing.

```ts
import { createLedgerline } from "@codetograph/ledgerline";
import { createExpoIds, openExpoDriver } from "@codetograph/ledgerline/expo";

const ledgerline = await createLedgerline({
  driver: await openExpoDriver("inventory.db"),
  ids: createExpoIds(),
});
```

## 3. Add places and things

```ts
const garage = await ledgerline.places.create({ name: "Garage" });
const box = await ledgerline.places.create({ name: "Box A", parentId: garage.id });

const screws = await ledgerline.things.create({
  name: "Screws",
  kind: "stock",   // counted; "unique" is one specific item
  placeId: box.id,
  quantity: 50,
});
```

## 4. Record movements and search

```ts
await ledgerline.movements.use({ thingId: screws.id, placeId: box.id, quantity: 5 });

await ledgerline.places.contents(garage.id); // 45 screws, in Box A
await ledgerline.search.query("scr gar");    // Screws, Garage › Box A
```

Rules the engine enforces fail with a `LedgerlineError` that carries a `code`.

## Testing

`openNodeDriver()` from `@codetograph/ledgerline/node` runs the same engine on Node's built-in SQLite, in memory by default.
