# Print Label Maker — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Literal normalized title/code bounded lengths; short/wide/tall format determines real character limits. Code requires uppercase letters/digits/hyphen. Result issues and valid.

Observed configuration attributes in the current runtime: `title,code,format`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-print-label></rumble-print-label>
```

```js
await customElements.whenDefined('rumble-print-label');
const el = document.querySelector('rumble-print-label');
el.addEventListener('label-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"title":"AAAAAAAAAAAAAAAAAAAA","code":"RP-001","format":"short"};
console.log(el.result);
```

The observed custom event, `label-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

20-char title + RP-001 invalid short but valid wide with same text. abc_1 invalid characters; blank required text invalid. Normalization caps title40 code18.

The committed pure-model tests encode the following distinct verified scenarios:

- changing format changes real character validation without losing text.
- code is required and constrained to uppercase letters digits hyphen.
- unknown formats and long input are bounded.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/print-label-maker/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native editable fields/format; label-change; read exact validation feedback and literal text, no actual printing. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
