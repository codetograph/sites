---
layout: ../../layouts/Docs.astro
title: Search
description: Full-text search over things, fields, places and AI labels.
lead: Search names, field values and places as you type, with AI labels marked until someone confirms them.
---

## Searching

```ts
await ledgerline.search.query("scr gar");                      // Screws, Garage › Box A
await ledgerline.search.query("drill", { kinds: ["thing"], limit: 10 });
```

Every word must match the start of a word, so "scr gar" finds screws in the garage. Search runs on SQLite's full-text index and updates in the same write as the data.

## What's indexed

- Thing names
- Custom field values
- Place names
- Labels from box scans, marked unconfirmed until someone confirms them

## Rebuilding

The index can be rebuilt from the data at any time with `search.rebuildSearch()`.
