# Ruler Units — worked verification example

## Scenario

Convert a local linear measure among mm, inches and typography points without confusing physical quantity change with display-unit change.

## Fixture and expected result

1 inch=>25.4mm,72pt. Convert 72pt to mm through switchUnit: before/after mm and in equal; 10000mm to in then convert still returns mm10000. Import value-5/unit px=>0mm. Browser change unit, confirm all three result numbers unchanged, then commit distinct measured value and confirm conversion changes.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled numeric input and unit select support keyboard; three converted values visible numerically. Numeric edit commits on change so intermediate blank doesn't force default. Illustrative ruler bar caps at100 mm, reduced motion removes width transition; totals remain visible for large quantities.
4. Verify the local limitation: No physical DPI or screen calibration. Standard conversion does not turn visual bar into physical measuring instrument; capped bar at large values is expected. Invalid numeric input defaults to equivalent25.4mm; negative clamps0; unsupported unit defaults mm. Unit switching should preserve amount within displayed precision.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
