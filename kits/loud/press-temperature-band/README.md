# Press Temperature Band

A local illustrative reference gauge places a red reading needle against an independently adjustable yellow interval. The axis spans 0–100 degrees Celsius, with integer steps and a five-degree minimum separation between lower and upper limit. It classifies readings below, within or above the selected inclusive interval and reports exact absolute distance to that interval. The reference is an authored visual teaching example, not a sensor feed, controller, equipment recommendation, or production safety instrument.

The reading, low and high attributes initialize independent state. The value property normalizes all inputs; result includes within, status and distance. Limits are constrained so they cannot cross; moving the lower bound above the current upper bound adjusts the upper bound only as necessary. band-change bubbles and is composed, containing the new result and user input source. Programmatic assignments remain silent. Native range controls provide keyboard adjustment; the visual track is aria-hidden because an explicit text result exposes the same data. Reduced motion disables needle and interval animation.

Model tests verify both inclusive boundaries, exact deviations, normalized extreme values and invalid values. Browser verification exercises a reading below the band, editing the lower limit and then moving the reading above the band. Use with independently labeled local examples only; this component deliberately does not communicate with equipment, measure physical temperatures, or suggest operational settings.

## Install locally

From the source root, `npm install ./kits/loud/press-temperature-band`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-press-temperature></rumble-press-temperature>
```

Run `npm run check` in its folder. The package includes original code and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
