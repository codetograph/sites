---
layout: ../../layouts/Docs.astro
title: Getting started
description: Encrypt your app's sync data on the device with PiriLock.
lead: Encrypt your app's sync data on the device, so your server only ever stores ciphertext.
---

PiriLock was called Enclave until December 2026. The packages and the names in code still say `enclave`.

## 1. Install

```bash
pnpm add @codetograph/enclave @codetograph/enclave-react
```

The React package is optional. It gives hooks for the setup, recovery and pairing screens.

## 2. Create the client

Keys live in the platform's secure storage. The key directory only ever stores public keys and sealed copies.

```ts
import * as SecureStore from "expo-secure-store";
import { createEnclave, fetchTransport, secureStoreKeyStore } from "@codetograph/enclave";

const enclave = createEnclave({
  keyStore: secureStoreKeyStore(SecureStore),
  directory: fetchTransport(DIRECTORY_URL, getToken),
});
```

On desktop, `keyringKeyStore` uses the system keyring. In tests, `memoryKeyStore` keeps keys in memory.

## 3. Set up the first device and recovery

Sealing stays off until recovery is set up, so nobody can lock themselves out of their own data. Either a passkey backup or a recovery code is enough.

```ts
await enclave.setUpFirstDevice("My iPhone");

const code = await enclave.createRecoveryCode();
// show the code, then ask for its last group back
await enclave.confirmRecoveryCode(lastGroup);
```

## 4. Seal and open changes

The codec seals each change before it enters your outbox and opens it after a pull. Your sync server only stores what `seal` returns.

```ts
const codec = await enclave.codec();

const sealed = await codec.seal(change);  // before push
const plain = await codec.open(sealed);   // after pull
```

Call `enclave.refresh()` on each sync, so the device picks up new keys and rotations.
