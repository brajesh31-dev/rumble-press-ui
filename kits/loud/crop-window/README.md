# Crop Window

This original Rumble Press control turns a miniature print poster into a usable crop proof. The darkened waste area exposes the actual retained rectangle. Select and move the crop, resize any corner while keeping the opposite corner stable, or use the numeric alternatives. The underlying reference paper is 100 × 72 abstract units and the minimum dimension is 12 units.

## Install

```bash
npm install ./kits/loud/crop-window
```

```html
<script type="module" src="./component.js"></script>
<rumble-crop-window x="16" y="10" width="68" height="52"></rumble-crop-window>
```

## API and behavior

- Attributes `x`, `y`, `width`, `height` represent a bounded rectangle.
- `value` supplies or accepts a copy of the bounds; assignments are normalized and reflected.
- `reset()` restores the initial press crop.
- `crop-change` emits newly validated rectangle bounds, area fraction and source. The event bubbles across the shadow boundary.
- Shadow parts `stage` and `crop` expose the rendering surface and selection.

The crop accepts arrows when focused; each corner accepts the same keyboard movement semantics for resizing. Shift uses five-unit increments. Numeric inputs independently expose each coordinate. The pointer uses a source-unit conversion based on the responsive viewport, and capture preserves control while a pointer crosses the edge. This is a layout interaction, not a production image editor or a file processing service.

## Verification and license

Unit tests cover minimum size, bounded edges, size-preserving moves, opposite corner stability and retained area. Browser interaction will test keyboard movement, numeric coordinates, reset and pointer handles in the Pages gate. Original MIT code and graphics. No sound, recordings or external assets.
