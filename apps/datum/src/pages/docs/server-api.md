---
layout: ../../layouts/Docs.astro
title: Server API
description: The HTTP endpoints of RakaSync's sync server, protocol version 1.
lead: Plain HTTPS with JSON. Workspace, user and device always come from the access token.
---

## Endpoints

| Endpoint | What it does |
| --- | --- |
| `GET /health` | Server status and time |
| `POST /auth/sign-in` | Signs a device in and returns its tokens |
| `POST /auth/refresh` | Swaps a refresh token for new tokens |
| `POST /auth/sign-out` | Signs the device out |
| `POST /v1/push` | Sends up to 500 changes |
| `GET /v1/pull` | Reads the feed after a cursor |

## Push

```http
POST /v1/push
Authorization: Bearer <access token>

{ "protocol": 1, "ops": [ ... ] }
```

The answer has one result per change, plus the server's time:

| Status | Meaning |
| --- | --- |
| `applied` | Accepted, with its sequence number |
| `duplicate` | Already accepted before, with its sequence number |
| `conflict` | Another item in the scope already holds this unique value |
| `forbidden` | The sender's role can't write this collection in this scope |
| `invalid` | The change doesn't pass the collection's checks |

## Pull

```http
GET /v1/pull?protocol=1&cursor=4117&limit=500
```

```json
{ "protocol": 1, "ops": [ ... ], "nextCursor": 4120, "hasMore": false, "serverTime": "..." }
```

A device only receives the stores its user may read. An app version older than the server accepts gets `upgrade_required`.
