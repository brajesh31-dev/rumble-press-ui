# Spread Divider — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Ratio bounded20..80; horizontal/vertical direction independent; result first/second complementary sum100.

Observed configuration attributes in the current runtime: `ratio,direction`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-spread-divider></rumble-spread-divider>
```

```js
await customElements.whenDefined('rumble-spread-divider');
const el = document.querySelector('rumble-spread-divider');
el.addEventListener('split-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"ratio":61,"direction":"vertical"};
console.log(el.result);
```

The observed custom event, `split-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

61/39 total100; keyboard step21−5 clamps20,79+5 clamps80. Invalid direction normalizes horizontal.

The committed pure-model tests encode the following distinct verified scenarios:

- split proportions are complementary independent of direction.
- keyboard step clamps minimum and maximum panel ratios.
- invalid direction and values normalize safely.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/spread-divider/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Drag actual separator or use arrow/keyboard alternatives, direction button; split-change; verify real panel geometry and pointer cancellation. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
