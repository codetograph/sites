---
layout: ../../layouts/Docs.astro
title: Core concepts
description: Things, places, movements and balances in Ledgerline.
lead: Four building blocks cover any app that tracks things in places, from a garage to a shop.
---

## Things

Any item. A **stock** thing is counted, like 50 screws. A **unique** thing is one specific item, like a drill, and always moves with quantity 1.

## Places

Places nest to any depth: house, garage, shelf, box. A place can move too, and its contents go with it.

## Movements

The ledger. Every add, move, use, adjustment or removal is a new row, and rows are never edited or deleted. SQLite itself refuses any change to a movement. Undo is a reversing movement.

| Reason | Means |
| --- | --- |
| `added` | More of a thing arrived in a place |
| `moved` | It went from one place to another |
| `used` | It was used up |
| `adjusted` | A count corrected it |
| `removed` | It left for good: sold, given away or broken |

## Balances

Current counts per thing per place are updated in the same transaction as each movement, so they're always instant. They can be rebuilt from the ledger at any time with `maintenance.rebuildBalances()`, and `maintenance.verify()` checks every rule.

## Ids

Everything gets a ULID, so offline devices can sync later without clashing ids.
