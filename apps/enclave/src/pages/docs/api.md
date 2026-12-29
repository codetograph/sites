---
layout: ../../layouts/Docs.astro
title: Client API
description: The methods of PiriLock's app-facing client.
lead: createPiriLock returns the one object your app and its screens call.
---

## createPiriLock(options)

| Option | What it is |
| --- | --- |
| `keyStore` | Where device keys live: `secureStoreKeyStore`, `keyringKeyStore` or `memoryKeyStore` |
| `directory` | The key directory transport, usually `fetchTransport(url, getToken)` |
| `codec` | Optional. Unique fields per collection, for blind indexes |
| `hlc` | Optional. A clock for record timestamps |

## Setup and recovery

| Method | What it does |
| --- | --- |
| `state()` | `new`, `pairing` or `enrolled` |
| `setUpFirstDevice(label)` | Creates the identity on a new account's first device |
| `isRecoverySetUp()` | True once there's a passkey backup or a confirmed recovery code |
| `createRecoveryCode()` | Makes a code to show |
| `confirmRecoveryCode(lastGroup)` | Checks the last group and stores the sealed backup |
| `savePasskeyBackup(prfOutput, credentialId)` | Stores a backup unlocked by a passkey |
| `restoreWithRecoveryCode(code, label)` | Restores on a new device |
| `restoreWithPasskey(prfOutput, credentialId, label)` | Restores on a new device |

## Devices

| Method | What it does |
| --- | --- |
| `startPairing(label)` | New device: returns the QR text to show |
| `finishPairing()` | New device: true once the other device has accepted |
| `lookUpPairing(qr)` | Existing device: the device behind a scanned code |
| `acceptPairing(qr, label?)` | Existing device: adds the scanned device |
| `devices()` | Lists devices, with this one marked |
| `removeDevice(deviceId)` | Revokes a device and rotates the vault key |
| `refresh()` | Picks up new keys and rotations; call on each sync |

## Sealing

| Method | What it does |
| --- | --- |
| `codec()` | The codec, once recovery is set up |
| `codec.seal(op)` / `codec.open(op)` | Seals a change before push and opens it after pull |
| `codec.signPush(batchId, ops)` | Signs a pushed batch |
| `codec.verifyPull(batch, ops, certFor)` | Checks a pulled batch against its author's certificate |
