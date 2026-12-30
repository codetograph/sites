---
layout: ../../../layouts/Docs.astro
title: Unlocking and local data
description: When KinuKey asks for a face, finger or passcode, what is encrypted on the phone, and what turning the passcode off does.
lead: When the phone asks, what's encrypted, and what turning the passcode off does.
---

## The phone enforces the lock

Opening the wallet means reading a 32-byte secret that the operating system hands out only after it has recognized the person. That secret is the database key. No screen, link or bug in the app can show saved data without it.

| | iPhone | Android |
| --- | --- | --- |
| Database key | In the Keychain, on this device only, while a passcode is set | Sealed by a Keystore key that needs a fingerprint, face or screen lock each time |
| Files | Left out of backups, unreadable while the phone is locked | In the folder that Android leaves out of backups |

KinuKey needs Android 11 or newer. Older versions can't make one key accept both a fingerprint and the screen lock.

## When it asks

| Moment | What happens |
| --- | --- |
| Opening the app | Face, finger or passcode |
| Back after a minute or more | It has locked, so it asks again |
| After a restart | It always starts locked |
| Each sign-in and each share | It asks again, because the holder key can't sign without the person |
| A face or finger was added | The next unlock takes the passcode only, once |

A clock that moved backwards locks the wallet too, because it says nothing about how long the person was away.

## Turning the passcode off

Both systems destroy the keys when the phone's passcode is turned off. The wallet can't be opened again on that phone, and turning the passcode back on doesn't bring it back. Keeping the keys would mean keeping them without protection.

Getting the identity back after that is what the [recovery kit](/docs/losing-your-phone/) is for.

## What's saved

The database is SQLite encrypted with SQLCipher. KinuKey refuses to start if a build has no encryption, because plain SQLite ignores a key without saying so.

| Table | What it holds |
| --- | --- |
| `identities` | The identity address and its history, with the newest version this phone has checked |
| `key_refs` | The name of each key in the phone's key store. Never a key |
| `unowned_keys` | Keys that were made for an identity that isn't saved yet, so they can be removed |
| `pending_operations` | A signed entry that isn't online yet. It's sent again every five minutes |
| `recovery_metadata` | Which kit was checked, and when. Never its code or its key |
| `credentials` | Cards, and what their issuer last said about them |
| `local_events` | An action and how it ended, for 30 days. No site, name or address |

## In code

`WalletSession` decides whether the wallet is open. The store exists only while it is.

```ts
import { WalletSession } from "@codetograph/kinukey-wallet-core";

const session = new WalletSession(ports);

await session.refresh();   // on launch
await session.unlock({ reason: "Open KinuKey" });

session.leave();           // the app goes to the background
await session.comeBack();  // locks first if a minute has passed
```

`session.status().phase` is one of `starting`, `blocked`, `new`, `locked` or `open`. Only `open` carries a store. A phone without a passcode or secure hardware is `blocked`, with the reason.

## Known limits

- Locking passed on one real iPhone. No real Android phone has been through it yet, and a changed face or finger is still to be tried on a real phone.
- The database key passes through JavaScript as text on its way to SQLCipher, so a copy can stay in memory until it's reused.
- Phones stop an app's timers in the background, so the minute is checked when the person comes back. Nothing shows before that check.
- Android's list of recent apps can still show the last screen on some phones. The screen with the recovery code is hidden from that list and from screenshots.
