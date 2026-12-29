---
layout: ../../layouts/Docs.astro
title: How it works
description: How RakaSync records, orders and merges changes between offline devices.
lead: RakaSync moves changes, not rows. Every device ends up with the same data, whatever order the changes arrive in.
---

## Changes, not snapshots

Each change says what happened: a movement added, a field set, a thing archived. Ledger entries are immutable facts, and records travel as patches that carry only the fields that changed. A newer edit to one field never wipes another device's edit to a different field.

Every change has its own id (a ULID), so a push retried after a lost answer changes nothing.

## Two clocks, two jobs

- **A hybrid logical clock** decides who wins a conflict. It stays close to real time, never goes backwards, and anything that saw another change always sorts after it. A clock written as text sorts the same way, so SQLite and Postgres can order it with a normal index.
- **A server sequence number** decides what a device has already pulled. Every accepted change gets the next number in commit order, and devices pull everything above their cursor.

Wall clocks are never used for the cursor, because a device with a slow clock would write "in the past" below cursors that have already moved on. A clock more than a day ahead is refused.

## One ordered feed

Devices pull one feed for all collections, so a movement never arrives before the thing it refers to. The server hands out sequence numbers so that they commit in order, and a pull never steps past a push that is still being written.

## Merging on the device

Every change, a device's own and other devices', goes through one set of rules, chosen by the collection's kind. Changes apply once, ledger facts merge by union, and patch fields merge one by one with the newest clock winning. A value that loses to an edit made at the same time goes to the conflicts list, so a person can put it back.

## What the server checks

The server takes workspace, user and device from the access token, never from the request. It checks each change against the collection's write rights for its scope, sends a staff device only its own store's data, and refuses a second item with the same unique value.

## Offline limits

Two devices that are both offline can't check each other. When both sell the last units, RakaSync keeps both sales, because the ledger must record what really happened, and the negative count is flagged for a person to fix with a stock count.
