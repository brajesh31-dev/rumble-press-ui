# Proof Wipe — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

value rounded/clamped integer0–100 controls real clip percentage; beforeText/afterText independently bound78 code points. 0 shows original,100 revision. Programmatic writes render silently.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-proof-wipe name="revision" value="25" before="Original edition" after="Revised edition"></rumble-proof-wipe>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-proof-wipe');
const el = document.querySelector('rumble-proof-wipe');
el.value = 62.6;
console.assert(el.value === 63);
el.value = 100;
console.assert(el.value === 100);
console.log(new FormData(document.querySelector('#proof-form')).get('revision'));
```

Named form submits integer string; reset restores declared value; disabled omitted. At100 form value revision='100' while source strings remain unchanged. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Real range and stage drag emits input/wipe-input {percentage} when changed; release or native range commit emits change/wipe-change; original/split/revision shortcuts emit pair on actual change. Preserve pointer/native range distinctions. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Set0,50,100 and check actual clipping; fractional assignment62.6→63. Native arrows/Home/End and direct drag, shortcut button pressed states, text labels and independent instances; reduced motion retains exact value.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
