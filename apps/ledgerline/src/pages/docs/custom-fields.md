---
layout: ../../layouts/Docs.astro
title: Custom fields
description: Thing types and typed custom fields in Ledgerline.
lead: Each app defines its own types and fields, like a serial number at home or a SKU in a shop.
---

## Types and fields

```ts
const tool = await ledgerline.catalog.createType("Tool");
const serial = await ledgerline.catalog.defineAttribute({
  typeId: tool.id,
  key: "serial",
  dataType: "text",   // "text", "number" or "date"
});

await ledgerline.catalog.setThingType(drill.id, tool.id);
await ledgerline.catalog.setValue({ thingId: drill.id, attributeId: serial.id, value: "DR-2041" });
```

Values live in their own table with typed columns, so they can be searched and filtered.

## Finding things by value

```ts
await ledgerline.catalog.findThings(serial.id, { equals: "DR-2041" });
await ledgerline.catalog.findThings(price.id, { min: 10, max: 50 });
```

## Removing a field

A field that still has values can't be deleted. Clear its values with `catalog.clearValue()` first, then call `catalog.deleteAttribute()`.
