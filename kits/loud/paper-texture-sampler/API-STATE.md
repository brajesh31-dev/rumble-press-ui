# Paper Texture Sampler — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Finite paper stock and fiber/speckle/laid texture, density0..100 and angle bounded. Result color,spacing,opacity derived independently.

Observed configuration attributes in the current runtime: `paper,texture,density,angle`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-paper-texture></rumble-paper-texture>
```

```js
await customElements.whenDefined('rumble-paper-texture');
const el = document.querySelector('rumble-paper-texture');
el.addEventListener('texture-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"paper":"rose","texture":"laid","density":100,"angle":90};
console.log(el.result);
```

The observed custom event, `texture-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Density0 opacity0 spacing12; density100 opacity.6 spacing3. Rose stock color #F3C7C6, texture and angle remain independent.

The committed pure-model tests encode the following distinct verified scenarios:

- density independently controls spacing and opacity within bounded domain.
- paper changes only stock color while texture type remains independent.
- unknown paper/texture and extreme parameters are sanitized.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/paper-texture-sampler/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Select native stock/texture/density/angle and texture-change; original model surface only, not actual material measurement. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
