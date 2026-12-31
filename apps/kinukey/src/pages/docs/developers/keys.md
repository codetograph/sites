---
layout: ../../../layouts/Docs.astro
title: Keys and algorithms
description: P-256 and Ed25519 in KinuKey, where each key lives, and what the phone's hardware really covers.
lead: P-256 and Ed25519, where each key lives, and what hardware really covers.
---

## Keys with separate jobs

| Key | Algorithm | iPhone | Android |
| --- | --- | --- | --- |
| Holder, for signing in and sharing | P-256 with ES256 | Secure Enclave | StrongBox if the phone has one, otherwise its trusted environment (TEE) |
| First update key, for the history's first entry | Ed25519 | Software key in the Keychain, removed after it has signed | Software key, encrypted by a key in the Android Keystore, removed after it has signed |
| Next key, for each later entry | Ed25519 | Sealed in the recovery kit, off the phone | The same |
| The people's next key, if the person chose people | Ed25519 | In three pieces, one with each person | The same |

did:webvh 1.0 requires Ed25519 for its signatures, and the Secure Enclave doesn't offer it. So update keys are software keys. They're in the app's memory while they sign, and must never be described as hardware keys.

The keys never stand in for each other. The holder key is listed for signing in only and can't change the identity. After the first entry, no key on the phone can.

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

## The recovery kit

The next key is made in memory, sealed into the kit and wiped. The file is sealed with XChaCha20-Poly1305. Its key comes from the recovery code through HKDF-SHA256, with a random salt.

The code is 120 random bits, written as six groups of four. It uses 32 signs and leaves out I, L, O and U. Nobody can guess it, so a slow password function would add nothing.

A card backup is a separate file. The phone can lock one at any time without knowing the code, and only the code opens it.

## Signatures

- P-256 signatures are 64 bytes, `r` then `s`, over a SHA-256 hash.
- Phones return either of the two valid forms of `s`, so KinuKey accepts both, as ES256 does.
- Ed25519 follows RFC 8032.

Signatures are checked with `@noble/curves`, and the kit is sealed with the other noble libraries.

## Known limits

- Hardware protection has been seen on one real iPhone. A real Android phone is still to come.
- A phone can claim that a key is in hardware. Checking that claim, called key attestation, isn't part of the first version.
- Neither algorithm resists a quantum computer. did:webvh 1.0 allows no other choice for histories.
