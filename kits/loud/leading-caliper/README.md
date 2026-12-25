# Leading Caliper

Compare a real CSS font-size with independently controlled CSS line-height. The original print sample shows two to five lines, red rhythm guides, and a black caliper occupying one line-height. Font size is 8–28 CSS pixels, leading 8–48, and line count 2–5. The result reports leading-to-size ratio, signed pixel gap and total block height. Negative gap warns of potentially overlapping glyphs; it does not claim that every font would overlap because glyph metrics differ.

The size, leading and lines attributes initialize local state. The value property returns and replaces the normalized state. The readonly result includes ratio, gap, height and overlap. leading-change bubbles and is composed, with result and source for each genuine user input change. Programmatic assignments do not emit user-change events. The source sample uses actual line-height, font-size and block height, not a separately simulated text graphic.

Each setting has its own labeled native range and readable explicit numeric result. The visual proof is aria-hidden, so assistive technology does not read sample text as part of the controls. When necessary, the bounded proof can scroll to inspect the entire sample; reduced motion suppresses transitions. Tests verify exact calculations, independent bounds and negative gap; hosted browser verification changes inputs and checks actual reported values. This model is a CSS layout aid; physical point size and exact font-specific baseline or x-height metrics are outside its scope.

## Install locally

From the source root, `npm install ./kits/loud/leading-caliper`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-leading-caliper></rumble-leading-caliper>
```

Run `npm run check` in its folder. The package includes original code and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
