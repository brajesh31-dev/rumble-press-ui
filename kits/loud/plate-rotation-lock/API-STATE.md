# Plate Rotation Lock — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Raw angle wraps 0..359; locked view nearest quadrant while retaining raw. display/orientation derived; locked step follows displayed quadrants, unlocked step15°.

Observed configuration attributes in the current runtime: `angle,locked`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-plate-rotation></rumble-plate-rotation>
```

```js
await customElements.whenDefined('rumble-plate-rotation');
const el = document.querySelector('rumble-plate-rotation');
el.addEventListener('rotation-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"angle":47,"locked":true};
console.log(el.result);
```

The observed custom event, `rotation-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

47 locked→display90, unlock→47; locked355 forward→90; raw350 unlocked+15→5.

The committed pure-model tests encode the following distinct verified scenarios:

- locked rotation snaps to nearest quadrant, preserves raw angle.
- locked stepping advances actual displayed quadrants and wraps.
- unlocked values wrap and step in 15 degrees.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/plate-rotation-lock/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native angle range, lock pressed button and step buttons; compare rotation-change raw/effective state. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
