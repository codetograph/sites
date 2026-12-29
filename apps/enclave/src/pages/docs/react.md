---
layout: ../../layouts/Docs.astro
title: React hooks
description: Hooks from @codetograph/pirilock-react for setup, recovery and pairing screens.
lead: One hook for each screen in the setup, recovery and pairing flows, for apps that build their own look.
---

## Provider

```tsx
import { PiriLockProvider } from "@codetograph/pirilock-react";

<PiriLockProvider piriLock={piriLock}>
  <App />
</PiriLockProvider>
```

## Hooks

| Hook | For |
| --- | --- |
| `usePiriLock()` | The client itself |
| `usePiriLockStatus()` | Which flow to show, with recovery first when it's missing |
| `useRecoverySetup()` | The code in 8 groups, the last-group check and the passkey backup |
| `useNewDevicePairing(label)` | The QR text, polling and the 10-minute expiry |
| `useAddDevice()` | Scanning, the editable name and the confirm step |
| `useDevices()` | Listing and removing devices |
| `useRestore()` | A wrong code with tries left, too many tries with when they come back, and done |

A React Native screen kit built on these hooks is planned, so apps can drop in the whole flow.
