# Word Spacing Proof

Compare two copies of an editable local phrase: the first remains an unchanged typographic baseline and the second applies actual CSS word-spacing and letter-spacing independently. The contrasting paper strips let the viewer see both adjustment types without replacing the input or altering font size. Spaces are normalized for the model, and a phrase is limited to 72 characters. The word control is bounded from -2 to 16 CSS pixels; letter spacing is -2 to 8 CSS pixels.

The phrase, word and letter attributes initialize state. The value property reads or replaces normalized values; result includes the space count, Unicode code-point count, and separate estimated signed contributions from word and letter spacing. Bubbled composed spacing-change events report a genuine user edit and its source. Programmatic assignments do not emit these events. Empty phrases have exact zero contributions, regardless of signed settings. The estimate does not measure browser width and does not imply a one-to-one mapping between Unicode code points and shaped font glyphs.

Native text and range inputs have explicit names, focus indication and keyboard operation. If long content exceeds the proof width, both strips remain independently inspectable. The visible controls include a numerical distinction between word and letter contributions; the strips render textContent rather than user HTML. Model tests verify normalized boundaries, signed independent contributions, and empty input. Hosted checks adjust both range values and edit a three-word phrase. No typography service, downloaded font or external media is required.

## Install locally

From the source root, `npm install ./kits/loud/word-spacing-proof`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-word-spacing></rumble-word-spacing>
```

Run `npm run check` in its folder. The package includes original source and types, and public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
