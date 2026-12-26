# Proof Approval — API, state and integration contract

[Independent source demo](index.html) · [Typed declarations](index.d.ts) · [Component guide](README.md) · [Pure model](model.mjs) · [Model tests](model.test.mjs)

## Actual value and derived state

Three finite revisions A/B/C, statuses review/approved/changes. Only one approved revision; duplicate imported approvals resolved deterministically. Selecting alone is distinct from approval.

Observed configuration attributes in the current runtime: `selected`. Other values belong to the public JavaScript state; do not invent an attribute from a property name. This component does not implement native form association; the host reads the model explicitly and performs any submission or persistence.

## Host integration

Serve the complete local component folder, including its model import. Load the ES module before writing properties.

```html
<script type="module" src="./component.js"></script>
<rumble-proof-approval></rumble-proof-approval>
```

```js
await customElements.whenDefined('rumble-proof-approval');
const el = document.querySelector('rumble-proof-approval');
el.addEventListener('approval-change', event => {
  console.log('Changed local model:', event.detail);
});
el.value = {"selected":"A","records":{"A":"review","B":"review","C":"changes"}};
console.log(el.result);
```

The observed custom event, `approval-change`, bubbles and composes across the shadow boundary. Assigning the value property normalizes and renders without fabricating a user-action event. Explicit command methods, if present, have their documented independent behavior. Refer to [index.d.ts](index.d.ts) for actual value and detail types. Persist only explicitly needed values and validate on the application's trusted boundary; the illustration is not the authority.

## Worked boundary and verification

Approve A then B, A returns review, B approved, C changes preserved. Request changes or review revokes selected approval only.

The committed pure-model tests encode the following distinct verified scenarios:

- new approval replaces old approval without destroying requested-changes statuses.
- request changes or return to review revokes selected approval only.
- invalid imported duplicate approvals are normalized deterministically.

Run the actual isolated model test from the repository root:

```sh
node --test kits/loud/proof-approval/model.test.mjs
```

These tests validate deterministic model arithmetic and normalization. The baseline source/browser workflow succeeded for the 102-control manifest, but this guide does not claim a fresh independent browser check of each newly described scenario. For manual consumer verification: Activate actual revision selection and review/approval actions; inspect approval-change records and current status. Not authorization or externally signed approval. Add a second independently configured instance and inspect its unchanged value. Preserve keyboard alternatives, status text and reduced-motion behavior. Record exact commit, browser, viewport, input modality and actual event/result.

The original model is a browser-local design aid. It must not be treated as an equipment interface, remote task outcome, trusted authorization or production validation.
