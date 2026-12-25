# Registration Grid

Four separate registration marks emulate independent local sample measurements at the corners of a sheet. Select a point and move its signed X/Y value with native ranges or its arrow keys; each point has its own state. The proof displays actual displaced dots relative to independent target centers. Align Point affects only the selected corner; Align All resets each independent pair to zero.

The selected attribute is a zero-based index 0–3. The value property returns or replaces a defensive object {points, selected}, where points contains four x/y integer pairs bounded −5…5 local units. The readonly result adds labels, per-point Euclidean radial errors, maximum, mean and exact all-aligned state. grid-align-change bubbles and is composed for actual user changes, with result and source. Programmatic state changes are silent.

Each mark is a native button exposing location, exact offsets and pressed state; arrow keys change only that focused point. Native X/Y ranges provide an alternate path. Selected point and maximum radial error are textual in addition to graphics. The grid shadow part exposes the point layout; reduced motion removes marker transitions and listeners disconnect cleanly. Model tests verify independent point updates, Euclidean statistics, exact alignment and bounds. Browser tests change one point with arrows, align it only, then align all other independent points.

This is a local illustrative four-point measurement model, not a calibration method for actual machinery.

## Install and use

From the source root, `npm install ./kits/loud/registration-grid`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-registration-grid></rumble-registration-grid>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
