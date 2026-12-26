# Press Sheet Nesting — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Inputs are original paper/art sizes, margin and regular-grid gap; orientation normal/rotate/best is separate. Layout reports cols/rows/n/rotate/utilization for uniform orientations only.

Observed configuration attributes in the current runtime: `orientation`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-sheet-nesting></rumble-sheet-nesting>
```

```js
await customElements.whenDefined('rumble-sheet-nesting');
const el = document.querySelector('rumble-sheet-nesting');
el.addEventListener('nesting-change', event => {
  console.log('Changed local model:', event.detail);
});
el.orientation = 'best';
el.value = {"sheetW":80,"sheetH":55,"artW":25,"artH":15,"margin":0,"gap":0};
console.log(el.layout);
```

The observed custom event, `nesting-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

80×55 and 25×15 gives 9 normal vs 10 rotated, best chooses rotate. A nonfitting image yields count0 and utilization0.

The committed pure-model tests encode the following distinct verified scenarios:

- uniform grid counts physical margin and gap.
- best uniform fit evaluates both orientations.
- non-fitting artwork yields zero not negative counts.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/press-sheet-nesting/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use native dimension fields and orientation select; check exact layout with nesting-change; no claim of globally optimal irregular nesting. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
