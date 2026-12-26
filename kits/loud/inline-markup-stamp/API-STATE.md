# Inline Markup Stamp — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Normalized tokens and mark arrays containing only bold/italic/strike, unique per token; selected bounds. Result tokens and current marks, text preserved.

Observed configuration attributes in the current runtime: `text`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-inline-markup></rumble-inline-markup>
```

```js
await customElements.whenDefined('rumble-inline-markup');
const el = document.querySelector('rumble-inline-markup');
el.addEventListener('markup-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"text":"a b","marks":[["bold","italic"],["strike"]],"selected":0};
console.log(el.result);
```

The observed custom event, `markup-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Toggle bold off a token already bold+italic keeps italic; other token marks unchanged. Unknown marks discarded, empty text current [].

The committed pure-model tests encode the following distinct verified scenarios:

- multiple independent emphasis marks combine on selected token only.
- unknown marks and malformed inputs sanitize safely.
- empty content and bounded text preserve valid empty selected mark.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/inline-markup-stamp/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native token/mark buttons and text input, clear marks; markup-change. Text must remain literal, not injected HTML. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
