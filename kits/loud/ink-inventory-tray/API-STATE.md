# Ink Inventory Tray — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Four independent c/m/y/k quantities0–100, inclusive low threshold and selected reservoir, batch bounded; result records,total,low,current. Use/add affects selected only.

Observed configuration attributes in the current runtime: `threshold,selected,batch`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-ink-inventory></rumble-ink-inventory>
```

```js
await customElements.whenDefined('rumble-ink-inventory');
const el = document.querySelector('rumble-ink-inventory');
el.addEventListener('inventory-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"quantities":[72,45,30,88],"threshold":25,"selected":"y","batch":10};
console.log(el.result);
```

The observed custom event, `inventory-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Use10 of yellow gives [72,45,20,88], low ['y']; quantity equal25 low,26 not low; add cannot exceed100.

The committed pure-model tests encode the following distinct verified scenarios:

- independent selected ink adjustments do not alter neighbors.
- inventory bounds and threshold are inclusive.
- invalid selected ID and counts normalize.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/ink-inventory-tray/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native reservoir buttons/threshold/batch and Use/Add; inventory-change. This is not actual stock reconciliation. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
