---
layout: ../../layouts/Docs.astro
title: Places and moving boxes
description: Nested places, contents and moving a box with everything in it.
lead: Places nest to any depth, and moving a place carries everything inside it.
---

## Building a tree

```ts
const garage = await ledgerline.places.create({ name: "Garage" });
const shelf = await ledgerline.places.create({ name: "Shelf 2", parentId: garage.id });
const box = await ledgerline.places.create({ name: "Box A", parentId: shelf.id });

await ledgerline.places.path(box.id);         // Garage › Shelf 2 › Box A
await ledgerline.places.children(garage.id);  // Shelf 2
await ledgerline.places.descendants(garage.id);
```

## What's inside

```ts
await ledgerline.places.contents(garage.id);                    // everything below the garage
await ledgerline.places.contents(garage.id, { nested: false }); // only what sits directly in it
```

## Moving a box

Moving a place is a movement of the place itself. Its contents follow, and their history stays intact.

```ts
await ledgerline.movements.movePlace({ placeId: box.id, toPlaceId: attic.id });
```

Pass `toPlaceId: null` to make a place top-level. A move that would put a box inside itself is refused.
