# Registration Loupe

Original Rumble Press component, independent of the inherited MIT controls.

## What it does

A two-axis registration proof simulates aligning two press plates. The cyan target stays fixed while the vermilion registration plate shifts. Drag the overlay, use arrow keys, edit numeric X/Y offsets, or press ALIGN. A radial error readout indicates how close the source ink is to the target: within one offset unit counts as registered.

## Install and preview

```sh
npm install ./kits/loud/registration-loupe
npm run check
npm run serve
```

Open `kits/loud/registration-loupe/index.html` or use the element in a consuming ES-module app.

```html
<script type="module" src="./component.js"></script>
<rumble-registration-loupe x="7" y="-5"></rumble-registration-loupe>
```

## API

| Interface | Meaning |
|---|---|
| `x`, `y` attributes | Integer offsets between -20 and 20 |
| `value` property | A copy of the current offset, `{x,y}`; assigning updates the visual state |
| `reset()` | Align both axes and emit a change if the value changes |
| `registration-change` | Bubbles/composes detail containing x, y, distance, aligned, source |
| `part="proof"`, `part="heading"` | Styling hooks for host integration |

The component has independent state per instance, cleans up event listeners on disconnect, and uses pointer capture for stable drags. Numeric input is a non-drag equivalent; the target accepts arrows (one unit) and Shift+arrow (four units). The illustrated target never plays audio or communicates with a service.

## Verification

Unit tests cover clamping, radial tolerance and directional movement. Browser tests should check pointer drag, keyboard nudges, numeric entry, ALIGN, independent instances, focus, mobility and reduced-motion behavior.

## License

MIT — original implementation by Brajesh Kumar's Rumble Press project. No upstream artwork or media is included.
