# Editorial Priority Matrix — worked verification example

## Scenario

Sort four editorial assignments into an impact/effort planning chart without changing their identities.

## Fixture and expected result

Classify (impact,effort) 7/2 quick, 7/8 major, 2/8 review and 2/2 minor. Move p2 to 9/10; retain title Studio notes and unchanged p1. Test p1 spoof with 999/-1 normalizes title Cover story and coordinates 10/0.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/editorial-priority-matrix/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native plot-marker buttons support keyboard arrows and pointer capture; select and range controls offer a non-drag alternative. Verify current quadrant and coordinate text before using color to interpret the plot.
4. Verify the local limitation: This is a local planning heuristic. Values above ten or below zero clamp, spoofed titles are ignored, and edits must not mutate neighboring items.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/editorial-priority-matrix/index.html)
