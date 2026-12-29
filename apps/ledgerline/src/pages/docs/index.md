---
layout: ../../layouts/Docs.astro
title: Getting started
description: Add TupLedger's inventory engine to an Expo app.
lead: Track things in nested places on an append-only ledger, in an Expo app on iOS and Android.
---

## 1. Install

```bash
npx expo install @codetograph/tupledger expo-sqlite expo-crypto
```

## 2. Open the engine

Open each database once and share the engine across your app. Two engines on the same file wouldn't take turns writing.

```ts
import { createTupLedger } from "@codetograph/tupledger";
import { createExpoIds, openExpoDriver } from "@codetograph/tupledger/expo";

const tupLedger = await createTupLedger({
  driver: await openExpoDriver("inventory.db"),
  ids: createExpoIds(),
});
```

## 3. Add places and things

```ts
const garage = await tupLedger.places.create({ name: "Garage" });
const box = await tupLedger.places.create({ name: "Box A", parentId: garage.id });

const screws = await tupLedger.things.create({
  name: "Screws",
  kind: "stock",   // counted; "unique" is one specific item
  placeId: box.id,
  quantity: 50,
});
```

## 4. Record movements and search

```ts
await tupLedger.movements.use({ thingId: screws.id, placeId: box.id, quantity: 5 });

await tupLedger.places.contents(garage.id); // 45 screws, in Box A
await tupLedger.search.query("scr gar");    // Screws, Garage › Box A
```

Rules the engine enforces fail with a `TupLedgerError` that carries a `code`.

## Testing

`openNodeDriver()` from `@codetograph/tupledger/node` runs the same engine on Node's built-in SQLite, in memory by default.
