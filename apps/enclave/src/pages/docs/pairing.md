---
layout: ../../layouts/Docs.astro
title: Pairing devices
description: Add a device to a PiriLock vault by scanning a QR code.
lead: A new device joins by showing a QR code that a device you already have scans.
---

## On the new device

```ts
const { qr } = await piriLock.startPairing("iPad");
// show the QR code, then poll until the other device accepts
while (!(await piriLock.finishPairing())) await wait(2000);
```

The QR code carries a pairing id, a secret and a fingerprint of the new device's keys. The secret never leaves the new device except on its own screen.

## On the existing device

```ts
const { label } = await piriLock.lookUpPairing(scannedText);
// show the confirm screen with an editable name
await piriLock.acceptPairing(scannedText, editedName);
```

The existing device checks the new device's keys against the fingerprint, signs its certificate, wraps the current vault keys to it, and sends the identity key sealed under the pairing secret. A pairing is kept for 10 minutes at most.

## Why QR only

Version 1 pairs by QR code only. A code short enough to type could be guessed offline by the directory, which could then open the pairing payload. A device with no camera can join by restoring with a passkey or a recovery code instead.

## Removing a device

```ts
await piriLock.removeDevice(deviceId);
```

Removing a device revokes it and moves the vault to a new key wrapped only to the others. The removed device keeps whatever it had already synced.
