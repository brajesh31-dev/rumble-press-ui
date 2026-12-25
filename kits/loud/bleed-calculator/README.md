# Bleed Calculator

The press guide shows exactly how a rectangular printed design extends beyond its trim and leaves an inner safe region. A nested halftone scene visualizes artwork, cut edge and content boundary at a derived scale. Numeric results remain physically consistent when switching among millimetres, inches and points.

## Install

```bash
npm install ./kits/loud/bleed-calculator
```

```html
<script type="module" src="./component.js"></script>
<rumble-bleed-calculator trim-width="210" trim-height="297" bleed="3" safe="5" units="mm"></rumble-bleed-calculator>
```

## Contract

The attributes `trim-width`, `trim-height`, `bleed` and `safe` represent internal millimetres, whereas the UI displays the chosen `units`. Changing units never alters the physical print dimensions. The `value` getter/setter accepts a copy of internal dimensions; `dimensions` also returns calculated artwork and safe content dimensions. The `bleed-change` event bubbles/composes results with unit display selection and source. The component owns state per instance and aborts listeners when disconnected. Shadow part `diagram` exposes the visualization.

The model clamps unreasonable values so the safe content area never crosses its inner boundary. The diagram is to-fit, not a physical scale measurement or printer calibration. Use actual production printer specifications for final artwork.

## Verification

The local model gate checks millimetre/inch/point equivalence, symmetric bleed arithmetic, safe region arithmetic and bounds. Browser verification interacts with unit selectors and real inputs. Native labels, keyboard support, visible focus and textual results communicate actual state; reduced-motion removes size transitions.

MIT original code and local visuals; no external services, audio or third-party artwork.
