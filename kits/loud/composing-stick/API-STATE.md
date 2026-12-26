# Composing Stick — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

value max12 Unicode code points (not grapheme clusters), cursor insertion boundary0..length; read-only proof survives subsequent edits. Value assignment resets caret to end, not proof. Successful insert/backspace modifies actual composition; imprint stores proof separately and does not substitute form value.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-composing-stick name="headline" value="TYPE"></rumble-composing-stick>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-composing-stick');
const el = document.querySelector('rumble-composing-stick');
el.cursor = 2;
console.assert(el.insert('!')); // TY!PE
console.assert(el.value === 'TY!PE');
console.assert(el.imprint());
el.backspace();
console.assert(el.value === 'TYPE' && el.proof === 'TY!PE');
console.log(new FormData(document.querySelector('#proof-form')).get('headline'));
```

Named form submits current composition, not last proof; disabled omitted. Native reset restores declared value and clears proof. Browser state restores composition. After snippet FormData headline='TYPE' while proof='TY!PE'. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

Actual content changes emit input/change and composition-change {value,cursor}; cursor slider emits cursor-change {cursor}; imprint event {text} after successful strike. Distinguish moving caret from editing and printing. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

Start TYPE; insert ! at caret2, strike, backspace, verify printed proof unchanged. Attempt insertion exceeding12 code points and check capacity; native range arrows/Home/End, Insert Enter, disabled/backspace. Distinguish code-point limit from visible grapheme count.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
