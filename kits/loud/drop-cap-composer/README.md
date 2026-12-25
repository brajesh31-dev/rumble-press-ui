# Drop Cap Composer

Compose a true floated opening capital in an original paragraph proof. The sample uses a fixed 16 CSS pixel line-height, so the selected two, three or four-line span maps to cap height 32, 48 or 64 px. The gutter adjusts independently from 0 to 14 pixels. Choose one upper-case Latin letter and ink, reverse or outline treatment; the remaining paragraph flows around the floated block. The proof demonstrates CSS layout, not font-specific cap-height measurement.

The letter, lines, gap and ink-style attributes initialize state. The ink-style name intentionally avoids the built-in HTMLElement style attribute. The value object uses style and includes the only supported local treatments. result adds lineHeight, height, gutter and boxWidth. dropcap-change bubbles and is composed, reporting the changed user field; programmatic updates are silent. Invalid letter or style values normalize to the default. State is independent per instance and native input listeners clean up after detachment.

Native labeled letter, line span, gap and ink-treatment controls have visible focus and keyboard access. Explicit numerical output describes cap dimensions. The sample capital is supplementary visual content; lower-motion preferences disable size transitions. Model tests verify line-height multiples, input bounds and safe invalid letters. Hosted tests exercise a changed letter, maximum span and independent treatment. The sample is illustrative rather than an editing engine or PDF export.

## Install locally

From the source root, `npm install ./kits/loud/drop-cap-composer`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-drop-cap></rumble-drop-cap>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
