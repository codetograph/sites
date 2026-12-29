---
layout: ../../layouts/Docs.astro
title: Box scan
description: Photograph a box, let AI list what it sees, and confirm what reaches the ledger.
lead: AI proposes. You confirm. The ledger records only what you confirm.
---

## Plug in a recognizer

Recognition runs on a server you choose, so the phone does no heavy work. Pass a recognizer when you open the engine:

```ts
const recognizer = {
  async recognize({ photo, place, expected, signal }) {
    // upload the photo and return [{ label, quantity, thingId? }]
  },
};

const ledgerline = await createLedgerline({ driver, ids, recognizer });
```

`expected` lists what Ledgerline thinks is in the place, so your server can match against it. The engine waits a minute by default; set `recognizerTimeoutMs` to change that.

## Scan and confirm

```ts
const scan = await ledgerline.scan.start({ placeId: box.id, photo });
// show scan items to the person

await ledgerline.scan.confirm(scan.id, [
  { itemId: scan.items[0].id },                 // as proposed
  { itemId: scan.items[1].id, quantity: 3 },    // a different count
  { itemId: scan.items[2].id, name: "Wall plugs" }, // a new thing
]);
```

Only confirmed items reach the ledger, as movements tagged with the scan. Dismiss the rest with `scan.dismiss()`.

## Photos

The photo is saved on the box. Ledgerline stores where the app keeps the file and a hash of its bytes; it never opens the file itself.
