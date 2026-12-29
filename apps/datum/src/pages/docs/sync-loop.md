---
layout: ../../layouts/Docs.astro
title: The sync loop
description: When RakaSync pushes and pulls, and how it recovers from failures.
lead: SyncLoop decides when a sync cycle runs. Each cycle pushes what's pending, then pulls the feed page by page.
---

## When it runs

```ts
const loop = new SyncLoop(rakaSync, transport, {
  afterWriteMs: 3000,   // wait after a write, so a burst goes in one push
  intervalMs: 60000,    // background interval while the app is open
});

await loop.start();
loop.notifyWrite();   // after a local write
loop.onForeground();  // when the app comes back
await loop.syncNow(); // the "Sync now" button
```

Cycles run one at a time. After a failure the loop backs off with jitter. It stops on a refused token until you call `resume()`, and on an app version the server no longer accepts.

## What a cycle does

`runCycle` pushes everything pending and records the server's answer for each change. Accepted changes are kept a while as sent, so a value can still be read back; refused ones leave the queue and go to the conflicts list. Then it pulls the feed page by page, moving the cursor only forward.

Every step is safe to repeat, so a cycle cut short is finished by the next one.

## The first pull

Until the first full pull finishes, `rakaSync.bootstrapped()` is false. Keep screens read-only until then, so nobody "fixes" a count that only looks like zero.

## Signing in

`SyncSession` signs in, keeps tokens in your `TokenStore` (the keychain, never SQLite), renews them early, and gives a transport that refreshes and retries once on a refused token. Access tokens last 15 minutes; refresh tokens last 60 days, work once and rotate.

Sign-in is a pluggable step. The passwordless method isn't chosen yet, so the only method that ships is a test method for local runs.

## Restored devices

A device proposes its id at sign-in. If that id is already registered, as happens with a restored backup, the server gives it a new one. Pass it to `rakaSync.adoptDeviceId()`, which parks any unsent changes for the person to reapply.
