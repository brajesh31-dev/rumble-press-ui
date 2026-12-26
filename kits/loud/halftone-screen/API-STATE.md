# Halftone Screen — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Angle, frequency, tone and circle/square are bounded, result computes cell spacing and equivalent nominal area/radius/side. State not a raster printer profile.

Observed configuration attributes in the current runtime: `angle,frequency,tone,shape`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-halftone-screen></rumble-halftone-screen>
```

```js
await customElements.whenDefined('rumble-halftone-screen');
const el = document.querySelector('rumble-halftone-screen');
el.addEventListener('screen-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"angle":0,"frequency":12,"tone":75,"shape":"circle"};
console.log(el.result);
```

The observed custom event, `screen-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

At frequency12 and tone75 cell area75; πr² equals square side². Tone0 radius0; frequency4 cell spacing30.

The committed pure-model tests encode the following distinct verified scenarios:

- shapes derive exact nominal fill area.
- frequency changes cell spacing while tone zero has no pattern ink.
- angle, tone, frequency and shape are bounded.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/halftone-screen/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Separate native ranges and pressed shape buttons; screen-change with actual result. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
