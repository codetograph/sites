---
layout: ../../../layouts/Docs.astro
title: Sign people in with KinuKey
description: Sign people in with an identity they hold. Ask, check the answer, and wait for the number on your own page.
lead: Ask, check the answer, then wait for the number. Your server never holds a password.
sequence: true
published: false
---

## 1. Set up once

Say who you are, and how to look up someone's public page. In code, that page is called the identity's history.

```ts
import {
  ChallengeVerifier, PageFinish, signInLink,
} from "@codetograph/kinukey-wallet-core";
import {
  httpHost, resolve,
} from "@codetograph/kinukey-did-webvh";

const random = (n) =>
  crypto.getRandomValues(new Uint8Array(n));
const host = httpHost({ fetch });

const verifier = new ChallengeVerifier({
  audience: "https://shop.example",
  clock: Date,
  random,
  resolve: async (did) =>
    (await resolve(host, did)).state,
});
const finish = new PageFinish({
  clock: Date, random,
});
const asked = new Map();
```

## 2. Ask

Remember which browser asked. You'll need it at the end. `browser` is your own secret name for one browser, for example what's in its session cookie.

```ts
const challenge = verifier.issue();
asked.set(challenge.nonce, browser);
// forget it after two minutes

const link = signInLink({
  claimedName: "Your Shop",
  challenge,
  answerTo: "https://shop.example/answer",
});
// show the link as a QR code
```

## 3. Check the answer

KinuKey posts `{ "answer": "…" }` to your `answerTo` address. A used or late answer, one for another site, or an old key throws `challenge_rejected`. Don't sign anyone in yet.

```ts
const { did, nonce } =
  await verifier.verify(answer);
const step = finish.hold(
  asked.get(nonce), "other-screen", did,
);
asked.delete(nonce);
// reply to the phone, and to nobody else
return { kinukey_number: step.number };
```

## 4. Finish on your page

The person types the number. Give this browser a new session, and sign in that one.

```ts
const did = finish.finish(browser, {
  kind: "number", number: typed,
});
// the same did each time they sign in
```

A number works for 60 seconds, and only in the browser that asked. After three wrong tries it's over.

> **Why the last step matters:** anyone can pass your code on to someone else. Without the number, the person who passed it on would be signed in.

## When it's all on one phone

There's no second screen to type on, so KinuKey opens your page again instead. Show the link as a button, and hold the answer as `"this-phone"`.

```ts
const step = finish.hold(
  asked.get(nonce), "this-phone", did,
);
return {
  redirect_uri:
    "https://shop.example/finish?code=" + step.code,
};
```

On that page, finish with the code from the address.

```ts
const did = finish.finish(browser, {
  kind: "return", code,
});
```

## What isn't ready

- The packages aren't on npm yet, and calls may change.
- Public pages aren't online yet, so only test identities work.
- KinuKey refuses sites that aren't on its list.
- This check runs in one server process for now.
- The last step passed in code and with a made-up shop. It hasn't been tried on a phone.
