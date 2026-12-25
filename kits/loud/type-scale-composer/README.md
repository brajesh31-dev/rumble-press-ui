# Type Scale Composer

Five semantic type tokens—caption, body, subhead, title and display—are rendered in an original press specimen. Change the base font size (10–20 px) and ratio (1.10–1.60) to generate level sizes by an exponential rule: base × ratio to the power of −1, 0, 1, 2 or 3. The rendered fonts use the derived exact values, rounded to 0.1 pixels. Choose an individual specimen to inspect its value.

The base attribute defaults to 14, ratio defaults to 1.25, and selected defaults to 2 (zero-based index). The value property returns/replaces independent state; the readonly result contains the ordered sizes array and current selected size. scale-change bubbles across the shadow boundary for actual user changes; details include the result and source. Setters and attribute changes do not create synthetic user events.

Native number inputs are keyboard-accessible alongside semantic level buttons with explicit size labels and pressed state. Each level reports numeric text independently of the visual specimen; reduced motion suppresses font-size transitions. The samples shadow part is available for sizing and listener cleanup happens on disconnect. Model tests verify exponential values, monotonicity and bounds. Browser checks change the base and ratio, select display and reset.

This is an editorial CSS type token illustrator, not a font file, and the longest oversized labels may be clipped within the intentionally compact proof.

## Install and use

From the source root, `npm install ./kits/loud/type-scale-composer`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-type-scale></rumble-type-scale>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
