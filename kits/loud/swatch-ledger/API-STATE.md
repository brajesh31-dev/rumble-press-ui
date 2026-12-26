# Swatch Ledger — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Stable IDs and ordered swatches, trimmed valid names and six-digit RGB; result selected current/position. Invalid unsafe IDs and invalid colors filtered.

The current component has no observed configuration attributes. Initialize via the actual JavaScript value property after registration. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-swatch-ledger></rumble-swatch-ledger>
```

```js
await customElements.whenDefined('rumble-swatch-ledger');
const el = document.querySelector('rumble-swatch-ledger');
el.addEventListener('swatch-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"swatches":[{"id":"s1","name":"Ink","hex":"#223344"},{"id":"s2","name":"Paper","hex":"#ffedcc"}],"selected":"s2"};
console.log(el.result);
```

The observed custom event, `swatch-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Paper '#ffedcc' normalizes '#FFEDCC'; reordering retains ID; remove selects stable neighbor. 'url(x)' and __proto__ ID invalid.

The committed pure-model tests encode the following distinct verified scenarios:

- valid insertion preserves original order and normalizes hex.
- moving then removing swatch preserves stable neighbor and no duplicate IDs.
- invalid color, empty name and unsafe identifiers are excluded.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/swatch-ledger/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native swatch names/hex, insert/reorder/delete and focus restoration; swatch-change carries new local order, not a device palette. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
