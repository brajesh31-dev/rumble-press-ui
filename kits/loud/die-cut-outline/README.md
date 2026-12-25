# Die-Cut Outline

A five-vertex original vector outline can be changed through pointer dragging, arrow keys or independent numeric fields. Numbered movable handles correspond to the polygon vertex indices. The visual proof updates the actual polygon and the calculated intersection count and area.

The selected attribute is a zero-based index (0–4). The value property reads/replaces a defensive {points, selected} state. Exactly five points are expected; x and y clamp to 4–96 on the local proof. The readonly result adds absolute shoelace area, non-adjacent crossing count, and validity. Coincident vertices, crossing edges and zero area are invalid; the shape remains editable so the user can repair it. outline-change bubbles and is composed for actual changed inputs, selecting, dragging, numeric edits and reset; details include result and source. Programmatic property/attribute updates do not dispatch synthetic user events.

Native buttons for each point expose coordinates and pressed selection; arrows move a unit, Shift+arrows moves five. A native select and numeric inputs offer a non-drag route. Pointer capture is cleaned on up/cancel/lost capture; listeners are disconnected on detach. Text conveys validity independent of color. The proof is a shadow part. Model tests cover simple/crossing/duplicate polygons and isolated vertex movement. Browser tests move a vertex with keyboard and reset the outline.

This component edits an illustrative normalized polygon; it is not a physical cutter configuration, tolerance validation, or manufacturing instruction.

## Install and use

From the source root, `npm install ./kits/loud/die-cut-outline`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-die-cut-outline></rumble-die-cut-outline>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
