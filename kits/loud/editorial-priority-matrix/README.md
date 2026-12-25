# Editorial Priority Matrix

An original editorial map holds four fixed story identities. The vertical axis is impact (higher means greater impact) and horizontal axis is effort. Each independently bounded 0–10 coordinate classifies a story as quick (high impact/low effort), major (both high), minor (both low), or review (low impact/high effort). The threshold is five, inclusive for high classification. Select any story and move it using its actual plotted marker, arrow keys, a native story select or native range inputs.

The value property reads/replaces a defensive {items, selected}; the four sample story IDs/titles are retained through sanitization; only their independent coordinates are configurable. The readonly result includes classified records and current. priority-change bubbles and is composed for actual changed user controls and includes result plus source. Programmatic assignment is silent. There are no required attributes.

Each marker is a native button with story name, exact coordinates and pressed state. Arrow keys adjust one unit; pointer drag uses capture and releases on up/cancel/lost-capture. Native ranges provide a non-drag alternative. Quadrant and coordinates are visible in text, independent of the colored cells. The matrix is a documented shadow part and listeners clean up upon disconnect. Model tests check all four classification boundaries, independent state and sanitized identity. Browser checks move a story with keyboard and change an individual coordinate through its range. This is a local illustrative prioritization aid, not an automated editorial policy.

## Install and use

From the source root, `npm install ./kits/loud/editorial-priority-matrix`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-editorial-matrix></rumble-editorial-matrix>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
