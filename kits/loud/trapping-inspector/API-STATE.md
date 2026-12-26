# Trapping Inspector — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Signed shift bounded −3..3, nonnegative trap0..3, extension side left/right. Result left/right edges, gap/overlap/status computed, direction changes geometry not net gap.

Observed configuration attributes in the current runtime: `shift,trap,direction`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-trapping-inspector></rumble-trapping-inspector>
```

```js
await customElements.whenDefined('rumble-trapping-inspector');
const el = document.querySelector('rumble-trapping-inspector');
el.addEventListener('trap-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"shift":1.2,"trap":0.8,"direction":"left"};
console.log(el.result);
```

The observed custom event, `trap-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Shift1.2 trap.8 gap.4; trap1.2 meet; trap2 overlap.8. Opposite direction same gap.

The committed pure-model tests encode the following distinct verified scenarios:

- positive shift creates gap until trap exceeds shift.
- trap side changes the edge locations but not net gap.
- negative shift overlaps and input bounds preserve geometry.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/trapping-inspector/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use labeled numeric ranges and pressed direction buttons; inspect trap-change. Model visual, not actual machine setup. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
