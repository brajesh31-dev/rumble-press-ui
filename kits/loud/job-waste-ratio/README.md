# Job Waste Ratio

A large printed yield proof compares independent accepted and rejected sheet counts. The exact waste ratio is rejected / (accepted + rejected) × 100. The bar separates these two quantities and a dashed reference marker is positioned at the chosen allowed waste threshold from the right side. The threshold classification uses the unrounded numeric ratio; zero total gives an explicit empty state rather than implying successful production.

Attributes good/reject accept 0–100,000 counts (default 480/20), limit accepts 0–100 percentage points (default 3). The value property returns or replaces independent state. The readonly result adds total, ratio, status (empty, over, within), and allowedAtTotal = floor(total × limit / 100). waste-change bubbles and is composed for changed user state, with result and source. Programmatic changes are silent.

Native labeled numeric inputs, exact displayed values, visible threshold reference and textual status provide accessible redundant cues, with no dependence on color. The proof and track shadow parts expose layout; reduced motion suppresses bar width transition and listeners disconnect cleanly. Model tests verify inclusive threshold, empty total and bounds. Hosted browser tests set zero total, then compare a ten-percent ratio at exact and lower threshold.

This is a local arithmetic illustration, not a press or accounting integration.

## Install and use

From the source root, `npm install ./kits/loud/job-waste-ratio`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-job-waste></rumble-job-waste>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
