# Type Scale Composer — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Base/ratio/selected bounded; exponential hierarchy produces five sizes and current. Derived scale monotonic for ratio1.1..1.6.

Observed configuration attributes in the current runtime: `base,ratio,selected`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-type-scale></rumble-type-scale>
```

```js
await customElements.whenDefined('rumble-type-scale');
const el = document.querySelector('rumble-type-scale');
el.addEventListener('scale-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"base":16,"ratio":1.25,"selected":2};
console.log(el.result);
```

The observed custom event, `scale-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Base16 ratio1.25 gives [12.8,16,20,25,31.3], selected2 current20. Invalid base0 ratio10 selected90 clamps10,1.6,4.

The committed pure-model tests encode the following distinct verified scenarios:

- scale uses actual exponential ratio and base at semantic level zero.
- ratio always yields a monotonic positive scale across bounds.
- size, ratio and selection are constrained.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/type-scale-composer/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native base and ratio inputs plus level buttons; scale-change result used for application token preview. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
