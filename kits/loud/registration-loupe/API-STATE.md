# Registration Loupe — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Offsets are independent finite integers −20..20; radial distance √(x²+y²), aligned only at distance≤1. reset() aligns both and emits when it changes.

Observed configuration attributes in the current runtime: `x,y`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-registration-loupe></rumble-registration-loupe>
```

```js
await customElements.whenDefined('rumble-registration-loupe');
const el = document.querySelector('rumble-registration-loupe');
el.addEventListener('registration-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"x":1,"y":1};
console.log(el.value);
```

The observed custom event, `registration-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

At (1,1) radius √2 is not aligned despite each axis being one. At (0,1) aligned. Extreme (-100,87.6) clamps (-20,20).

The committed pure-model tests encode the following distinct verified scenarios:

- offset is finite, bounded and integer.
- target tolerance is radial.
- keyboard/pointer moves compose and clamp.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/registration-loupe/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use arrows or Shift+arrows (four-unit nudge), numeric axis inputs, actual overlay drag or ALIGN. Distinguish source input/keyboard/pointer/align/reset. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
