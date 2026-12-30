---
layout: ../../layouts/Docs.astro
title: Getting started
description: Sign people in with an identity they hold, using KinuKey's sign-in check on your own server.
lead: Sign people in with an identity they hold, and keep no password on your server.
---

## 1. Set up the check on your server

Give the verifier your site's exact address and a way to read someone's identity history. `validateHistory` checks every signature in it, offline.

```ts
import { ChallengeVerifier } from "@codetograph/kinukey-wallet-core";
import { validateHistory } from "@codetograph/kinukey-did-webvh";

const verifier = new ChallengeVerifier({
  audience: "https://shop.example",
  clock: Date,
  random: (n) => crypto.getRandomValues(new Uint8Array(n)),
  resolve: async (did) => validateHistory(await readHistory(did), { did }),
});
```

`readHistory` is yours for now. KinuKey gets its own once histories are published online.

## 2. Ask

Each challenge works once, for two minutes, and only for your address. Send it to the wallet.

```ts
const challenge = verifier.issue();
```

## 3. Check the answer

The person approves on their phone, and the wallet sends back a signed answer. If it checks out, you get their identity address.

```ts
const { did } = await verifier.verify(answer);
// the same did each time this person signs in
```

A used or expired challenge, an answer meant for another site, or a key the person has replaced throws a `WalletError` with the code `challenge_rejected`.

## What isn't ready

- Publishing identities online, so sign-in only works with test identities.
- Linking your site to the wallet. KinuKey refuses sites that aren't on its test list.
- Recovery and cards.
- Open challenges are kept in memory, so the check has to run in one server process.
