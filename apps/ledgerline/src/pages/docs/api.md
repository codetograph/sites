---
layout: ../../layouts/Docs.astro
title: API
description: Every part of the Ledgerline engine.
lead: createLedgerline returns one engine with a part for each job.
---

## createLedgerline(options)

| Option | What it is |
| --- | --- |
| `driver` | `openExpoDriver(file)` on React Native, `openNodeDriver()` in tests |
| `ids` | Required on React Native: `createExpoIds()` |
| `recognizer` | Optional. Recognizes box photos |
| `recognizerTimeoutMs` | Optional. How long a scan waits; a minute by default |

## places

`create({ name, parentId? })`, `rename(id, name)`, `get(id)`, `children(parentId)`, `descendants(id)`, `contents(id, { nested? })`, `path(id)`

## things

`create({ name, kind, placeId?, quantity? })`, `rename(id, name)`, `archive(id)`, `unarchive(id)`, `get(id)`, `locations(id)`, `list({ archived? })`

## movements

| Method | What it records |
| --- | --- |
| `add({ thingId, placeId, quantity? })` | More of a thing in a place |
| `move({ thingId, fromPlaceId?, toPlaceId, quantity? })` | A move between places |
| `use({ thingId, placeId?, quantity? })` | Things used up |
| `adjust({ thingId, placeId, count })` | The true count; returns null when it was already right |
| `remove({ thingId, as, placeId?, quantity? })` | Gone for good: `sold`, `given_away` or `broken` |
| `movePlace({ placeId, toPlaceId })` | A place moving, contents and all |
| `reverse(movementId)` | Undo, as a reversing movement |
| `get(id)`, `history({ thingId } or { placeId }, { limit? })` | Reading the ledger |

## catalog

`createType(name)`, `renameType(id, name)`, `types()`, `defineAttribute({ typeId, key, dataType })`, `attributes(typeId)`, `deleteAttribute(id)`, `setThingType(thingId, typeId)`, `setValue({ thingId, attributeId, value })`, `clearValue({ thingId, attributeId })`, `values(thingId)`, `findThings(attributeId, filter)`

## media

`attach(subject, photo)`, `list(subject)`, `remove(id)`. The app keeps the files.

## search

`query(text, { kinds?, limit? })`, `rebuildSearch()`

## scan

`start({ placeId, photo })`, `confirm(scanId, choices)`, `dismiss(scanId, itemIds?)`, `get(id)`, `list(placeId)`

## maintenance

`verify()` checks every rule; `rebuildBalances()` rebuilds counts from the ledger.

## subscribe(listener)

Calls `listener` after each write with the ids that changed, so the app can query them again. Returns a function that stops it.
