---
layout: ../../layouts/Docs.astro
title: Security model
description: What PiriLock protects, from whom, and what it leaves to you.
lead: What PiriLock protects, from whom, and what it leaves to you.
published: false
---

> **Not reviewed yet.** PiriLock hasn't had an outside security review. Every release stays marked experimental until that review, which comes before 1.0.

## Algorithms

| Purpose | Algorithm |
| --- | --- |
| Key exchange | X25519 + ML-KEM-768 (X-Wing) |
| Signatures | Ed25519 + ML-DSA-65 |
| Data | XChaCha20-Poly1305 with 256-bit keys |
| Key derivation | HKDF-SHA256 |

Each classical algorithm is paired with a post-quantum one, so an attacker has to break both. PiriLock builds only on existing primitives from the noble libraries, checked against published test vectors on every change.

## Who it defends against

| Attacker | PiriLock's answer |
| --- | --- |
| A curious or breached server | Payloads are sealed, every key record and batch is signed, and each envelope is bound to its change |
| Harvest now, decrypt later | Post-quantum key exchange and signatures alongside the classical ones |
| A network attacker | HTTPS, plus everything above |
| A lost, locked device | Keys stay behind the device lock; remove it from another device and the keys rotate |
| A removed device | Can't read anything sealed after the rotation |
| Guessing a recovery code | 160-bit codes and rate-limited lookups |

## What it doesn't protect against

- An unlocked or compromised device, or malware on it
- Malicious code in the app or its dependencies
- Data a removed device synced before it was removed
- Losing every device and every backup: the data is gone by design

## What the server still learns

Which devices sync and when, padded sizes and counts, collection names, change ids and timestamps needed for ordering, when two records share a unique value, and how many devices there are. Ids look random and changes are padded and batched, but timing can't be fully hidden.

## Known limits in version 1

- The key for unique-field hashes isn't rotated when a device is removed.
- The JavaScript primitives don't claim constant-time execution.
- A new device replays the full encrypted history, which is slow for large vaults.
