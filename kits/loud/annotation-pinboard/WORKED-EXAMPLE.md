# Annotation Pinboard — worked verification example

## Scenario

Pin short editorial notes to stable positions on an illustrative page proof without losing neighbors when editing one.

## Fixture and expected result

Insert New note and move to x300,y0: expect current x95,y5 with other geometry unchanged. Remove selected p1 and confirm p2 selected and remaining neighbors preserved; import duplicate/invalid IDs and blank text to confirm normalization.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/annotation-pinboard/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Marker buttons have stable labels and arrow-key movement; native selector and numeric coordinate fields provide non-drag access. Use textual coordinates and note names, and verify focus after insertion/removal.
4. Verify the local limitation: Coordinates outside bounds clamp; duplicate or unsafe IDs and blank note text are rejected. Notes are safe local text, not collaborative markup or a remote document store.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/annotation-pinboard/index.html)
