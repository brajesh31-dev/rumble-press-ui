# Print Label Maker

An editable original label proof offers short, wide and tall formats. Each format changes actual label dimensions and independent title/code character budgets. The title accepts arbitrary local text up to a 40-character input boundary; the code is bounded to 18 input characters, required, and limited to uppercase ASCII letters, digits and hyphens.

| Format | Title budget | Code budget |
|---|---:|---:|
| short | 16 | 8 |
| wide | 26 | 12 |
| tall | 20 | 10 |

Attributes title, code and format initialize content; default local sample is RUMBLE PRESS / RP-001 / short. The value property reads/replaces independent state. The readonly result adds limit, issue array and valid flag. label-change bubbles and is composed for changed user input, with result plus source. Programmatic changes are silent.

Native labeled text inputs and format select expose exact character counts. Validation shows explicit text, not only red/yellow proof colors; local strings render with textContent. The proof and label shadow parts expose layout, event listeners clean up on detach. Model tests verify true format limits, allowed code characters and bounded input; browser checks a too-long title, chooses the appropriate format, and edits an invalid code. This is an illustrative label editor, not a barcode, shipping fulfillment or print file generator.

## Install and use

From the source root, `npm install ./kits/loud/print-label-maker`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-print-label></rumble-print-label>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
