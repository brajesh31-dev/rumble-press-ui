# Crop Window — worked verification example

## Scenario

Use as a conceptual layout proof when users need to retain a source rectangle and differentiate movement from resizing while the paper dimensions stay fixed.

## Fixture and expected result

Initial {x:16,y:10,width:68,height:52}. Move 120,-40: {x:32,y:0,width:68,height:52}. Resize original NW by 4,5: {x:20,y:15,width:64,height:47}. Full sheet {0,0,100,72} has area fraction 1.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/crop-window/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Tab to the crop or numbered corner controls; arrows move one source unit, Shift+arrow moves five. Numeric coordinate inputs are a non-drag equivalent. Inspect text area and verify reset can be activated by keyboard after an invalid extreme entry.
4. Verify the local limitation: If numeric position 99 shifts left unexpectedly, the rectangle is being kept on the source sheet. If resizing one corner changes width as well as x, this is correct opposite-corner geometry. The proof does not crop an uploaded file.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/crop-window/index.html)
