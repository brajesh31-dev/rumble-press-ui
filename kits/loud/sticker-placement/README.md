# Sticker Placement

Three original geometric stickers occupy independently editable positions on a local collage page. The selected star, seal or tag can move through pointer dragging, arrow keys, native coordinate sliders, or explicit selection. Movement preserves both other sticker positions. Each sticker has a 24% by 28% rectangular layout bound, allowing positions x=0–76, y=0–72. Pairwise collision detection uses actual positive rectangle intersections; touching edges are permitted. The circular seal uses the same conservative rectangular bound, not precise circular collision math.

The selected attribute initializes identity, while value provides independent copied stickers and selected ID and permits deliberate per-instance configuration. result returns the current sticker and every overlapping ID pair. A composed bubbling sticker-change event reports genuine user edits with source selected, x, y, keyboard, drag or reset. Programmatic changes remain silent. Pointer capture is released with pointer-up/cancel/lost capture and local drag state is cleared on detachment.

Native sticker buttons provide keyboard selection and directional movement, with Shift larger steps. Explicit labeled selector and coordinate ranges provide non-drag alternatives. Reset restores the authored positions and selection. Each button exposes pressed state; output reports selected position and overlap count independently of visual cues. Reduced motion disables movement transitions. Tests verify independent sticker state, actual overlaps versus edge contact, and bounds. Hosted verification moves one sticker and checks that both neighbors remain unchanged. This is a local layout proof, not an image compositing/export engine.

## Install locally

From the source root, `npm install ./kits/loud/sticker-placement`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-sticker-placement></rumble-sticker-placement>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
