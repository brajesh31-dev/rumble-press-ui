# Sheet Stock Selector — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Known paper stock A4/A3/SRA3/A2/B2, portrait/landscape and bounded bed dimensions. Result actual sheet sizes and spare width/height, fits inclusive equality.

Observed configuration attributes in the current runtime: `stock,orientation,bedw,bedh`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-sheet-stock></rumble-sheet-stock>
```

```js
await customElements.whenDefined('rumble-sheet-stock');
const el = document.querySelector('rumble-sheet-stock');
el.addEventListener('stock-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"stock":"A4","orientation":"portrait","bedW":210,"bedH":297};
console.log(el.result);
```

The observed custom event, `stock-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

A4 at210×297 spare0,0 fits. A3 300×450 portrait fits, landscape doesn't. Unknown stock falls SRA3, bed clamps200..1000.

The committed pure-model tests encode the following distinct verified scenarios:

- orientation can change fit independently of stock and bed.
- exact fit has zero spare and is valid.
- unknown stock and invalid dimensions normalize safely.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/sheet-stock-selector/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native selector, orientation, bed fields and readable fit; stock-change; use real press dimensions independently. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
