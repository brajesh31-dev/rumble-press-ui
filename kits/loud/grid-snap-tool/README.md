# Grid Snap Tool

A real movable original graphic tile occupies 16% of a local 100×100 normalized grid. Move its top-left coordinate with pointer drag, keyboard arrows, or exact numeric fields. Snap mode quantizes next movement to the selected 5–25 unit interval. Changing interval or toggling mode does not move the tile until a subsequent edit. Boundary clamping keeps the entire tile inside the 100-unit proof, even where the last boundary is not a multiple of the spacing.

Attributes x/y accept 0–84, step 5–25 (default 10), snap true/false. The value property returns or replaces independent state. The readonly result includes nearest grid column/row and exact aligned boolean. snap-change bubbles and is composed for actual user changes, with result and source. Programmatic updates are silent.

The tile is a native button with coordinate label. Arrow keys move one unit, Shift five units, or chosen interval while snap is on. Pointer capture retains grab offset and clears on up/cancel/lost capture; native numeric controls provide non-drag alternatives. Text outputs show exact coordinates and whether aligned. The board shadow part exposes layout, and listener/pointer state cleans up on detach. Model tests verify snapping, free movement, boundary and bounds. Hosted browser verifies actual keyboard motion, changing snap and numeric boundary placement.

This is a normalized local geometric placement model, not a document/CAD export or production layout service.

## Install and use

From the source root, `npm install ./kits/loud/grid-snap-tool`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-grid-snap></rumble-grid-snap>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
