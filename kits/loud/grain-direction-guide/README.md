# Grain Direction Guide

This original Rumble Press print-study control distinguishes the direction of paper fibers from the direction of a crease. Rotate the fibers independently or turn the fold line. The animated visual proof preserves both states and identifies whether the directions are parallel or cross-grain.

## Install

```bash
npm install ./kits/loud/grain-direction-guide
```

```html
<script type="module" src="./component.js"></script>
<rumble-grain-guide grain="0" fold="90"></rumble-grain-guide>
```

## Contract

- `grain` and `fold`: independent 0° long axis or 90° short axis values.
- `value`: copy of both directions, aligned boolean and relation string; assigning supported values updates the element.
- `rotate()` and `turnFold()`: one-axis transitions.
- `grain-change`: bubbles and composes changed state and source.
- Styling part `proof` exposes the diagram surface.

This is an educational visualization, not a machine setup or material guarantee. Real paper, moisture, coating and bindery equipment can change folding behavior. Use production guidance and test a physical sample.

Two explicit native buttons give pointer and keyboard equivalence; a text status identifies the relationship regardless of color. Reduced-motion removes proof transition while retaining meaningful grain/crease orientation. The model tests all four combinations and reversible orientation changes.

Original MIT code; no audio, external assets or network.
