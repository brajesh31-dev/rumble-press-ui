# Masthead Alignment

An original masthead block moves on an editorial page preview without resizing or leaving the page. Horizontal positions are 0–64% and vertical 0–52%, since the block occupies 36% width and 48% height. Pointer dragging, keyboard arrows, native range adjustments and explicit edge/center anchors share the exact same normalized state. Optional four-unit snap approximates raw positions; the exact 26% vertical midpoint is preserved as a named alignment exception. Left, center and right anchors change only x; top, middle and bottom change only y.

The x, y and snap attributes initialize independent state; value reads/replaces raw normalized settings. result adds actualX, actualY and fixed block dimensions. A composed, bubbling masthead-change reports genuine user edits with source x, y, anchor, snap, keyboard or drag. Programmatic assignments do not emit user-change events. Pointer capture is limited to the active drag and cleared on pointer-up, cancel, lost capture or detachment.

A keyboard-focusable masthead accepts directional arrows; Shift increases movement. Independent labeled sliders and alignment buttons provide non-drag alternatives, and a snap button exposes pressed state. Output reports actual coordinates and grid/free state. Reduced motion disables placement transitions. Tests verify snap behavior, exact midpoint, anchor independence and full rectangle bounds. Hosted tests exercise keyboard movement, edge anchor and snap; no production page rendering or physical unit conversion is claimed.

## Install locally

From the source root, `npm install ./kits/loud/masthead-alignment`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-masthead-alignment></rumble-masthead-alignment>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
