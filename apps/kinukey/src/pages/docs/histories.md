---
layout: ../../layouts/Docs.astro
title: Identity histories
description: Create a did:webvh identity history, replace its keys and check it, using test keys.
lead: Create one, replace its keys and check it, using test keys.
---

KinuKey's identities use [did:webvh](https://identity.foundation/didwebvh/) version 1.0. A history is a list of signed entries. Each entry holds a hash of the one before it, the current public keys and a commitment to the next key.

## Create one

These samples use `TestKeyProvider`, which keeps software keys in memory. On a phone, `createNativeKeyProvider()` takes its place.

```ts
import { createDid } from "@codetograph/kinukey-did-webvh";
import { TEST_ACCEPT, TestKeyProvider } from "@codetograph/kinukey-test-fixtures";

const keys = new TestKeyProvider();
const holder = await keys.generate("holder", "P-256", { accept: TEST_ACCEPT.holder });
const update = await keys.generate("update", "Ed25519", { accept: TEST_ACCEPT.update });
const next = await keys.generate("update", "Ed25519", { accept: TEST_ACCEPT.update });

const first = await createDid(keys, {
  domain: "id.example.com",
  path: ["dids", "0123456789abcdef"],
  updateKey: update,
  nextKey: await keys.publicKey(next),
  holderKey: await keys.publicKey(holder),
});

first.did;       // did:webvh:Qm…:id.example.com:dids:0123456789abcdef
first.versionId; // the head of the history
```

A history is public and can't forget. Keep `path` random, and never put a name or anything else about a person in it.

`createDid` refuses to go on if the next key is the same as the update key, or if the update key isn't Ed25519.

## Replace its keys

The next key, committed to in the first entry, signs the second one. The address stays the same.

```ts
import { rotate } from "@codetograph/kinukey-did-webvh";

const newHolder = await keys.generate("holder", "P-256", { accept: TEST_ACCEPT.holder });
const afterNext = await keys.generate("update", "Ed25519", { accept: TEST_ACCEPT.update });

const second = await rotate(keys, {
  log: first.log,
  expectedHead: first.versionId,
  updateKey: next,
  nextKey: await keys.publicKey(afterNext),
  holderKey: await keys.publicKey(newHolder),
});
```

`rotate` stops before it signs anything:

| Code | Why |
| --- | --- |
| `head_conflict` | The history isn't where you said it was |
| `recovery_commitment_mismatch` | This isn't the key the history committed to, or the new next key isn't new |

From here on, the old holder key no longer signs anyone in.

## Check one

```ts
import { authenticationKeys, validateHistory } from "@codetograph/kinukey-did-webvh";

const state = await validateHistory(second.log, { did: first.did });
const keysThatCount = authenticationKeys(state);
```

`validateHistory` checks the address, every hash, every signature and every key commitment, without touching the network. All of it has to be valid. A history with a good beginning and a broken end is refused with `invalid_did_history`.

## A history cut short

Every beginning of a valid history is valid too, so a host could hide the newest entries. Then a replaced key would seem current. Whoever reads histories has to remember the newest version they've seen and refuse to go back.

## How it's tested

- It accepts histories signed by six implementations in the public did:webvh test suite, and refuses the suite's broken histories and unsafe addresses.
- A separate resolver, written in Python by other people, accepts KinuKey's histories and refuses changed ones.

KinuKey builds on `didwebvh-ts`, pinned to one exact version. We don't know of an outside security audit of that library.
