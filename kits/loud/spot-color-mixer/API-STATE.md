# Spot Color Mixer — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Finite ink identities cyan/magenta/yellow/black/paper/blue, ratio0–100 and bounded total mass, result RGB/hex and massA/B. Blend is model arithmetic not physical color profile.

Observed configuration attributes in the current runtime: `a,b,ratio,total`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-spot-mixer></rumble-spot-mixer>
```

```js
await customElements.whenDefined('rumble-spot-mixer');
const el = document.querySelector('rumble-spot-mixer');
el.addEventListener('mix-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"a":"blue","b":"paper","ratio":37,"total":157};
console.log(el.result);
```

The observed custom event, `mix-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Swap blue/paper and complement37→63 preserves hex. Ratio100 equals A hex,0 equals B; summed rounded masses conserve157.

The committed pure-model tests encode the following distinct verified scenarios:

- endpoint blends reproduce exact endpoints and masses.
- weights sum to total at every integer ratio.
- swapping inks and complemented ratio preserves blend; invalid keys fallback.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/spot-color-mixer/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Change native ink selectors, ratio, batch and swap. Compare mix-change hex/mass/output; use host-specific profile separately. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
