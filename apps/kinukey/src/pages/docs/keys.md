---
layout: ../../layouts/Docs.astro
title: Keys and algorithms
description: P-256 and Ed25519 in KinuKey, where each key lives, and what the phone's hardware really covers.
lead: P-256 and Ed25519, where each key lives, and what hardware really covers.
---

## Two keys with separate jobs

| Key | Algorithm | iPhone | Android |
| --- | --- | --- | --- |
| Holder, for signing in | P-256 with ES256 | Secure Enclave | StrongBox if the phone has one, otherwise its trusted environment (TEE) |
| Update, for signing the history | Ed25519 | Software key in the Keychain, on this device only | Software key, encrypted by a key in the Android Keystore |

did:webvh 1.0 requires Ed25519 for its signatures, and the Secure Enclave doesn't offer it. So the update key is a software key. It's in the app's memory while it signs, and it must never be described as a hardware key.

The two keys never stand in for each other. The holder key is listed for signing in only and can't change the identity.

## No quiet downgrade

Every key says what protects it.

| Level | Meaning |
| --- | --- |
| `hardware` | Made in secure hardware, and never leaves it |
| `os-protected` | A software key, encrypted at rest by the system's key store |
| `test` | Simulators and tests only |

You say which levels you accept. If the phone can't meet one, making the key fails and leaves nothing behind.

```ts
import { createNativeKeyProvider } from "@codetograph/kinukey-native-key-manager";

const keys = createNativeKeyProvider();
const holder = await keys.generate("holder", "P-256", {
  accept: ["hardware"],
  presence: "each-use",
});

holder.protection;    // "hardware"
holder.platformLevel; // for example "secure-enclave"
```

A holder key accepts only `hardware` unless you say otherwise. `presence: "each-use"` makes the phone ask for the person before every signature, and the phone enforces that itself.

There is no call that returns a private key.

## Signatures

- P-256 signatures are 64 bytes, `r` then `s`, over a SHA-256 hash.
- Phones return either of the two valid forms of `s`, so KinuKey accepts both, as ES256 does.
- Ed25519 follows RFC 8032.

Signatures are checked with `@noble/curves`.

## Known limits

- Hardware protection has been seen on one real iPhone. A real Android phone is still to come.
- A phone can claim that a key is in hardware. Checking that claim, called key attestation, isn't part of the first version.
- Neither algorithm resists a quantum computer. did:webvh 1.0 allows no other choice for histories.
