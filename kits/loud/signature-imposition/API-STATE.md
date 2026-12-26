# Signature Imposition — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Pages normalized to a 4..64 multiple of four, bounded sheet index and front/back side; getter supplies derived total and page pairs. flip() changes side.

Observed configuration attributes in the current runtime: `pages,sheet-index,side`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-signature-imposition></rumble-signature-imposition>
```

```js
await customElements.whenDefined('rumble-signature-imposition');
const el = document.querySelector('rumble-signature-imposition');
el.addEventListener('imposition-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"pages":16,"index":0,"side":"front"};
console.log(el.value);
```

The observed custom event, `imposition-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

16 pages, sheet0 front [16,1], back [2,15]. Last sheet3 front [10,7], back [8,9]. Every page appears exactly once across sheets.

The committed pure-model tests encode the following distinct verified scenarios:

- folded booklet pages round to multiples of four.
- 16-page saddle-stitch physical sheet arrangement.
- every page occurs exactly once across each signature.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/signature-imposition/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native page-count selection, previous/next and flip; observe imposition-change. Read page numbers, not the decorative fold pose. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
