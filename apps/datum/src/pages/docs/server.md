---
layout: ../../layouts/Docs.astro
title: Running the server
description: Run RakaSync's sync server on Hono with Postgres.
lead: The server stores and filters changes. It runs on Hono with Postgres, and it never runs app logic beyond small validators.
---

## Create the app

```ts
const app = createApp({
  store,          // Postgres or SQLite store
  collections,    // name, kind, write rights and unique fields
  secret,         // at least 32 bytes, signs access tokens
  signIn: [method],
});
```

| Option | What it is |
| --- | --- |
| `store` | Where changes live. Postgres in production; SQLite for tests |
| `collections` | Each collection's kind, unique fields and who may write it |
| `secret` | HMAC key for access tokens, at least 32 bytes |
| `signIn` | The sign-in methods the server accepts |
| `accessTtlSeconds` | Default 15 minutes |
| `refreshTtlSeconds` | Default 60 days |

## Server collections

Each server collection lists the roles that may write it, for the whole workspace or for one store, and the unique fields it checks. Encrypted changes skip `validate`, because the server can't read them.

```ts
const things = {
  name: "things",
  kind: "patch",
  write: { workspace: ["owner", "manager"], store: ["owner", "manager", "staff"] },
  uniqueFields: ["sku"],
};
```

## Postgres

The Postgres store runs its migration on start. Each push locks its workspace and hands out sequence numbers under that lock, so they commit in order.

## Encrypted changes

When a collection is encrypted, the server stores and serves its changes unchanged and never reads them. It still checks sign-in, scope, role rights and duplicate unique values, through a keyed hash of each unique field.
