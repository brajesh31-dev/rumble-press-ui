# Column Balance

Balance ordered editorial story blocks across two columns without reordering, resizing or discarding content. The initial eight blocks represent independent integer height units; their visible ink bars move from one column to the other when the split changes. The split remains between the first and last block so both columns are non-empty. The Balance button evaluates every legal split, chooses the first minimum-height-difference split, then moves blocks accordingly. This differs from a width divider: column widths never change, only the allocation of ordered content.

The split attribute initializes the boundary. The value property reads or replaces independent copies of the heights array (three to ten positive integers) and split. The result includes left and right total heights, absolute difference, bestSplit, and bestDifference. Bubbled composed balance-change events report real changes with source split or balance. Programmatic updates are silent. Values are bounded to one through twelve height units per block. The output describes actual total heights as abstract content units, not measured physical pixels.

The split slider is keyboard-operable, the balance button uses normal button activation, and explicit numeric results expose both current and optimal differences. The visual bars preserve sequence and are supplementary to the result. Model tests check that all content remains accounted for and that the optimizer selects a true minimizer. Hosted checks exercise an intentionally imbalanced split and the balance control. This illustrative algorithm does not model text shaping, floating figures, real page breaks, or pagination constraints.

## Install locally

From the source root, `npm install ./kits/loud/column-balance`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-column-balance></rumble-column-balance>
```

Run `npm run check` in its folder. The package includes original source and types, and public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
