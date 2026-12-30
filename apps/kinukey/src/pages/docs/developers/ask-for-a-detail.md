---
layout: ../../../layouts/Docs.astro
title: Ask for a detail
description: Ask for one detail from a card in KinuKey, check who signed it, and finish on your own page.
lead: Ask for one line of a card, like “over 18”, and check who signed it. The rest of the card stays on the phone.
---

This follows [OpenID4VP 1.0](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html), the standard for showing details from a digital card. KinuKey supports a small part of it and refuses everything else. The last step is the same as for [signing in](/docs/developers/).

## 1. Say whose cards you take

A valid signature from an unknown office means nothing. List each issuer, its keys and the cards it may issue.

```ts
import { IssuerRegistry } from "@codetograph/kinukey-credentials";

const card = "https://city.example/cards/resident";

const issuers = new IssuerRegistry([{
  id: "https://city.example",
  name: "Demo City Office",
  keys: { "key-1": cityPublicKey }, // a P-256 JWK
  cards: [{
    type: card,
    configurationId: "resident",
    name: "Demo resident card",
    details: [
      { claim: "over_18", label: "Over 18", kind: "yes-no" },
      { claim: "city", label: "City", kind: "text" },
    ],
  }],
}]);
```

## 2. Ask

There's no call for this yet, so you put the link together yourself. `state` finds the request again, and `nonce` ties the answer to it. Keep both for two minutes, with the browser that asked.

```ts
import { toBase64url } from "@codetograph/kinukey-crypto-contracts";

const answerTo = "https://shop.example/details";
const state = toBase64url(random(16));
const nonce = toBase64url(random(24));
asked.set(state, { browser, nonce });

const query = {
  credentials: [{
    id: "card",
    format: "dc+sd-jwt",
    meta: { vct_values: [card] },
    claims: [
      { id: "over_18", path: ["over_18"] },
      { id: "city", path: ["city"] },
    ],
    // everything, or only what you need
    claim_sets: [["over_18", "city"], ["over_18"]],
  }],
};

const link = "openid4vp://?" + Object.entries({
  response_type: "vp_token",
  response_mode: "direct_post",
  client_id: `redirect_uri:${answerTo}`,
  response_uri: answerTo,
  nonce,
  state,
  client_metadata: JSON.stringify({
    client_name: "Your Shop",
    vp_formats_supported: { "dc+sd-jwt": {} },
  }),
  dcql_query: JSON.stringify(query),
}).map(([key, value]) =>
  `${key}=${encodeURIComponent(value)}`).join("&");
```

A detail that's missing from the shorter set is optional. It starts switched off on the phone, and the person can turn it on. Leave out `claim_sets` if you need everything you ask for.

## 3. Check what comes back

KinuKey posts a form with `vp_token` and `state`. Use the request up first, so two copies of one answer can't both get through.

```ts
import {
  readStatus, verifyPresentation,
} from "@codetograph/kinukey-credentials";

const request = asked.get(form.state);
asked.delete(form.state);
if (!request) throw new Error("Expired");

const now = Math.floor(Date.now() / 1000);
const shown = await verifyPresentation(
  JSON.parse(form.vp_token).card[0],
  {
    trust: issuers,
    now,
    expectedType: card,
    requiredClaims: ["over_18"],
    nonce: request.nonce,
    audience: `redirect_uri:${answerTo}`,
  },
);
if (!issuers.card(shown.issuer, card)) {
  throw new Error("Not theirs to issue");
}
```

This checks the issuer's signature, the dates, your nonce and address, and that the card belongs to the phone that sent it. A failed check throws `credential_rejected` or `untrusted_issuer`.

Then ask the issuer whether the card was cancelled. Don't take the wallet's word for it.

```ts
if (shown.status) {
  const list = await fetch(shown.status.uri);
  const status = readStatus(await list.text(), {
    reference: shown.status,
    issuer: shown.issuer,
    trust: issuers,
    now,
  });
  if (status !== "good") throw new Error("Cancelled");
}
```

## 4. Finish on your page

Hold the details until the browser that asked comes back with the number, as with a sign-in.

```ts
const step = finish.hold(
  request.browser, "other-screen", shown.claims,
);
return { kinukey_number: step.number };
```

```ts
const claims = finish.finish(browser, {
  kind: "number", number: typed,
});
if (claims.over_18 !== true) {
  // a card can say no, too
}
```

## What you also get

Some things go along with every share, and the phone says so: who issued the card, when it ends, where to ask whether it was cancelled, and the card's signature. The signature is the same each time, so treat it as personal data. Two shops that compare notes can tell it's the same card.

## What KinuKey refuses

- A site that isn't on its list. The answer has to go to a listed site's own address.
- More than one card at a time, or more than 20 details.
- Conditions on a value, or a detail inside another one.
- Any request that isn't whole in the link, or asks for more than sharing.
- A `nonce` shorter than 22 characters.

## What isn't ready

- It has only been tried with made-up cards, issuers and shops, in tests and on simulated phones.
- It hasn't been tried with anyone else's wallet, issuer or site, or against the OpenID Foundation's own tests.
- Requests aren't signed. Larger ID systems expect that, so KinuKey can't take part in those yet.
- How a real site or issuer gets on the list isn't decided.
