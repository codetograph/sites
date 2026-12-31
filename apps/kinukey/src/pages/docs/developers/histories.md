---
layout: ../../../layouts/Docs.astro
title: Identity histories
description: Create a did:webvh identity history, replace its keys, put it online and check it, using test keys.
lead: Create one, replace its keys, put it online and check it, using test keys.
---

KinuKey's identities use [did:webvh](https://identity.foundation/didwebvh/) version 1.0. A history is a list of signed entries. Each entry holds a hash of the one before it, the current public keys and a commitment to the next key, or to two of them once the person has chosen people. The guide calls this [the public page](/docs/your-identity/).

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

Real identities will live on `kinukey.codetograph.com`. The samples use `id.example.com`, which is reserved for examples.

A history is public and can't forget. Keep `path` random, and never put a name or anything else about a person in it.

`createDid` refuses to go on if the next key is the same as the update key, or if the update key isn't Ed25519.

## Replace its keys

The next key, committed to in the first entry, signs the second one. The address stays the same. In the wallet, that key comes from a recovery kit, or from two of the [three people](/docs/developers/how-it-works/#recovery-through-people) that the owner chose.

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

## Put one online, and read it

`httpHost` talks to a host at the domain in the address. `resolve` fetches a history and runs `validateHistory` on it, so nothing is believed before all of it checks out.

```ts
import { httpHost, resolve } from "@codetograph/kinukey-did-webvh";

const host = httpHost({ fetch });

await host.publish(first.log);
await host.append(first.did, first.versionId, second.log[1]);

const { log, state } = await resolve(host, first.did);
```

A host exists, but it only runs on a developer's own computer. Nothing is online at `kinukey.codetograph.com` yet.

The host has no say over a history. It takes an entry only if the whole history is valid and the entry holds nothing but keys, hashes, times and a signature. A history ends at 250 entries.

| Code | Why |
| --- | --- |
| `host_unavailable` | The host didn't answer. Trying again is safe |
| `host_refused` | The host won't take it, or has nothing at that address |
| `head_conflict` | The host has a different history |
| `clock_wrong` | Your clock and the host's are more than four minutes apart |

## A history cut short

Every beginning of a valid history is valid too, so a host could hide the newest entries. Then a replaced key would seem current. Pass the history you saw last, and `resolve` refuses an older one with `history_rolled_back`.

```ts
await resolve(host, did, lastSeenLog);
```

The wallet does this each time. A site that sees an identity for the first time has nothing to compare with.

## How it's tested

- It accepts histories signed by six implementations in the public did:webvh test suite, and refuses the suite's broken histories and unsafe addresses.
- A separate resolver, written in Python by other people, accepts KinuKey's histories and refuses changed ones.

KinuKey builds on `didwebvh-ts`, pinned to one exact version. We don't know of an outside security audit of that library.
