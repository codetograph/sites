---
layout: ../../layouts/Docs.astro
title: Protocol spec
description: A guide to PiriLock's protocol specification.
lead: The protocol spec defines every key, envelope and record, so anyone can check PiriLock's work or build a compatible client.
published: false
---

The full spec will be published with the source at the first public release. It covers:

| Section | What it defines |
| --- | --- |
| Algorithms | Suite 1: hybrid key exchange, hybrid signatures, the data cipher and encoding |
| Keys | Identity, device and vault keys, device certificates, wraps and per-change keys |
| Envelope | The sealed envelope, batch signatures and the blind index for unique fields |
| Directory | What the key directory stores and serves, and what devices check |
| Enrolment | The first device and pairing by QR code |
| Revocation and rotation | Removing devices and the tie-break for offline rotations |
| Recovery | Backup blobs, recovery codes, passkey backups and restore |
| Versioning | How formats change without breaking older devices |

Every format in the spec has test vectors. See [Test vectors](/docs/test-vectors/).
