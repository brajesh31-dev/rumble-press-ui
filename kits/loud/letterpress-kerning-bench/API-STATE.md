# Letterpress Kerning Bench — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Four independent signed gaps clamp −12..18, selected0..3, size bounded; result total signed sum and selected pair. Copies isolate arrays.

Observed configuration attributes in the current runtime: `selected,size`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-kerning-bench></rumble-kerning-bench>
```

```js
await customElements.whenDefined('rumble-kerning-bench');
const el = document.querySelector('rumble-kerning-bench');
el.addEventListener('kerning-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"pairs":[0,-5,0,8],"selected":3,"size":40};
console.log(el.result);
```

The observed custom event, `kerning-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Gaps [0,-5,0,8] total3 selected pair SS. Extreme imported pairs [-100,100,'bad',2] normalize [-12,18,0,2].

The committed pure-model tests encode the following distinct verified scenarios:

- pair edits remain independent and total is signed.
- extreme positions and size are bounded.
- returned state and pair arrays are defensive copies.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/letterpress-kerning-bench/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Select actual pair using native buttons, adjust range and size; kerning-change. Do not rely on visual letter spacings as validated type metrics. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
