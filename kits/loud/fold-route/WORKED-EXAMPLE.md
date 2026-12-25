# Fold Route — worked verification example

## Scenario

Use as an editorial learning card illustrating how order of folding affects which panel faces remain visible even when the final footprint has the same size.

## Fixture and expected result

Start []. Fold right then bottom; width×height=1 and total=4. Stack bottom→top: A front, B back, D front, C back. Reset and fold bottom then right; resulting grid differs. Undo gives first-fold geometry.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/fold-route/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Use native Right Fold and Bottom Fold actions by keyboard; read width/height and layer order (bottom to top), not just visual movement. Verify repeated-fold button becomes unavailable and Undo restores the preceding state. Reduced motion must still show correct face labels.
4. Verify the local limitation: Do not treat routes right→bottom and bottom→right as equivalent just because both reach a one-cell footprint. A repeated axis or unknown route is removed; if the host wants physical thickness or production fold specifications use a separate model.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/fold-route/index.html)
