# Optical Margin Switch — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Finite local sample index0..3, bounded offset amount, Boolean hang; result punctuation/body/text/shift. Offset applies only while enabled, text unchanged.

Observed configuration attributes in the current runtime: `sample,amount,hang`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-optical-margin></rumble-optical-margin>
```

```js
await customElements.whenDefined('rumble-optical-margin');
const el = document.querySelector('rumble-optical-margin');
el.addEventListener('optical-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"sample":0,"amount":8,"hang":true};
console.log(el.result);
```

The observed custom event, `optical-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Amount8 hang true→shift8; false→0. punctuation+body equals original text; sample999 clamps3.

The committed pure-model tests encode the following distinct verified scenarios:

- hanging offset only applies while enabled and original text preserved.
- all four local samples begin with defined punctuation.
- amount and sample bounds are independent.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/optical-margin-switch/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native sample/amount/switch; optical-change shows effective shift independent of text. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
