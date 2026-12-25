# Swatch Ledger

An original print-library swatch ledger stores up to eight independent named RGB colors. Selecting a swatch changes the large ink proof and exact uppercase six-digit hex value. Add a named swatch through a native color input, re-order it or remove a selected swatch, retaining stable IDs and valid neighboring selection.

The value property reads or replaces a defensive {swatches, selected}; each swatch has a validated ID, a plain text name of at most 30 characters, and a six-digit hexadecimal RGB value. Invalid IDs, invalid colors, blank names and duplicate IDs are excluded. The readonly result includes current (selected swatch or null) and position (one-based or zero when empty). swatch-change bubbles and is composed for actual changed user events, source identifies selection, move, removal or insertion. Programmatic updates are silent; no attributes are required.

Native list buttons expose names, exact hex values and pressed selection. Color chips and textual hex output provide redundant cues. The color and text fields are keyboard reachable; rows restore focus upon reorder/selection. Swatches and sample parts expose layout. Text is rendered with textContent and colors are validated before applying CSS. Listeners clean up on detach. Model tests cover valid insertion, ordering/removal, duplicate and unsafe validation. Browser checks add a color, move it and remove it. This is a local RGB catalog, not calibrated ink measurement or shared persistence.

## Install and use

From the source root, `npm install ./kits/loud/swatch-ledger`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-swatch-ledger></rumble-swatch-ledger>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
