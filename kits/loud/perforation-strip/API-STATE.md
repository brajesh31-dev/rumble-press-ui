# Perforation Strip — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

prefix uppercase1–4 ASCII alphanumeric, defaultRP. count1–8, changing prefix/count makes fresh strip. value canonical remaining ordered IDs; torn history fresh array; tear one present/undo most recent/restore all, false if disabled or no change.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-perforation-strip name="remaining" prefix="INK" count="6"></rumble-perforation-strip>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-perforation-strip');
const el = document.querySelector('rumble-perforation-strip');
const first = el.value[0];
const second = el.value[1];
console.assert(el.tear(first));
console.assert(el.tear(second));
console.assert(el.undo());
console.assert(!el.value.includes(first) && el.value.includes(second));
console.log(new FormData(document.querySelector('#proof-form')).get('remaining'));
```

Named form submits JSON remaining IDs in original order; state restoration stores removed history; reset all tickets, disabled omitted. Read parsed FormData and compare actual value. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Accepted mutation emits native input/change and strip-change {action,id,remaining,torn}; property assignment silent. Undo is LIFO, no fabrication on invalid ticket. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Tear two actual IDs then undo second; test duplicate tear false, last undo and Restore. Check native ticket button disabled and focus transfer to another remaining ticket or Undo; count/prefix change resets history.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
