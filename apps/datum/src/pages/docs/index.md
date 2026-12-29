---
layout: ../../layouts/Docs.astro
title: Getting started
description: Add RakaSync's offline sync to an app that keeps its data in SQLite.
lead: Add offline sync to an app that already keeps its data in SQLite. You keep your tables; RakaSync carries the changes.
---

RakaSync was called Datum until December 2026. The packages and the names in code still say `datum`.

## 1. Install

```bash
pnpm add @codetograph/datum
```

Pick the SQL driver for your platform: `@codetograph/datum/expo` for React Native, `@codetograph/datum/node` for tests and scripts, and `@codetograph/datum/tauri` for desktop.

## 2. Describe what syncs

Each collection names a kind of data and how it merges. Ledger entries are kept from every device; patch records merge field by field. See [Collections and merge kinds](/docs/collections/).

```ts
const things = {
  name: "things",
  kind: "patch",
  schemaVersion: 1,
  uniqueFields: ["sku"],
  async apply(change, tx) {
    // write the synced fields into your own table
  },
};
```

## 3. Create the engine

RakaSync adds its own `_datum_` tables to your app's SQLite file and keeps its schema version in `_datum_meta`, never in `PRAGMA user_version`, which stays yours. Pass your write queue so your app and RakaSync take turns on one connection.

```ts
const datum = await createDatum({
  driver,                 // your SQLite driver
  queue,                  // optional: your app's write queue
  collections: [things],
  codec,                  // optional: encrypts each change
});
```

## 4. Record a change in the same write

Call `datum.record()` inside the transaction that changes your row. If the write fails, nothing is queued, and a malformed change rolls your row back too.

```ts
await queue.write(async (tx) => {
  await tx.run("UPDATE things SET name = ? WHERE id = ?", [name, id]);
  await datum.record(tx, {
    collection: "things",
    entityId: id,
    scope: { workspace, store },
    payload: { fields: { name } },
  });
});
```

## 5. Start syncing

The sync loop pushes and pulls on start, a few seconds after a write, every minute, on return to the foreground and on "Sync now".

```ts
const transport = createHttpTransport({ baseUrl, getToken });
const loop = new SyncLoop(datum, transport);
await loop.start();

if (!(await datum.bootstrapped())) {
  // keep inventory screens read-only until the first full pull
}
```
