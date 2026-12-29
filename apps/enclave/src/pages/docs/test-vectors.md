---
layout: ../../layouts/Docs.astro
title: Test vectors
description: The test vectors every PiriLock release must pass.
lead: Every primitive and every PiriLock format has checked-in test vectors that run on every change.
published: false
---

Vectors are generated from fixed seeds and never contain real keys. Any implementation can run them to check it matches.

## Primitives

| File | Source |
| --- | --- |
| `ml-kem-768.json` | NIST ACVP |
| `ml-dsa-65.json` | NIST ACVP |
| `x25519.json` | RFC 7748 |
| `ed25519.json` | RFC 8032 |
| `xchacha20poly1305.json` | draft-irtf-cfrg-xchacha |
| `hkdf-sha256.json` | RFC 5869 |
| `x-wing.json` | draft-connolly-cfrg-xwing-kem |

## PiriLock formats

| File | Checks |
| --- | --- |
| `lp-encoding.json` | Length-prefixed encoding |
| `hybrid-signature.json` | Combined classical and post-quantum signatures |
| `device-cert.json` | Device certificates |
| `wrap.json` | Vault keys wrapped to a device |
| `envelope.json` | Sealed envelopes |
| `batch.json` | Batch signatures |
| `blind-index.json` | Keyed hashes for unique fields |
| `backup.json` | Backup blobs |
| `rotation-tiebreak.json` | The winner between two offline rotations |
