---
layout: ../../../layouts/Docs.astro
title: Security model
description: What KinuKey protects, from whom, and what it can't protect.
lead: What KinuKey protects, from whom, and what it can't.
published: false
---

> **Not reviewed yet.** Nobody outside the project has reviewed KinuKey. Use made-up data only until an outside security review.

## What each secret is worth

| Secret | Where it lives | If someone gets it |
| --- | --- | --- |
| Holder key | The phone's secure hardware | They could sign in as the person until the key is replaced. KinuKey has no way to copy it out |
| First update key | The phone, as a software key, for the few seconds until it has signed. Then it's removed | On its own it can't make the next change |
| Next key | Only in the recovery kit, sealed with the code | They need the file and the code. With both, they could take the identity over |
| Recovery code | On the person's paper. In memory until the kit is checked | Nothing without the file |
| Database key | Held by the phone, behind face, finger or passcode | They could read what's saved in the wallet, cards included. Nobody can share from a copied card |

The history is public by design, so it holds keys and never anything personal.

## Who is trusted with what

- **The phone's system and hardware** are trusted. A rooted phone, or an unlocked one in the wrong hands, isn't defended against.
- **The history's host** is trusted to be there, not to be honest. It can't forge an entry. It can hide new ones, show different people different histories, or go away.
- **Issuers** are trusted only if they're on the list, each for its own kinds of cards.
- **Sites** may ask only if they're on the list, and even then they get what the person agreed to share and nothing else.
- **The libraries underneath** are trusted in part. Versions are pinned and checked against other implementations, and we haven't audited them.

## Threats and answers

| Threat | Answer | Where it stands |
| --- | --- | --- |
| A changed, forged or reordered history | Every hash, signature and key commitment is checked | Tested |
| A stolen update key | The next entry needs a key that isn't on the phone | Tested |
| A stolen recovery file | It's sealed with 120 random bits that aren't in it | Tested. Keeping file and code apart is up to the person |
| A kit that turns out not to work | It's opened again from where it was saved, before anything is published | Tested |
| An old key used after it was replaced | The site uses the current history only, and the old phone stops signing once it notices | Tested |
| A host that hides the newest entries | The phone remembers what it has seen, and refuses an older history | Tested. A site that sees an identity for the first time can't tell |
| An answer sent twice, or to another site | One-time value, fixed address, two minutes | Tested |
| A fake site that pretends to be a real one | Known sites only, and the screen shows the listed name | Tested |
| Someone passes on a real site's code, to get signed in as the person who answers | The answer counts only in the browser that asked, after a number that only the person's phone shows | Tested in code and with a made-up shop. Not on a phone yet |
| A page that looks like the shop passes on the code and the number | The phone says at which address to type it | Partly. For the outside review to weigh |
| A card from an unknown issuer, or a changed, ended or cancelled one | Trust list, signature, dates, holder key and the issuer's status list | Tested |
| A copied card on another phone | Every share is signed by the key that the card is tied to | Tested |
| A card that would share more than the person agreed to | Refused when it arrives, and looked at again before each share | Tested |
| Someone picks up the unlocked phone | It locks after a minute, and every signature asks for the person | Tested on simulators and one real iPhone |
| A copy of the phone's storage | The database is encrypted and left out of backups | Tested on simulators, not on real phones |
| Weaker key storage than promised | The level is read back, and refused if it's too low | Tested; one real iPhone used its Secure Enclave |
| A host that shows different people different histories | Independent witnesses | Later |

No real Android phone has been through these checks yet. Making an identity and locking passed on one real iPhone. Cards, sharing and recovery have only passed on simulated phones. All of it has to pass on real phones before the first release.

Two reviews by the same kind of AI that wrote the code found 21 problems. All are fixed but one: the page that looks like the shop, in the table above. Those reviews don't count as outside reviews.

## What it can't do

- Protect a phone that is unlocked in someone else's hands
- Hide a person from a site they've used before
- Stop two sites that compare notes from matching the same address, or the same card
- Stop someone who has both the recovery file and its code
- Get an identity back without its kit
- Resist a quantum computer. Ed25519 and P-256 aren't post-quantum
- Work without trusting a host to stay online

## What we don't claim

KinuKey isn't audited or certified, and doesn't conform to the OpenID4VC High Assurance profile. Update keys aren't hardware keys. The host has to be trusted to stay online, so it isn't decentralized all the way.
