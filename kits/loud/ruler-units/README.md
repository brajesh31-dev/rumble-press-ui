# Ruler Units

Convert local linear measurements among millimeters, inches and typography points. The standard relationship is 1 inch = 25.4 mm = 72 points. Editing the numeric quantity changes the physical measure; changing the selected unit converts the input quantity while preserving its physical meaning. The upper bound is one common physical length of 10,000 mm, represented in the selected unit, rather than three unrelated maximum input values. Results show all three units rounded to four decimal places. The display input rounds to six decimal places, while internal conversion preserves more precision where possible.

The value and unit attributes initialize quantity and unit; the value property reads/replaces normalized local state. result reports the same physical length in mm, inches and points. A composed bubbling units-change event reports genuine user changes with source value or unit. Programmatic assignments are silent. Numeric edits commit on change so temporary empty input does not interrupt editing; invalid input defaults to the equivalent of 25.4 mm. No physical DPI or real-world screen calibration is assumed.

Native labeled numeric and unit controls support keyboard operation. The three converted values are all visible numerical outputs; the illustrative ruler bar caps at 100 mm, so large quantities remain understandable without overflowing the proof. Reduced motion disables width transitions. Tests verify exact standard conversion, common upper bound and preservation through unit changes. Hosted checks change units and edit a new input; the ruler illustration is deliberately not a physical measurement instrument.

## Install locally

From the source root, `npm install ./kits/loud/ruler-units`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-ruler-units></rumble-ruler-units>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
