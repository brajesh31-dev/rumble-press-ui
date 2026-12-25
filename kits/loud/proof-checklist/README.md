# Proof Checklist

A local print-preflight checklist contains two independent three-item groups, Artwork and Press. Check individual items, filter the visible group or use Check Shown / Clear Shown to change only the visible group. The overall progress meter and textual completion always reflect all six items, including hidden ones.

The group attribute accepts all, art or press. The value property returns or replaces {checked, group}, where checked is a canonical array of known IDs. Duplicate and unknown IDs are ignored. The readonly result adds per-group counts, overall done/total and complete. checklist-change bubbles and is composed for actual changed user input, with result plus source. Programmatic assignments are silent.

Native item checkboxes and filter buttons have labels and explicit state. Changing filter does not alter completion; overall meter exposes current checked count. Text results do not rely on colors. The progress shadow part exposes meter layout; reduced motion suppresses width animation and listeners clean up on detach. Model tests verify group isolation, all-plus-one toggle and sanitization. Browser tests mark artwork, change filter and mark press, verify full completion, clear selected group, and check hidden state.

This is a local illustrative checklist, not actual production inspection or compliance certification.

## Install and use

From the source root, `npm install ./kits/loud/proof-checklist`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-proof-checklist></rumble-proof-checklist>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
