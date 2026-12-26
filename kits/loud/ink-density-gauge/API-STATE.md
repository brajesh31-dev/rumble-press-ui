# Ink Density Gauge — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Density/target bounded in0..2.5, tolerance bounded, result low/high, signed offset and status. Both exact band endpoints count within.

Observed configuration attributes in the current runtime: `density,target,tolerance`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-ink-density></rumble-ink-density>
```

```js
await customElements.whenDefined('rumble-ink-density');
const el = document.querySelector('rumble-ink-density');
el.addEventListener('density-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"density":1.28,"target":1.4,"tolerance":0.12};
console.log(el.result);
```

The observed custom event, `density-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

1.28 and1.52 at target1.4 ±.12 are within; 1.27 low,1.53 high. Density1.21 offset −.19. Domain clips threshold boundaries.

The committed pure-model tests encode the following distinct verified scenarios:

- classifies both exact tolerance boundaries.
- defaults and clamps invalid readings without allowing negative density.
- bands stay inside gauge domain with signed offsets.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/ink-density-gauge/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use labelled density/target/tolerance ranges and center action. Read numeric offset and verdict rather than needle/ink color alone. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
