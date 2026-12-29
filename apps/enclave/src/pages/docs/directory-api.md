---
layout: ../../layouts/Docs.astro
title: Key directory API
description: The routes of PiriLock's self-hostable key directory.
lead: The key directory stores public keys, certificates and sealed copies. It is trusted to store and serve, never to keep secrets.
published: false
---

## Mount it

`@codetograph/pirilock-server` gives Hono routes under `/pirilock/v1` to mount on your own server. Your `authenticate` function turns your access token into a vault id; PiriLock never parses tokens itself. Storage is Postgres tables named `pirilock_*`.

```ts
app.route("/", createPiriLockRoutes({ store, authenticate }));
```

## Routes

| Route | What it does |
| --- | --- |
| `POST /devices` | Registers a pending device's public keys |
| `GET /devices` | Lists certificates, revocations and rotations |
| `GET /pending/{pairing_id}` | The new device's public keys, for pairing |
| `POST /certs` | Uploads a signed device certificate |
| `POST /wraps`, `GET /wraps` | Vault keys wrapped to devices |
| `POST /revocations`, `POST /rotations` | Signed revocation and rotation records |
| `PUT /epoch-backups`, `GET /epoch-backups` | Each vault key, sealed to the backup key |
| `PUT /backups/{lookup_id}`, `GET /backups/{lookup_id}` | Sealed backups, at most 64 KiB, 10 reads per hour |
| `PUT /pairings/{pairing_id}`, `GET /pairings/{pairing_id}` | The sealed pairing payload, kept 10 minutes at most |

## What it checks

The first certificate uploaded to an empty vault pins its identity key. After that, the directory checks signatures on the way in, so a client without the identity key can't add, revoke or rotate devices, and a removed device gets no new keys. Devices still verify everything they fetch.
