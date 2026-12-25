# Column Grid Composer

A real editorial CSS grid renders independent tracks as miniature text columns. Select a visible track and choose its relative weight, then change canvas width, gap or track count. Track proportions respond to weights, and precise selected width is reported from the numeric model.

| Attribute and value key | Default | Domain |
|---|---:|---|
| count | 3 | 2–6 tracks |
| gap | 8 | 0–20 canvas units |
| width | 300 | 120–600 canvas units |
| selected | 0 | zero-based existing track |

The value property reads/replaces {count, weights, gap, selected, width}; weights are independent integers 1–5 and preserved for surviving tracks. The readonly result adds usable = width − (count−1) × gap and widths distributed by each weight divided by the total. The visual grid uses equivalent CSS fr tracks and proportional gaps while scaling to the available frame. grid-change bubbles and is composed on actual changed user inputs, with result and source. Programmatic updates are silent.

Click or activate any track button by keyboard; labels include exact width and weight, and pressed state marks selection. Focus is restored on track rebuild. Native select and numeric fields provide accessible controls. The proof shadow part exposes the grid frame; event listeners clean up on detach. Model tests verify conservation and bounds; browser tests select independent column weights, reduce column count and reset.

## Install and use

From the source root, `npm install ./kits/loud/column-grid-composer`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-column-grid></rumble-column-grid>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
