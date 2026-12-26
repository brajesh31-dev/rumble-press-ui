# Publication Calendar — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Gregorian year/month/day in bounded date range; normalized day clamps to month's actual last day. Result start Monday-first offset,count,iso. No timezone or scheduling inferred.

Observed configuration attributes in the current runtime: `year,month,day`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-publication-calendar></rumble-publication-calendar>
```

```js
await customElements.whenDefined('rumble-publication-calendar');
const el = document.querySelector('rumble-publication-calendar');
el.addEventListener('date-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"year":2024,"month":2,"day":31};
console.log(el.result);
```

The observed custom event, `date-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Feb2024 day31 → Feb29; Feb2100 28 days. Jan31→Feb28 in 2026; December31 moves to next year within bounds.

The committed pure-model tests encode the following distinct verified scenarios:

- Gregorian leap years handled including century exception.
- month shifts clamp day and day move crosses years.
- calendar emits correct Monday-first offset and bounded ISO date.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/publication-calendar/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Native month/day buttons plus cross-month keyboard navigation; date-change ISO value is local calendar selection. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
