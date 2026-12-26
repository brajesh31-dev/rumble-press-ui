# Job Waste Ratio — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Counts bounded nonnegative, percent limit bounded; result total,ratio,status and allowedAtTotal floor. Equality within; total0 distinct empty.

Observed configuration attributes in the current runtime: `good,reject,limit`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-job-waste></rumble-job-waste>
```

```js
await customElements.whenDefined('rumble-job-waste');
const el = document.querySelector('rumble-job-waste');
el.addEventListener('waste-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"good":90,"reject":10,"limit":10};
console.log(el.result);
```

The observed custom event, `waste-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

90 good,10 rejects→10%, within limit10; limit9 over. Zero total empty ratio0 allowed0, no division error.

The committed pure-model tests encode the following distinct verified scenarios:

- ratio and limit classification are exact with explicit inclusive equality.
- zero total has explicit empty state, no division by zero.
- invalid inputs bounded and allowable count rounded down.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/job-waste-ratio/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use labelled good/reject/limit controls; waste-change actual ratio. No fabricated job data. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
