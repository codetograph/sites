---
layout: ../../layouts/Docs.astro
title: How it works
description: KinuKey's keys, the public identity history and the wallet, on one page.
lead: A phone holds the keys, a public history says which keys count, and a site checks one against the other.
---

## Three parts

| Part | What it does | Who can see it |
| --- | --- | --- |
| The wallet | Holds the keys and an encrypted database on the phone, and asks before anything leaves | The person |
| The identity history | Lists the identity's public keys and every change to them, each change signed | Anyone, once it's published |
| The site | Sends a challenge and checks the answer against the history | Gets the identity address, and nothing else at sign-in |

## Two keys on the phone, one off it

| Key | Job | Can it change the identity? |
| --- | --- | --- |
| Holder key | Signs sign-in answers | No |
| Update key | Signs an entry in the history | Only the entry it was committed to |
| Next key | Waits off the phone, until the keys have to be replaced | Yes, once |

Every entry in the history commits to a hash of the next key before anyone sees that key. Someone who steals the update key can't write the next entry, because they don't hold the key it needs. This is called pre-rotation, and KinuKey never makes an identity without it.

Keeping the next key safe is the recovery kit's job. It isn't finished yet.

## The identity address

An identity address is a `did:webvh`. It holds a hash of the history's first entry, so nobody can swap in another history without the address changing too.

```text
did:webvh:QmZ…7Yt4:id.example.com:dids:0k3v…9fpm
          │        │               └ random, says nothing about the person
          │        └ where the history is hosted
          └ hash of the first entry
```

The host keeps the history available. It can't forge an entry, because it has none of the keys. There is no blockchain involved.

## A sign-in, from start to end

1. The site issues a challenge: a random value, its own address and an expiry two minutes away.
2. The wallet looks the address up in its list of known sites, and refuses it if it isn't there.
3. The screen shows the listed name, not the name the request gives itself, and what would leave the phone.
4. The person agrees, and the phone asks for their face, finger or passcode before the holder key signs.
5. The site reads the person's current history, takes the holder key from it and checks the signature.

[Sign people in](/docs/sign-in/) has the details of each step.
