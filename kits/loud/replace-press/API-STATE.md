# Find & Replace Press — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

value≤160 Unicode code points, find/replacement literal≤40; query escapes regex symbols, nonoverlapping matches, caseSensitive optional Unicode simple case-insensitive default. replaceNext starts at internal cursor, wraps once; Replace All atomic, refuses overlimit, no-op, disabled or no match.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-replace-press name="article" value="A.A A.A" find="A.A" replacement="$"></rumble-replace-press>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-replace-press');
const el = document.querySelector('rumble-replace-press');
console.assert(el.matchCount === 2);
console.assert(el.replaceNext());
console.assert(el.value === '$ A.A');
console.assert(el.replaceAll());
console.assert(el.value === '$ $');
console.log(new FormData(document.querySelector('#proof-form')).get('article'));
```

Named field stores current source only; reset restores source/find/replacement/sensitivity attrs, stored form state preserves local parameters. Disabled omitted. After literal punctuation and dollar replacement submitted '$ $'. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Actual text edits and replacements emit input/change plus replace-input/replace-change {action,count,value,remaining}; query-change {find,replacement,caseSensitive,count} is not source mutation. Property assignments silent. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Use A.A and '$' to prove literal handling; next→'$ A.A', all→'$ $'. Empty search no match; empty replacement deletes; exceeding160 codepoints refuses entire edit. Keyboard native field, actual count and disabled/no-op.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
