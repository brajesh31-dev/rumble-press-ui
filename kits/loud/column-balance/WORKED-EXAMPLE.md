# Column Balance — worked verification example

## Scenario

Assign ordered content blocks to two unchanged-width columns and minimize absolute height difference without dropping, resizing, or reordering stories.

## Fixture and expected result

heights[2,6,3,7] split2 => left8 right10 difference2, same ordered heights. [7,1,4,2] split1 gives bestSplit1 bestDifference0. Imported [0,50,2] split55 => heights[1,12,2], split2. Call Balance and independently compute each legal difference.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-balance/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled split range and Balance button support keyboard; actual and optimal differences are explicit text. Inspect visual sequence as supplementary, and verify keyboard setting then Balance leaves each column nonempty.
4. Verify the local limitation: This is ordered allocation, not width resizing, physical pixels, real pagination, floats or shaping. Tie uses first legal minimizer. Imported split clamps to nonempty range; compare total preserved before and after balance.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-balance/index.html)
