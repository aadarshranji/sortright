# SortRight: stop wish-cycling

**Arbiter Hacks V1 · Rethinking Waste track**

## The waste problem
Recycling bins get contaminated with things that don't belong: soft plastics, nappies, greasy
boxes, coffee cups, and, worst of all, lithium batteries, which start fires in trucks and sorting
facilities. One contaminated load can be sent straight to landfill. People mostly aren't lazy,
they're guessing ("wish-cycling"), and bin rules differ from place to place.

## What SortRight does
1. Point your phone camera at an item (or upload a photo).
2. **Before** showing the answer, it asks which bin you were about to use.
3. An on-device AI model (OpenAI CLIP via transformers.js, zero-shot over 25 common problem items)
   identifies the item and shows the right bin for your bin system, plus a one-line why.
4. If your guess would have contaminated recycling or binned a hazard, it counts as a
   **mistake caught**, and the item's weight is added to **kg of contamination avoided**.

No API key, no account, no upload: the image never leaves the phone.

## How we measure success
- **Mistakes caught** and **kg of contamination avoided** per user (shown live).
- **Gut accuracy**: how often the user's own guess matched the right bin. If SortRight works,
  this number rises over time, which means people are learning the rules, not just looking them up.
- At scale: a council or building manager would compare bin audit contamination rates before and
  after a SortRight rollout (QR code sticker on the bins).

## Run it
Open `index.html` through any static server (or GitHub Pages). First load downloads the model
(~90 MB), after that it's cached and works offline.

## Built with
Vanilla JS, transformers.js (Xenova/clip-vit-base-patch32, zero-shot image classification),
getUserMedia camera API, localStorage.

## Next steps
Council-specific rule packs, a "scan the barcode" fallback, and a bin-sticker QR mode for shared
buildings with a contamination dashboard.
