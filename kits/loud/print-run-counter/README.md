# Print Run Counter

A two-register print-floor ledger records accepted and rejected batches independently. The striped progress meter advances only for accepted sheets and never hides overrun: remaining becomes zero and a separate over-target value appears. Recording rejects does not advance completion, and Undo Batch removes the last recorded batch only.

| Attribute and value key | Default | Domain |
|---|---:|---|
| target | 500 | 1–10,000 good sheets |
| batch | 25 | 1–500 sheets per recorded batch |

The value property also contains a defensive history copy, containing {kind, count} objects. Imported history is bounded to 2,000 entries and invalid kinds are removed. The readonly result adds good, rejected, remaining, over and progress. The run-change event bubbles and is composed for actual changed user states, including target/batch edits, new records, undo and reset. Programmatic property and attribute setters are silent. Reset counts preserves target and batch.

Native controls are keyboard-accessible with explicit labels. The progressbar exposes an accessible current value; textual good/reject totals and overrun remain readable independent of color. Listeners clean up on detach and progress animation respects reduced motion. The progress shadow part exposes the meter for customization.

Model tests verify separate quantities, undo, overrun and normalization. Browser tests record accepted/rejected outputs, change target, undo and reset. This is an in-memory local sample, not a persistence or production-equipment integration.

## Install and use

From the source root, `npm install ./kits/loud/print-run-counter`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-print-run-counter></rumble-print-run-counter>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
