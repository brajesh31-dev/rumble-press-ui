# Column Grid Composer — worked verification example

## Scenario

Use to demonstrate how weighted editorial tracks share the available canvas after subtracting inter-column gaps; preserve a distinction between abstract width and responsive visual preview.

## Fixture and expected result

count3,width300,gap10,weights[1,2,3] => usable280, third width140, all tracks total280; with gaps total300. Reduce a4-track state to2; surviving [1,2], selected1. Minimum width120,count6,max gap gives usable20.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-grid-composer/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Use native track buttons with accessible weight/width labels to select a column; keyboard change weight and count. When reducing tracks, check selected is valid and focus restored. Read numerical widths rather than estimating from responsive visual size.
4. Verify the local limitation: If removing tracks clamps selected index, this is correct, and existing retained weights are not overwritten. Gap maximum ensures positive content even at minimum width. Treat widths as abstract units, not device pixels.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-grid-composer/index.html)
