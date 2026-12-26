# Tab Stop Ruler — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Three ordered stops with minimum five units separation; selected index and Boolean snap. Snap rounds to five unit values then constrain; result four widths sum100.

Observed configuration attributes in the current runtime: `selected,snap`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-tab-stop-ruler></rumble-tab-stop-ruler>
```

```js
await customElements.whenDefined('rumble-tab-stop-ruler');
const el = document.querySelector('rumble-tab-stop-ruler');
el.addEventListener('tabstop-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"stops":[24,49,78],"selected":1,"snap":false};
console.log(el.result);
```

The observed custom event, `tabstop-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Move middle to99→[24,73,78]; move to−99→[24,29,78]. Snap first toward33→35; invalid import normalized monotonically.

The committed pure-model tests encode the following distinct verified scenarios:

- individual stops cannot cross and retain at least five units.
- snap rounds to five units and widths sum to full measure.
- imported stops are normalized monotonically.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/tab-stop-ruler/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Three independently labelled handles with arrows and numeric alternative, pointer capture; tabstop-change. Check actual width sum and selection. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
