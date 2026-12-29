---
layout: ../../layouts/Docs.astro
title: How it works
description: PiriLock's keys, sealed envelopes and how devices share access.
lead: Every change is sealed on the device with the current key of its vault, then handed to your sync engine as an envelope the server can route but not read.
---

## Four layers of keys

| Layer | Key | Where it lives |
| --- | --- | --- |
| Person | Identity key: Ed25519 + ML-DSA-65 | Your devices, plus sealed backups |
| Device | Device keys: X25519 + ML-KEM-768 for receiving keys, plus a signing key | The platform's secure storage |
| Vault | A 256-bit symmetric key, numbered by epoch | Wrapped once for each device |
| Change | Derived for each change with HKDF | Never stored |

The identity key signs a certificate for each device. A new vault epoch starts whenever a device is removed, and its key is wrapped only to the devices that remain.

## The sealed envelope

| Field | Visible to the server |
| --- | --- |
| Format version, vault, epoch | Yes, to pick the right key |
| Change id, author device | Yes, for ordering and duplicates |
| Nonce and ciphertext | Ciphertext only |
| Batch signature | Yes, one hybrid signature per pushed batch |

Each envelope is bound to its change, so ciphertext moved onto another change fails to open. A post-quantum signature is about 3.3 KB, so PiriLock signs each pushed batch once instead of every change.

## Unique fields

For a field that must be unique, like a SKU, each device sends a keyed hash of the value. The key never leaves your devices, so the server can refuse a duplicate without seeing the value. It does learn that two records share a value.

## Rotation while offline

Two devices can rotate the vault at the same time while offline. A fixed rule picks the winning epoch, and devices keep the keys from both sides, so no change becomes unreadable.
