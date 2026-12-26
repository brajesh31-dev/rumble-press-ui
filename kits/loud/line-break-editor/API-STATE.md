# Line Break Editor — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Whitespace normalized, at most12 words each≤24 chars; breaks are unique valid internal word-boundary indices. Result words/lines/widow.

Observed configuration attributes in the current runtime: `text`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-line-break-editor></rumble-line-break-editor>
```

```js
await customElements.whenDefined('rumble-line-break-editor');
const el = document.querySelector('rumble-line-break-editor');
el.addEventListener('linebreak-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"text":"MAKE NOISE IN INK","breaks":[2,3]};
console.log(el.result);
```

The observed custom event, `linebreak-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Breaks2,3 produce ['MAKE NOISE','IN','INK'], widow true; removing3 gives ['MAKE NOISE','IN INK']. Empty yields no lines.

The committed pure-model tests encode the following distinct verified scenarios:

- independent breaks produce exact line reconstruction and explicit widow.
- break indices are normalized, unique and bounded to word boundaries.
- empty input results in no lines; word count and length bounded.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/line-break-editor/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native text editor and independently labelled boundary toggles/clear; inspect linebreak-change reconstructed lines. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
