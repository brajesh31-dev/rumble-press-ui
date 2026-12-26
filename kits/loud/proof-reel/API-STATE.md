# Proof Reel — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

value committed snapshot capped80 code points, setter starts fresh one-entry reel. draft separate; history readonly fresh array, index actual selection. commit truncates future branch, keeps newest8; undo/redo/select restore selected draft. discard restores draft, no committed mutation.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-proof-reel name="headline" value="DRAFT A"></rumble-proof-reel>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-proof-reel');
const el = document.querySelector('rumble-proof-reel');
el.draft = 'DRAFT B';
console.assert(el.value === 'DRAFT A');
el.commit();
el.undo();
el.commit('DRAFT C');
console.assert(el.history.join('|') === 'DRAFT A|DRAFT C');
console.assert(!el.redo());
console.log(new FormData(document.querySelector('#proof-form')).get('headline'));
```

Named form submits committed value only, not unsaved draft. Reset restores declared single snapshot; state restoration keeps valid committed history and index. Disabled omitted; after snippet value DRAFT C. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Committed changes emit composed input/change and reel-change {action,value,history,index}; draft edits and discard do not invent a commit. Property assignments silent. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Commit B after A, Undo, commit C; verify old redo branch gone. Unsaved draft does not change native FormData, discard restores. At ninth snapshot oldest evicted. Keyboard commit and actual native buttons, aria-current; no external saving.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
