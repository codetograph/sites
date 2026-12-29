---
layout: ../../layouts/Docs.astro
title: Client API
description: Everything @codetograph/datum exports, grouped by job.
lead: The functions your app calls to record, apply and sync changes. Types come with the package.
---

## createDatum(options)

Opens the engine on your database and runs its migrations.

| Option | What it is |
| --- | --- |
| `driver` | Your SQL driver, from `/expo`, `/node` or `/tauri` |
| `queue` | Optional. Your app's write queue, so both engines share one connection |
| `collections` | Each collection's name, kind, unique fields and `apply` |
| `codec` | Optional. Seals each change before it leaves the device |
| `deviceId` | Optional. Only for a brand-new database |

## The engine

| Method | What it does |
| --- | --- |
| `datum.record(tx, change)` | Queues a change inside your own write |
| `datum.applyRemote(op)` | Applies a change from another device; anything it can't apply goes to the conflicts list instead of throwing |
| `datum.conflicts()` | Lists changes that need a person |
| `datum.bootstrapped()` | True once the first full pull has finished |
| `datum.adoptDeviceId(id)` | Takes the id the server gives a restored device and parks unsent changes |

## Syncing

| Export | What it does |
| --- | --- |
| `new SyncLoop(datum, transport, options?)` | Decides when cycles run: `start()`, `stop()`, `notifyWrite()`, `onForeground()`, `syncNow()`, `resume()`, `subscribe()` |
| `runCycle(datum, transport, options?)` | One push and pull, safe to repeat |
| `createHttpTransport({ baseUrl, getToken })` | The default transport, over fetch |
| `new SyncSession({ baseUrl, tokens })` | Signs in and keeps tokens renewed |

## Helpers

| Export | What it does |
| --- | --- |
| `effectiveQuantity(entries)` | The current count from stock counts and movements |
| `buildPlaceTree(moves)` | Replays place moves and skips any move that would make a loop |
| `createUlid` | A sortable unique id |

## Drivers

| Entry point | For |
| --- | --- |
| `@codetograph/datum/expo` | expo-sqlite on iOS and Android |
| `@codetograph/datum/node` | Node's built-in SQLite, for tests |
| `@codetograph/datum/tauri` | Tauri plugin-sql on desktop |
