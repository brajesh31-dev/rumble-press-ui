# Baseline Grid

A red line grid and four original text lines are generated inside a local SVG proof. The line baselines are computed as offset + 10 + line index × raw leading. Adjust grid interval, leading and offset independently; the snap button rounds each raw baseline to the nearest grid line while retaining the original unsnapped geometry. Signed per-line nearest-grid distance is shown textually.

| Attribute and value key | Default | Domain |
|---|---:|---|
| step | 10 | 6–20 proof units |
| leading | 14 | 8–30 proof units |
| offset | 3 | 0 through grid interval−1 |
| snap | false | false/true |

The value property returns or replaces state, and the readonly result adds raw positions, actual rendered positions and signed errors. baseline-change bubbles and is composed for actual changed controls; details include result and source. Property/attribute updates synchronize without synthetic user events. All parameters use native labeled range fields and paired text, and the button exposes pressed state. Visible grid and numeric errors are redundant cues. The proof is a named shadow part; reduced motion suppresses baseline transitions and event listeners clean up on detach.

Model tests verify actual grid divisibility, signed error and bounds. Browser checks toggle snap to align actual lines, then change grid spacing, and verify raw positions reappear when snap clears. Extremely tight intervals can make nearby snapped lines coincide; the control is an illustrative alignment model, not a layout collision engine.

## Install and use

From the source root, `npm install ./kits/loud/baseline-grid`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-baseline-grid></rumble-baseline-grid>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
