# Ink Matrix — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

Exact 25 binary characters row-major; missing/other becomes0, excess discarded. inked popcount0..25; toggle index0..24, rotate clockwise, invert all bits, clear. False for invalid/disabled/no-op.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-ink-matrix name="stamp" value="0000000000000000000000000"></rumble-ink-matrix>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-ink-matrix');
const el = document.querySelector('rumble-ink-matrix');
el.toggle(0);
console.assert(el.inked === 1);
console.assert(el.value === '1' + '0'.repeat(24));
el.rotate();
console.assert(el.value[4] === '1');
el.invert();
console.assert(el.inked === 24);
console.log(new FormData(document.querySelector('#proof-form')).get('stamp'));
```

Named form submits exact bits; disabled omitted. Restore/reset native declared pattern, no external bitmap files. After rotate original top-left moves top-right and invert produces24 ones. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Actual changes (user or methods) emit native input/change and matrix-change {action,index,value,inked}; index−1 for whole matrix. Direct property assignment silent. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Toggle top-left, rotate clockwise to top-right, invert count24, clear empty. Keyboard arrows, Home/End, Ctrl endpoints, Space/Enter active, roving focus and count; invalid index no change.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
