# Ink Coverage Proof — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Four finite integer channels0–100; limit100–400, coverage sum independent. fit() proportionally reduces when excessive and never increases a channel.

Observed configuration attributes in the current runtime: `ink-limit`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-ink-coverage></rumble-ink-coverage>
```

```js
await customElements.whenDefined('rumble-ink-coverage');
const el = document.querySelector('rumble-ink-coverage');
el.addEventListener('coverage-change', event => {
  console.log('Changed local model:', event.detail);
});
el.limit = 280;
el.value = {"cyan":80,"magenta":80,"yellow":80,"black":80};
console.log(el.value);
```

The observed custom event, `coverage-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

320 total at limit280 gives excess40. Fit makes exact total280; second fit leaves compliant values unchanged. Exactly280 classifies near-limit.

The committed pure-model tests encode the following distinct verified scenarios:

- clamps independent bounded CMYK input.
- total and near-limit warning are accurate.
- fit proportions and never increases channels.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/ink-coverage-proof/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Move separate labelled native ranges and change limit control; observe coverage-change channel/limit/fit and proof overlay. A physical print profile is outside the sample. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
