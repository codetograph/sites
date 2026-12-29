---
layout: ../../layouts/Docs.astro
title: Collections and merge kinds
description: How to describe each kind of synced data to RakaSync.
lead: A collection tells RakaSync what a kind of data is and how its changes merge. No app writes its own merge code.
---

## A collection

| Field | What it is |
| --- | --- |
| `name` | Lower-case name, such as `ledgerline.movements` |
| `kind` | `ledger` for immutable facts, `patch` for field-by-field records |
| `schemaVersion` | The version of the payload shape your app writes |
| `uniqueFields` | Optional. Fields that must be unique within a scope, such as `sku` |
| `encrypt` | Optional. Encrypt this collection when a codec is set. Default `true` |
| `apply(change, tx)` | Writes a synced change into your own tables |
| `validate(change)` | Optional. Return a string to refuse a change |

The `tx` your `apply` gets can't touch RakaSync's own tables, so collection code can't move a cursor or change the device id.

## Merge rules by kind of data

| Data | Example | Rule |
| --- | --- | --- |
| Ledger entries | Items added, moved, used | Kept from every device. They never conflict. |
| Stock counts | "I counted 8 on this shelf" | The latest count sets the base, and later movements add on top. |
| Descriptive fields | Names, prices, custom fields | The newest edit wins per field. The other value goes to the conflicts list. |
| Unique fields | SKU | A value another item already holds is held back and flagged while the rest applies. |
| Places | A box moved into another box | Moves replay in clock order, and a move that would put a box inside itself is skipped. |
| Derived data | Balances, search index | Never synced. Your app rebuilds it from synced data. |

Two helpers apply these rules for you: `effectiveQuantity` for counts and `buildPlaceTree` for place moves.

## Changing a collection over time

Devices on different app versions keep syncing, so the payload only grows. New fields are optional, and devices keep fields they don't understand rather than dropping them. A rename or type change is a new field written alongside the old one, or a new schema version.
