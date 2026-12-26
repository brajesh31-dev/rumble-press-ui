# Print Run Counter — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Target and batch bounded, history records good/rejected counted independently. Derived good,rejected,remaining,over,progress (capped100). Undo affects last batch.

Observed configuration attributes in the current runtime: `target,batch`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-print-run-counter></rumble-print-run-counter>
```

```js
await customElements.whenDefined('rumble-print-run-counter');
const el = document.querySelector('rumble-print-run-counter');
el.addEventListener('run-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"target":100,"batch":25,"history":[]};
console.log(el.result);
```

The observed custom event, `run-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Record good and rejected25 → good25,rejected25,remaining75; undo removes last rejected. Target10 with good25 gives over15 and remaining0.

The committed pure-model tests encode the following distinct verified scenarios:

- good and rejected batches stay independent, undo affects last batch only.
- target cannot hide overrun and progress never exceeds 100.
- imported data is bounded and unrelated history entries are filtered.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/print-run-counter/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native record actions and undo/reset; run-change captures actual history values; not a real press run tally. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
