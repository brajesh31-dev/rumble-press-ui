# Page Creep Estimator — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Bounded sheet count/index and positive caliper; result displacement=(sheet−1)×caliper, maximum and displayShift; compensation view affects only displayed shift.

Observed configuration attributes in the current runtime: `sheets,sheet,caliper,view`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-page-creep></rumble-page-creep>
```

```js
await customElements.whenDefined('rumble-page-creep');
const el = document.querySelector('rumble-page-creep');
el.addEventListener('creep-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"sheets":12,"sheet":12,"caliper":0.12,"view":"raw"};
console.log(el.result);
```

The observed custom event, `creep-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Sheet1 displacement0; sheet12 caliper.12 gives1.32. Switching compensated leaves displacement1.32 and displayShift0.

The committed pure-model tests encode the following distinct verified scenarios:

- outer sheet has no modeled creep and innermost sheet reaches maximum.
- compensation cancels modeled shift but not underlying physical estimate.
- changing sheet count bounds selected sheet; caliper stays positive.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/page-creep-estimator/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native sheet/caliper inputs and pressed view; observe creep-change. Physical booklet work needs independent production measurements. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
