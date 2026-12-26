# Proof Checklist — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Finite canonical six IDs grouped art/press, group filter distinct from checked set. result per-group completion, total/done/complete; bulk operations scoped by selected group.

Observed configuration attributes in the current runtime: `group`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-proof-checklist></rumble-proof-checklist>
```

```js
await customElements.whenDefined('rumble-proof-checklist');
const el = document.querySelector('rumble-proof-checklist');
el.addEventListener('checklist-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"checked":["trim","fonts","trim"],"group":"all"};
console.log(el.result);
```

The observed custom event, `checklist-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Duplicates/unknowns omit; ['trim','fonts','trim'] becomes ['fonts','trim']. Completing art gives3/6 independent press count0; all then untoggle trim gives5/6.

The committed pure-model tests encode the following distinct verified scenarios:

- group completion leaves other group unchanged and reports partial progress.
- all set and one toggle restore precise incomplete state.
- invalid and duplicate item IDs are ignored in canonical order.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/proof-checklist/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native checkbox/filter/group action controls and real progressbar; checklist-change; completion is local selection, not inspection certification. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
