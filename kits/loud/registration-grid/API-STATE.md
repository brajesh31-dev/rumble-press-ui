# Registration Grid — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Four independent points each bounded ±5, selected index; result errors radial, worst/mean/aligned, isolated point arrays. Exact all-zero alignment.

Observed configuration attributes in the current runtime: `selected`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-registration-grid></rumble-registration-grid>
```

```js
await customElements.whenDefined('rumble-registration-grid');
const el = document.querySelector('rumble-registration-grid');
el.addEventListener('grid-align-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"points":[{"x":0,"y":0},{"x":0,"y":0},{"x":3,"y":4},{"x":0,"y":0}],"selected":2};
console.log(el.result);
```

The observed custom event, `grid-align-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Point2 (3,4) error5, other zero points unaffected. All zero aligned; one (1,0) not aligned. Extreme values clamp5,−5.

The committed pure-model tests encode the following distinct verified scenarios:

- independent control updates only selected point and calculates radial errors.
- all-zero points align, one nonzero point fails exact alignment.
- values clamp and returned point arrays are isolated.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/registration-grid/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use four labeled markers with arrows, x/y native ranges, one/all ALIGN; grid-align-change. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
