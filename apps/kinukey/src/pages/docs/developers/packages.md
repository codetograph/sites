---
layout: ../../../layouts/Docs.astro
title: Packages
description: What each KinuKey package does and its main calls.
lead: What each package does and its main calls.
---

A site needs `wallet-core` and `did-webvh`, and `credentials` if it asks for details. The rest is for an app that holds identities.

| Package | What it does | Runs on |
| --- | --- | --- |
| `@codetograph/kinukey-wallet-core` | Signing in, known sites, making and getting back an identity, cards, and locking | Node and phones |
| `@codetograph/kinukey-did-webvh` | Identity histories: create, replace keys, check, and talk to a host | Node and phones |
| `@codetograph/kinukey-credentials` | Checking cards, issuers and cancelled cards | Node and phones |
| `@codetograph/kinukey-protocol-openid` | Getting a card and sharing from it, the wallet's side | Node and phones |
| `@codetograph/kinukey-recovery` | The recovery kit, its code, and card backups | Node and phones |
| `@codetograph/kinukey-people` | Recovery through people: their key, its pieces, how they travel, and the printed card | Node and phones |
| `@codetograph/kinukey-crypto-contracts` | The key interface, encodings and errors | Node and phones |
| `@codetograph/kinukey-wallet-storage` | The encrypted local tables | Any SQLite, encrypted on phones |
| `@codetograph/kinukey-native-key-manager` | Keys in the phone's own key store | Phones |
| `@codetograph/kinukey-native-text-files` | Saving and opening a file with the phone's own picker | Phones |
| `@codetograph/kinukey-demo-parties` | A made-up issuer and shop | Tests |
| `@codetograph/kinukey-test-fixtures` | Test keys. Never part of a release | Tests |

The two native packages contain native code, so an app that uses them needs a development build. Expo Go can't run it.

## wallet-core

For a site:

| Call | What it does |
| --- | --- |
| `new ChallengeVerifier(options)` | The check on your server |
| `verifier.issue()` | Makes a challenge |
| `verifier.verify(answer)` | Returns `{ did, keyId, nonce }`, or throws |
| `signInLink(message)` | Puts a challenge in a link, for a QR code or a button |
| `new PageFinish(options)` | The last step, on your own page |
| `finish.hold(browser, on, what)` | Keeps a checked answer. Returns a number or a code for the phone |
| `finish.finish(browser, got)` | Gives the answer back, once, to the browser that asked |

For a wallet:

| Call | What it does |
| --- | --- |
| `openLink(text, lists)` | Reads what was scanned, without contacting anyone |
| `new SiteRegistry(sites)` | The known sites, by exact address |
| `reviewSignIn(request, sites, clock)` | Checks a request before the screen shows it |
| `answerChallenge(input)` | Signs a challenge with the holder key |
| `new IdentityMaker(ports)` | Makes an identity, gets one back, and replaces a kit |
| `new IdentityFlow(ports)` | The same, one screen at a time |
| `new CardBox(ports, vault, holder)` | The cards a wallet holds, and their backup |
| `new WalletSession(ports)` | Whether the wallet is open, and when it locks |

## did-webvh

| Call | What it does |
| --- | --- |
| `createDid(keys, input)` | Makes a history with its first entry |
| `rotate(keys, input)` | Adds an entry with new keys |
| `validateHistory(log, { did })` | Checks all of a history, offline |
| `httpHost({ fetch })` | Talks to the host in an identity's address |
| `resolve(host, did, known)` | Fetches a history and checks it. Refuses one that's older than `known` |
| `authenticationKeys(state)` | The keys that may sign in, by key id |
| `historyUrl(did)` | Where a history is hosted |
| `toJsonl(log)`, `fromJsonl(text)` | The history as text, one entry to a line, and back |

## credentials

One card format: SD-JWT VC, signed with ES256. [Ask for a detail](/docs/developers/ask-for-a-detail/) shows the site's side.

| Call | What it does |
| --- | --- |
| `new IssuerRegistry(issuers)` | The issuers you take cards from, and which cards |
| `verifyPresentation(text, options)` | Checks what a phone shared with your site |
| `readStatus(list, options)` | Says whether a card is `good`, `suspended` or `cancelled` |
| `acceptCredential(card, options)` | Checks a card when it arrives on a phone |
| `presentCredential(input)` | Signs a share with only the details that were agreed to |

## protocol-openid

| Call | What it does |
| --- | --- |
| `readOffer`, `acceptOffer` | Reads an issuer's offer, then gets the card |
| `readRequest`, `answerRequest` | Reads a site's request, then sends what was agreed to |
| `readFinish(body, origin)` | Reads the number or the address that a site sent back |

## recovery

| Call | What it does |
| --- | --- |
| `newCode(random)`, `parseCode(text)` | Makes a recovery code, or reads one that was typed |
| `NextKey` | A next key in memory. It can sign once, be sealed into a kit, and be wiped |
| `readKit(text)`, `openKit(text, code)` | Reads what's on the outside of a kit, or opens it |
| `sealBackup`, `openBackup` | A locked file with cards. Only the recovery code opens it |

## crypto-contracts

`KeyProvider` is the interface every key store follows: `generate`, `publicKey`, `sign` and `remove`. `verifySignature(key, signature, data)` checks a signature.

Every failure is a `WalletError` with a `code`. Messages never hold keys or what's on a card.

| Code | When |
| --- | --- |
| `challenge_rejected` | A sign-in answer, a challenge or the last step didn't check out |
| `untrusted_site`, `untrusted_issuer` | It isn't on the list |
| `link_unreadable` | It isn't a link KinuKey knows, or it asks for something KinuKey doesn't support |
| `credential_rejected` | A card or a share didn't check out |
| `issuer_refused`, `issuer_code_wrong` | The issuer gave no card, or the code it sent separately was wrong |
| `site_refused` | The site turned the answer down |
| `answer_unconfirmed` | The answer left the phone, and nobody knows whether it arrived |
| `invalid_did_history` | A history is broken, or belongs to someone else |
| `history_rolled_back` | The host shows an older history than before |
| `head_conflict` | There are two different histories, or a change was made from an old one |
| `host_unavailable`, `host_refused` | The host didn't answer, or won't take it |
| `clock_wrong` | Two clocks are too far apart |
| `change_waiting` | An earlier change isn't online yet |
| `recovery_commitment_mismatch` | The key isn't the one the history committed to |
| `recovery_code_wrong` | The code doesn't open this kit |
| `recovery_kit_unreadable`, `recovery_kit_too_new` | The file is damaged, or from a newer version |
| `recovery_kit_replaced` | A newer kit took its place |
| `protection_unavailable` | The phone can't protect a key as well as asked |
| `presence_refused` | The person said no, or the phone didn't recognize them |
| `no_device_lock` | The phone has no passcode |
| `storage_not_encrypted`, `storage_unreadable`, `storage_too_new` | The local database can't be used |

## native-key-manager

`createNativeKeyProvider()` returns a `KeyProvider` backed by the Secure Enclave and Keychain, or the Android Keystore. `createNativeDeviceGuard()` returns the lock that hands out the database key.

## wallet-storage

`WalletStore.open(connection)` opens the wallet's tables and brings them up to date. On a phone, `openEncrypted(database, key)` from `@codetograph/kinukey-wallet-storage/expo` makes the connection, and refuses a build without encryption.
