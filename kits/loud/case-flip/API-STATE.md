# Case Flip — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

source editable up to120 Unicode code points, mode upper/lower/title/sentence, invalid upper. value read-only actual conversion; Unicode case can expand e.g. ß→SS. Title lowercases first, capitalizes first letter per whitespace-delimited word; sentence after start or .?!; not language-specific editorial rules.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-case-flip name="headline" source="print loud" mode="title"></rumble-case-flip>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-case-flip');
const el = document.querySelector('rumble-case-flip');
el.source = 'straße';
el.mode = 'upper';
console.assert(el.value === 'STRASSE');
el.mode = 'lower';
console.assert(el.value === 'straße');
console.log(new FormData(document.querySelector('#proof-form')).get('headline'));
```

Named form submits converted string; stored form state holds source and mode. Native reset restores source and mode attrs, disabled omitted. After snippet submitted headline='straße', not source+mode JSON. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Native text input emits input and case-change; committed change mirrors change; mode changes actual state and case-change detail {source,mode,value}. Property writes silent. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Test uppercase ß→SS and title 'print loud'→'Print Loud'; punctuation/whitespace in sentence mode and lower mode. Arrow radio selection, live output, actual native form reset from attributes, fieldset disabled.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
