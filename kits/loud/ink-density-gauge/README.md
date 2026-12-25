# Ink Density Gauge

An analog press-check dial with a red warning arc, yellow tolerance band, ink-black needle and explicit measured offset. It is a local illustrative comparison, not a measuring instrument. The native sliders manipulate three independent bounded values; CENTER sets reading to target without changing the target or tolerance.

| Attribute and value key | Default | Domain |
|---|---:|---|
| density | 1.21 | 0–2.50 |
| target | 1.40 | 0–2.50 |
| tolerance | 0.12 | 0.02–0.50 |

The value property reads or replaces a defensive state copy. The readonly result adds low, high, offset and status (low, within or high). The tolerance endpoints are inclusive and restricted to the dial domain. density-change is a bubbling/composed event for actual user-generated value changes; detail includes result and source. Setting properties/attributes updates state without dispatching synthetic user events. Native range controls operate with arrows and expose labels; the visible status conveys warning without needing arc color. The dial and status are named shadow parts. Motion respects reduced motion and listeners are disconnected when unmounted.

Verify the target band, endpoint classification and offset with the model tests. In a browser, adjust reading with arrow keys, then center it and confirm WITHIN BAND. Use a calibrated densitometer and actual press-specific target for production, not this educational sample.

## Install and use

From the source root: `npm install ./kits/loud/ink-density-gauge`. Import the ES module in a browser:

```html
<script type="module" src="./component.js"></script>
<rumble-ink-density></rumble-ink-density>
```

A registry distribution is original code only; public availability depends on a successful package release. The standalone HTML preview is intentionally silent and does not connect to an API. Run `npm run check` in this folder to check syntax and model contracts.

Original Brajesh Kumar code, MIT. No external image or audio assets.
