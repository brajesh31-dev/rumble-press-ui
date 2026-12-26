# Page Map — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Bounded count/page and single/spread mode; result left/right nullable facing slots. Page1 cover has left null; trailing even page can have right null.

Observed configuration attributes in the current runtime: `count,page,mode`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-page-map></rumble-page-map>
```

```js
await customElements.whenDefined('rumble-page-map');
const el = document.querySelector('rumble-page-map');
el.addEventListener('page-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"count":12,"page":5,"mode":"spread"};
console.log(el.result);
```

The observed custom event, `page-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Page5 spread [4,5]; page12 [12,null], page1 [null,1]. Spread navigation cover→2→4→2→1.

The committed pure-model tests encode the following distinct verified scenarios:

- single cover, facing spreads and trailing unpaired page are exact.
- spread navigation moves between pairs and handles cover.
- selection clamps to resized document and single navigation bounds.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/page-map/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native page thumbnail/nav controls, grid arrows and mode; page-change reports actual selection. No hidden navigation or page rendering service. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
