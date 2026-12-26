# Press Queue — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Finite stable IDs, statuses queued/printing/done and at most one printing item; normalization deduplicates even truncated IDs. Methods start/complete/reset/move act on local jobs.

The current component has no observed configuration attributes. Initialize via the actual JavaScript value property after registration. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-press-queue></rumble-press-queue>
```

```js
await customElements.whenDefined('rumble-press-queue');
const el = document.querySelector('rumble-press-queue');
el.addEventListener('queue-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = [{"id":"a","label":"A","status":"queued"},{"id":"b","label":"B","status":"queued"},{"id":"c","label":"C","status":"queued"}];
console.log(el.value);
```

The observed custom event, `queue-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Move b before a gives b,a,c. Start b then moving that active item is refused. Complete b lets next queued job start; reset returns all statuses queued.

The committed pure-model tests encode the following distinct verified scenarios:

- normalization enforces unique identities and one printing job.
- queued tickets reorder by adjacent button or target drag; active ticket stable.
- start/complete lifecycle and reset maintain at most one active ticket.
- truncated caller IDs remain unique.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/press-queue/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Use drag or explicit arrow buttons, Start/Complete/Reset; queue-change jobs snapshot. A visual printing status does not operate a press. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
