# Text Wrap Ruler — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Bounded text/width/size, greedy actual word wrapping uses measurement; result lines,widths,overflow,widow; unbreakable token kept even if too large.

Observed configuration attributes in the current runtime: `text,width,size`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-text-wrap></rumble-text-wrap>
```

```js
await customElements.whenDefined('rumble-text-wrap');
const el = document.querySelector('rumble-text-wrap');
el.addEventListener('wrap-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"text":"AA BB CC DD","width":80,"size":20};
console.log(el.result);
```

The observed custom event, `wrap-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Deterministic fixture with controlled measure gives four lines 40 each and widow; unbreakable abcdefghijk stays full and overflow true. Browser font result may differ.

The committed pure-model tests encode the following distinct verified scenarios:

- greedy wrapping retains actual words and exact line widths.
- unbreakable token remains explicit overflow without losing text.
- whitespace and input size normalize while empty input is empty.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/text-wrap-ruler/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native text/width/font size input, wrap-change; check concatenated words preserve text and actual browser measured overflow. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
