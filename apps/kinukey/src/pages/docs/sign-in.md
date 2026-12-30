---
layout: ../../layouts/Docs.astro
title: Sign people in
description: The sign-in request, the consent screen, the signed answer and every reason an answer is refused.
lead: The request, the screen that asks first, the answer, and every reason it's refused.
---

## The challenge

`verifier.issue()` returns three values. Send them to the wallet as they are.

| Field | What it is |
| --- | --- |
| `nonce` | 32 random bytes, as text. Works once |
| `audience` | Your site's exact address, for example `https://shop.example` |
| `expiresAt` | Two minutes from now, in seconds |

## In the wallet

`reviewSignIn` runs before the screen appears. It refuses a challenge that is malformed, expired or from a site that isn't on the list, and returns the listed site.

```ts
import { SiteRegistry, reviewSignIn } from "@codetograph/kinukey-wallet-core";

const sites = new SiteRegistry([
  { name: "Demo Shop", origin: "https://shop.example" },
]);

const site = reviewSignIn({ claimedName, challenge }, sites, Date);
// show site.name, never claimedName
```

A request says what it wants to be called. The screen never shows that as fact, so a fake site can't dress itself up as one the person knows.

Once the person agrees, `answerChallenge` signs. The phone asks for the person again at this point, because the holder key can't sign without them.

```ts
import { answerChallenge } from "@codetograph/kinukey-wallet-core";

const answer = await answerChallenge({
  keys,
  holderKey,
  did: await validateHistory(history),
  challenge,
  clock: Date,
  reason: `Sign in to ${site.name}`,
});
```

## The answer

The answer is a compact JWT, signed with ES256. It has a type of its own, so it can't be mistaken for a card or a login token from somewhere else.

| Part | Value |
| --- | --- |
| `alg` | `ES256` |
| `typ` | `kinukey-auth+jwt` |
| `kid` | The full id of the holder key in the identity's document |
| `iss` | The identity address |
| `aud` | The address from the challenge |
| `nonce` | The value from the challenge |
| `iat`, `exp` | At most 120 seconds apart |

## Why an answer is refused

`verify` throws a `WalletError` with the code `challenge_rejected` when:

- the nonce is unknown, already used or expired
- the answer was made for another address
- the type or algorithm is anything else, or the answer brings its own key
- it was signed too long ago, or for longer than two minutes
- the key isn't in the identity's current document
- the signature doesn't match

If the history itself doesn't check out, you get the error that your `resolve` throws, usually `invalid_did_history`.

A nonce is used up before the history is looked up. Two copies of one answer that arrive together can't both get through. Clocks may differ by 30 seconds.

## What your server has to do

- **Read a fresh history each time.** With a cached one, a key the person has replaced could still sign in.
- **Run the check in one process.** Open challenges are kept in memory for now.
- **Start your own session.** KinuKey tells you who signed in. A session that has already started stays valid until you end it.
- **Treat the address as personal data.** It's the same each time, so two sites that compare notes can tell it's the same person.

## Known limits

This is KinuKey's own format. OpenID4VP could replace it once cards exist. Until sites and wallets can find each other by a link or a QR code, the challenge has to be carried over by your own code.
