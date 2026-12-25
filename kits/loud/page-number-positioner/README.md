# Page Number Positioner

Place a real page-number label on a printed page specimen. The selected page number determines recto (odd) or verso (even) for a conventional left-to-right bound book. The outside position resolves to the right edge on odd pages and the left edge on even pages; inside reverses that relationship. Explicit left, center or right alignment ignores parity. Top/bottom edge and 2–16% inset are independent. The red binding edge changes with page parity and actual folio position moves accordingly.

The page, edge, align and inset attributes initialize independent state. value returns/replaces normalized settings; result adds odd, resolved side, x and y. folio-change is composed and bubbles for a genuine input change with its changed source. Numeric page edits commit on change so temporary editing does not force the number field to a default mid-entry. Programmatic writes are silent. The model accepts page 1–999 and explicit edge/alignment choices, and does not attempt to model book layout for right-to-left scripts or alternative binding conventions.

All settings have native labeled controls and keyboard access. The visual sample is hidden from assistive technology because the output reports recto/verso, number, vertical edge and resolved side. Reduced motion disables folio movement transitions. Tests verify both parity cases, inside/center placements and normalized bounds. Hosted browser checks changing the page parity and position edge. This proof is illustrative and not a full pagination engine.

## Install locally

From the source root, `npm install ./kits/loud/page-number-positioner`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-page-number></rumble-page-number>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
