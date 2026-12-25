# Binding Margin Planner — worked verification example

## Scenario

Use for a facing-page editorial diagram that distinguishes symmetric content dimensions from physical gutter orientation.

## Fixture and expected result

At defaults width148,gutter18,outer12 => contentW118. Left page {left12,right18}, right page {left18,right12}. Change binding right: mappings swap exactly, contentW unchanged. Extreme margins at width80 must retain contentW>=4.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/binding-margin-planner/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Tab through all labeled numeric fields, inspect changing maximums, then activate binding choice. Compare left/right printed margin values textually. Verify direction controls expose pressed state and reduced motion leaves correct mapping.
4. Verify the local limitation: If large input margins are reduced, keeping at least 4mm content is intentional. Right binding changes gutter side on each physical page, but not usable dimensions. Real imposition/binding constraints require separate production guidance.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/binding-margin-planner/index.html)
