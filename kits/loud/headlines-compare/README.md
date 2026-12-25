# Headlines Compare

Two separately editable local headlines appear on parallel proof strips and share one actual CSS font size from 12 to 36 pixels. The measured width is calculated with the browser Canvas text measurement API at the same Arial font and weight as the displayed text. The result reports both widths, absolute difference and which is wider (or tied). Selecting headline A or B is independent of relative measured width and does not discard either input. Unlike Headline Fit, this comparison never changes the input font size to fit an available width.

The a, b, size and selected attributes initialize state. value returns/replaces normalized settings, and result reports widthA, widthB, difference and longer. Measurements are rounded to one decimal place, independent of the selected proof. The headline-compare-change event bubbles and is composed, with updated result and changed user input field. Programmatic assignments are silent. Text is limited to 48 characters each and rendered only as textContent. Measurement limitations include font fallback, shaping, browser rendering and actual available line space.

Native labeled text and shared-size controls are keyboard-accessible. Selection buttons expose aria-pressed independently and the result explicitly describes measured widths and chosen proof. Overflowing samples remain horizontally inspectable within their own proof strips. Tests use a deterministic measurement function to verify comparison math, tie behavior and normalization; hosted checks edit both strings, compare widths and select B. No external fonts or text services are loaded.

## Install locally

From the source root, `npm install ./kits/loud/headlines-compare`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-headlines-compare></rumble-headlines-compare>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
