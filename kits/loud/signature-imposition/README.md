# Signature Imposition

An independent Rumble Press original that visualizes the page arrangement of an ordinary four-page-per-sheet saddle-stitched booklet. The printed signature flips between the front and reverse sides, and the state moves through real physical sheets rather than an arbitrary carousel.

## Install and use

```bash
npm install ./kits/loud/signature-imposition
```

```html
<script type="module" src="./component.js"></script>
<rumble-signature-imposition pages="16" sheet-index="0" side="front"></rumble-signature-imposition>
```

The 16-page example has four sheets; the outer sheet front carries 16 | 1 and its reverse carries 2 | 15. Navigate inward to see the remaining pages. The display is an instructional logical arrangement; it does not account for binding creep, paper thickness, duplex printer orientation or marks required by a production printer.

## API

| Attribute or property | Contract |
|---|---|
| `pages` | 4–64 pages, rounded up to the next multiple of four |
| `sheet-index` | Zero-based sheet number, clamped to available sheets |
| `side` | Front or back |
| `value` | Includes page count, sheet index, side and paired pages for both faces |
| `flip()` | Toggle face and dispatch the change event |
| `imposition-change` | Bubbles and composes detail with actual sheet state and interaction source |

The select and navigation use native controls. The rendered page numbers carry state in text, the sheet visibility is not communicated only through color, and the stage respects reduced-motion preferences. Styling surfaces are exposed as shadow parts `stage` and `sheet`.

## Verification

The model tests exhaustively validate every page from 4 to 64 appears exactly once in its corresponding signature. Additional tests check rounding, outer/inner sheet ordering and boundaries. Browser checks should exercise selection, logical page navigation, flipping, keyboard controls and independent instances.

MIT licensed original code; no audio or external service.
