# Headline Fit — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Bounded text,width,max and auto. Browser canvas measures actual font; result size,measured,fits,overflow. Auto chooses greatest allowed integer that fits; still overflows if min cannot fit.

Observed configuration attributes in the current runtime: `text,width,max,auto`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-headline-fit></rumble-headline-fit>
```

```js
await customElements.whenDefined('rumble-headline-fit');
const el = document.querySelector('rumble-headline-fit');
el.addEventListener('headline-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"text":"ABCDEFGHIJ","width":100,"max":44,"auto":true};
console.log(el.result);
```

The observed custom event, `headline-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

In deterministic model fixture with 5-unit per glyph at size10, auto finds size20 for 10 chars width100; actual browser font measurement can differ. Invalid measure fails safe.

The committed pure-model tests encode the following distinct verified scenarios:

- auto finds largest allowed integer size while manual preserves requested max.
- too long headline remains explicit overflow even at min font.
- input text and geometry bounded, invalid measurements fail safe.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/headline-fit/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Edit native text and width/max inputs, auto toggle; verify measured browser size against actual proof rather than assuming fixture font metrics. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
