# Tab Stop Ruler

An original horizontal typography ruler controls three independent tab stops and a four-column specimen. Move a stop through its pointer handle, arrow keys or numeric field. Stops remain ordered and separated by at least five local units. Snap 5 rounds the next movement to a five-unit marker while respecting neighboring bounds. The sample table uses real CSS track widths derived from stop gaps.

The selected attribute is a zero-based index 0–2; snap accepts boolean true or string true. The value property returns or replaces a defensive {stops, selected, snap}; imported stops normalize within 5–95 and maintain minimum spacing. The readonly result adds four segment widths summing to 100. tabstop-change bubbles and is composed for changed user inputs, with result and source. Programmatic updates are silent.

Native handle buttons include current positions and pressed selection. Arrow moves one unit or five with Shift/snap; pointer capture is cleared on release or disconnect. The native selected-stop dropdown and numeric input provide a non-drag route. Exact stop coordinates are present as text; the proof shadow part exposes layout. Event listeners clean up on detach. Model tests verify noncrossing bounds, snapping, total-width conservation and sanitization. Browser tests move a stop with arrow keys, enable snap and edit a numeric position.

This is a local normalized column ruler, not a font-specific tab stop parser or production layout file editor.

## Install and use

From the source root, `npm install ./kits/loud/tab-stop-ruler`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-tab-stop-ruler></rumble-tab-stop-ruler>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
