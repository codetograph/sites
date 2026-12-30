---
layout: ../../layouts/Docs.astro
title: Packages
description: What each KinuKey package does and its main calls.
lead: What each package does and its main calls.
---

The key manager contains native code, so an app that uses it needs a development build. Expo Go can't run it.

| Package | What it does | Runs on |
| --- | --- | --- |
| `@codetograph/kinukey-wallet-core` | Signing in, known sites, and locking | Node and phones |
| `@codetograph/kinukey-did-webvh` | Identity histories: create, replace keys, check | Node and phones |
| `@codetograph/kinukey-crypto-contracts` | The key interface, encodings and errors | Node and phones |
| `@codetograph/kinukey-native-key-manager` | Keys in the phone's own key store | Phone |
| `@codetograph/kinukey-wallet-storage` | The encrypted local tables | Any SQLite, encrypted on phones |
| `@codetograph/kinukey-credentials` | Cards, in tests only for now | Node and phones |
| `@codetograph/kinukey-test-fixtures` | Test keys. Never part of a release | Tests |

## wallet-core

| Call | What it does |
| --- | --- |
| `new ChallengeVerifier(options)` | The check on your server |
| `verifier.issue()` | Makes a challenge |
| `verifier.verify(answer)` | Returns `{ did, keyId }`, or throws |
| `answerChallenge(input)` | Signs a challenge with the holder key |
| `new SiteRegistry(sites)` | The known sites, by exact address |
| `reviewSignIn(request, sites, clock)` | Checks a request before the screen shows it |
| `new WalletSession(ports)` | Whether the wallet is open, and when it locks |

## did-webvh

| Call | What it does |
| --- | --- |
| `createDid(keys, input)` | Makes a history with its first entry |
| `rotate(keys, input)` | Adds an entry with new keys |
| `validateHistory(log, { did })` | Checks all of a history, offline |
| `authenticationKeys(state)` | The keys that may sign in, by key id |
| `historyUrl(did)` | Where a history would be hosted |
| `toJsonl(log)` | The history as text, one entry to a line |

## crypto-contracts

`KeyProvider` is the interface every key store follows: `generate`, `publicKey`, `sign` and `remove`. `verifySignature(key, signature, data)` checks a signature.

Every failure is a `WalletError` with a `code`. Messages never hold keys or what's on a card.

| Code | When |
| --- | --- |
| `challenge_rejected` | A sign-in answer or challenge didn't check out |
| `untrusted_site` | The site isn't on the wallet's list |
| `invalid_did_history` | A history is broken, or belongs to someone else |
| `head_conflict` | A change was made from an old version of the history |
| `recovery_commitment_mismatch` | The key isn't the one the history committed to |
| `protection_unavailable` | The phone can't protect a key as well as asked |
| `presence_refused` | The person said no, or the phone didn't recognise them |
| `no_device_lock` | The phone has no passcode |

## native-key-manager

`createNativeKeyProvider()` returns a `KeyProvider` backed by the Secure Enclave and Keychain, or the Android Keystore. `createNativeDeviceGuard()` returns the lock that hands out the database key.

## wallet-storage

`WalletStore.open(connection)` opens the wallet's tables and brings them up to date. On a phone, `openEncrypted(database, key)` from `@codetograph/kinukey-wallet-storage/expo` makes the connection, and refuses a build without encryption.

## credentials

One card format: SD-JWT VC, signed with ES256. `acceptCredential`, `presentCredential` and `verifyPresentation` work in tests. Getting a card from an issuer and sharing it with a site aren't built, so there's no guide yet.
