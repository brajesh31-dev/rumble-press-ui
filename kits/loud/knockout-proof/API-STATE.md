# Knockout Proof — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Coordinates bounded (x0–100,y0–60), mode knockout/overprint governs subtraction of rectangle intersection from underlay only. Result shows overlap and individual ink areas.

Observed configuration attributes in the current runtime: `x,y,mode`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-knockout-proof></rumble-knockout-proof>
```

```js
await customElements.whenDefined('rumble-knockout-proof');
const el = document.querySelector('rumble-knockout-proof');
el.addEventListener('proof-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"x":55,"y":30,"mode":"knockout"};
console.log(el.result);
```

The observed custom event, `proof-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

At x55,y30 overlap544; switching to overprint adds544 to back ink area, front remains same. x100,y20 has no overlap.

The committed pure-model tests encode the following distinct verified scenarios:

- knockout subtracts exactly the intersection, overprint preserves the underlay.
- no area interaction if the two rectangles do not overlap.
- geometry and mode are sanitized.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/knockout-proof/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use labeled coordinate ranges and actual pressed mode buttons; see proof-change and text. Never infer real trapping/calibration from sample rectangles. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
