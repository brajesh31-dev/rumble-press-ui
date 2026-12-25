# Baseline Grid — worked verification example

## Scenario

Use to compare raw text line positions against a visual grid and demonstrate snapping without destroying underlying leading and offset.

## Fixture and expected result

step10,leading14,offset3 => positions [13,27,41,55], errors [3,-3,1,-5]. Snap: positions unchanged; all actual divisible by10, errors all0. step6,offset50,leading90 clamps offset5,leading30.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/baseline-grid/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Adjust three labeled native ranges and activate snap button with keyboard. Read signed per-line errors independent of red guide color. Turn snap off: raw baseline positions must restore. Check reduced motion and independent proof instances.
4. Verify the local limitation: If nearby snapped lines coincide, the demonstration permits this and is not a collision engine. A grid step change may clamp offset. Do not overwrite raw geometry with snapped actual geometry in application state.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/baseline-grid/index.html)
