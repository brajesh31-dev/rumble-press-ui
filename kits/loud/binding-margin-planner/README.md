# Binding Margin Planner

Two facing-page shapes display actual derived content rectangles and highlighted gutter zone, with editable page dimensions and margins. The direction toggle switches the modeled physical left/right gutter assignments while preserving the same content width and height.

| Attribute and value key | Default | Domain |
|---|---:|---|
| width | 148 | 80–320 mm |
| height | 210 | 80–350 mm |
| gutter | 18 | 2 mm up to remaining width |
| outer | 12 | 2 mm up to remaining width |
| top | 14 | 2 mm up to remaining height |
| bottom | 18 | 2 mm up to remaining height |
| binding | left | left or right |

The value property is a defensive independent state. The readonly result adds contentW, contentH and physical left/right margin mappings for each page. Derived content dimensions remain at least four millimeters; changes are rounded to one decimal. margin-change bubbles and is composed on actual user changes; detail includes result plus source. Programmatic assignments are silent.

Native labeled numeric fields, visible dynamic maximums, pressed direction state and text content dimensions provide non-visual interaction pathways. The proof is a documented shadow part; event listeners clean up on detach. Model tests cover mirrored mappings, direction invariance and positive content area. Browser tests flip binding, change gutter and reset.

This is a local facing-page geometry aid, not a calibrated binding or imposition requirement.

## Install and use

From the source root, `npm install ./kits/loud/binding-margin-planner`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-binding-margin></rumble-binding-margin>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
