---
layout: ../../layouts/Docs.astro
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
| Update key | The phone, as a software key under the system's key store | On its own it can't make the next change |
| Next key | Off the phone | They could take the identity over |
| Database key | Held by the phone, behind face, finger or passcode | They could read what's saved in the wallet |

The history is public by design, so it holds keys and never anything personal.

## Who is trusted with what

- **The phone's system and hardware** are trusted. A rooted phone, or an unlocked one in the wrong hands, isn't defended against.
- **The history's host** is trusted to be there, not to be honest. It can't forge an entry. It can hide new ones, show different people different histories, or go away.
- **Sites** aren't trusted. They get what the person agreed to share.
- **The libraries underneath** are trusted in part. Versions are pinned and checked against other implementations, and we haven't audited them.

## Threats and answers

| Threat | Answer | Where it stands |
| --- | --- | --- |
| A changed, forged or reordered history | Every hash, signature and key commitment is checked | Tested |
| A stolen update key | The next entry needs a key that isn't on the phone | Tested |
| An old key used after it was replaced | The site uses the current history only | Tested |
| An answer sent twice, or to another site | One-time value, fixed address, two minutes | Tested |
| A fake site passing on a real site's challenge | Known sites only, and the screen shows the listed name | Tested |
| Someone picks up the unlocked phone | It locks after a minute, and every signature asks for the person | Tested on simulators and one real iPhone |
| A copy of the phone's storage | The database is encrypted and left out of backups | Tested on simulators |
| Weaker key storage than promised | The level is read back, and refused if it's too low | Tested; one real iPhone used its Secure Enclave |
| A host that shows different people different histories | Independent witnesses | Later |

No real Android phone has been through these checks yet. That has to happen before the first release.

## What it can't do

- Protect a phone that is unlocked in someone else's hands
- Hide a person from a site they've used before
- Stop two sites that compare notes from matching the same address
- Resist a quantum computer. Ed25519 and P-256 aren't post-quantum
- Work without trusting a host to stay online

## What we don't claim

KinuKey isn't audited or certified, and doesn't conform to the OpenID4VC High Assurance profile. The update key isn't a hardware key.
