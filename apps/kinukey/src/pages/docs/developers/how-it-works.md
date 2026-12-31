---
layout: ../../../layouts/Docs.astro
title: How it works in detail
description: KinuKey's keys, the public identity history, a sign-in from start to end, and every reason an answer is refused.
lead: A phone holds the signing key, a public history says which key counts, and a site checks one against the other.
---

## Three parts

| Part | What it does | Who can see it |
| --- | --- | --- |
| The wallet | Holds the signing key and an encrypted database on the phone, and asks before anything leaves | The person |
| The identity history | Lists the identity's public keys and every change to them, each change signed. The guide calls it the public page | Anyone, once it's online |
| The site | Sends a challenge, checks the answer against the history, and finishes on its own page | Gets the identity address, and nothing else at sign-in |

## The keys, and what each can change

| Key | Job | Where it is | Can it change the identity? |
| --- | --- | --- | --- |
| Holder key | Signs sign-in answers and shared details | In the phone's secure hardware | No |
| First update key | Signs the history's first entry | On the phone for a few seconds, then removed | Only that one entry |
| Kit's next key | Signs the next entry, whenever there is one | Sealed in the recovery kit, and nowhere else | Yes, once |
| People's next key | Signs the next entry if the kit is gone | Nowhere as a whole. Any two of three people's pieces make it | Yes, once, after 7 days |

Every entry in the history commits to a hash of the next key before anyone sees that key. This is called pre-rotation, and KinuKey never makes an identity without it. So once an identity is made, no key on the phone can change it. Only the kit can, or two of the three people if the person chose any.

## The recovery kit

The kit is a small file, sealed with a code of 120 random bits that the person keeps on paper or in a password manager. KinuKey opens the file again from where it was saved, and asks for the last group of the code, before it saves or publishes an identity.

Using a kit signs one entry and wipes its key. The same step makes a new next key, a new file and a new code, and the old kit is used up. On a new phone, that entry also lists the new phone's holder key. The old phone notices within an hour and stops signing, and sites refuse it from the first moment.

## Recovery through people

This is off until the person switches it on, and only the kit can do that. From then on the history commits to two next keys, the kit's and the people's. They don't count the same.

| Who | When it counts | What it can change |
| --- | --- | --- |
| The kit | At once, and always first | A new kit, and the people: the same, others or none |
| Two of the three people | After 7 days at the host | A new kit, and nothing about people. Their pieces are used up |

The people's key comes from 128 random bits, split into three pieces with Shamir's method. One piece says nothing about the key.

The history has no notion of waiting, so the host keeps the 7 days. While they run, the phone that has the identity can stop the change once. A second try waits 14 days, and only the kit can stop that one.

Anyone who reads the history can tell that an identity has people, but not who they are. [People you trust](/docs/people-you-trust/) shows it in pictures.

## The identity address

An identity address is a `did:webvh`. It holds a hash of the history's first entry, so nobody can swap in another history without the address changing too.

```text
did:webvh:<hash>:kinukey.codetograph.com:dids:<random>

<hash>                   of the first entry
kinukey.codetograph.com  where the history is hosted
<random>                 16 signs, nothing about the person
```

The host keeps the history available. It can't forge an entry, because it has none of the keys. There is no blockchain involved.

## A sign-in, from start to end

1. The site issues a challenge: a random value, its own address and an expiry two minutes away. It remembers which browser asked.
2. The wallet looks the address up in its list of known sites, and refuses it if it isn't there.
3. The screen shows the listed name, not the name the request gives itself, and what would leave the phone.
4. The person agrees, and the phone asks for their face, finger or passcode before the holder key signs.
5. The site reads the person's current history, takes the holder key from it and checks the signature.
6. The site gives the phone a six-digit number, or an address to open if it's all on one phone. It signs in the browser that asked, once that browser comes back with it.

[Sign people in](/docs/developers/) has the site's code for this.

## The challenge

`verifier.issue()` returns three values, and `signInLink` puts them in a link.

| Field | What it is |
| --- | --- |
| `nonce` | 32 random bytes, as text. Works once |
| `audience` | Your site's exact address, for example `https://shop.example` |
| `expiresAt` | Two minutes from now, in seconds |

## In the wallet

`openLink` reads what was scanned, without contacting anyone. For a sign-in it calls `reviewSignIn`, which refuses a challenge that is expired or from a site that isn't on the list, and returns the listed site.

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
import { validateHistory } from "@codetograph/kinukey-did-webvh";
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

`finish` throws the same code for a wrong number, a late one, or one typed in another browser.

If the history itself doesn't check out, you get the error that your `resolve` throws, usually `invalid_did_history`. If the host doesn't answer, it's `host_unavailable`.

A nonce is used up before the history is looked up. Two copies of one answer that arrive together can't both get through. Clocks may differ by 30 seconds.

## What your server has to do

- **Read a fresh history each time.** With a cached one, a key the person has replaced could still sign in.
- **Wait for the last step.** Until `finish` gives the answer back, treat it as not given.
- **Give the browser a new session.** Sign in that one, and not the one it asked with. A session that someone planted there is worth nothing then.
- **Run the check in one process.** Open challenges are kept in memory for now.
- **End sessions yourself.** One that has already started stays valid until you end it.
- **Treat the address as personal data.** It's the same each time, so two sites that compare notes can tell it's the same person.

## Known limits

- A page that looks like yours can pass on both your code and the number. The phone says at which address to type it, and that's all there is against it.
- On a phone with two browsers, KinuKey opens the default one. If your page was in the other, the person has to start again.
- The sign-in is KinuKey's own format. No standard fits a plain `did:webvh` sign-in yet.
