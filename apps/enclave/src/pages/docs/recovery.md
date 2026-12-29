---
layout: ../../layouts/Docs.astro
title: Recovery
description: Passkey backups and recovery codes in PiriLock.
lead: Losing every device shouldn't mean losing your data. PiriLock requires recovery before the first sync.
---

## Two ways back in

- **Passkey backup:** the main path. The identity key is sealed with a key derived from your passkey (WebAuthn PRF).
- **Recovery code:** the fallback. 160 random bits, shown as 32 characters in 8 groups of 4.

Either one is enough to turn sealing on. Each new vault key is also backed up as it's created, so a backup never needs rewriting after a rotation.

## Recovery code

```ts
const code = await piriLock.createRecoveryCode();
// show it in 8 groups of 4, then ask for the last group back
const saved = await piriLock.confirmRecoveryCode(lastGroup);
```

The code counts as saved only after the person types its last group back.

## Passkey backup

```ts
await piriLock.savePasskeyBackup(prfOutput, credentialId);
```

Passkey PRF support varies by platform and password manager, which is why the recovery code stays as the fallback.

## Restoring on a new device

```ts
await piriLock.restoreWithRecoveryCode(code, "New iPhone");
// or
await piriLock.restoreWithPasskey(prfOutput, credentialId, "New iPhone");
```

Restoring opens the backup, opens every vault key backup, creates fresh device keys signed with the recovered identity, and registers the device.

The key directory allows 10 backup reads per vault per hour. Every answer says how many tries are left, and a refusal says when tries come back.
