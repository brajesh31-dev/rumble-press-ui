# Check Digit Stamp — API, state and native form integration

[Standalone preview](index.html) · [Actual typed declarations](index.d.ts) · [Source](component.js) · [Component guide](README.md)

## State model

body8 ASCII digits preserves leading zeroes, claimed one digit, expected null for incomplete. Weighted 3/1 alternating from left; check=(10−sum%10)%10. value valid 9-digit string else empty, setter splits sanitized digits.

## Independent consumer

The complete original module contains its own CSS/vector drawing and native custom element. It needs no adjacent model module, external image, font, library or audio. Keep this one-file runtime intact.

```html
<script type="module" src="./component.js"></script>
<form id="proof-form">
  <rumble-check-digit-stamp name="proof" body="12345678" check-digit="2"></rumble-check-digit-stamp>
  <button type="reset">Restore initial state</button>
</form>
```

```js
await customElements.whenDefined('rumble-check-digit-stamp');
const el = document.querySelector('rumble-check-digit-stamp');
el.claimed = '9';
console.assert(el.expected === '2' && !el.valid);
console.assert(!el.checkValidity());
console.assert(el.stamp());
console.assert(el.value === '123456782' && el.valid);
console.log(new FormData(document.querySelector('#proof-form')).get('proof'));
```

Named entry exists only when valid and enabled; invalid omitted, not merely masked. Native validity reports missing or mismatch; reset original attributes, stored state body/claimed. After snippet FormData proof='123456782'. Native reset dispatches a pre-reset event and invokes form-associated reset callbacks; when displaying post-reset FormData, read after the native default operation, not as an assumption from an animation.

## Event and commit boundary

User input/check-input detail {body,claimed,expected,valid,value}; native committed change/check-change. stamp fills real calculated digit and emits both only if changed and enabled. Programmatic setters silent. Consume the actual documented event detail and use a fresh copy when storing structured state. The shadow tree is encapsulation, not a trust boundary. Do not treat local validation/visual proof as authorization or a completed external operation.

## Worked behavioral regression

12345678 weighted68→2; claim9 invalid, then stamp correct2. Leading 0 retained; incomplete body expected null. Test validity, form omission and disabled fieldset. Fictional error check only, not cryptographic validation or real barcode/payment system.

The exact baseline 102-control source/browser workflow passed, including independent hosted runtime checks for the latest eight native editors. This guide additionally defines consumer expectations, not a fabricated fresh test run. Use the existing hosted browser checker and manual native keyboard/pointer cases at narrow and desktop viewports with reduced motion. Inspect actual state and FormData independently from the illustration, and keep original semantic controls and status accessible. Verify independent instances and record exact commit, expected and observed values/events.

The runtime and local data remain browser-local; host applications own secure validation, actual persistence and external actions. No protected music or audio generation is included.
