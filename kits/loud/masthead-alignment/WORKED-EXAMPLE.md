# Masthead Alignment — worked verification example

## Scenario

Position a fixed original masthead in a normalized editorial page using independent axes, named anchors, or direct movement without resizing or escaping the proof.

## Fixture and expected result

Raw x7/y11 default snap => actualX8; with snap false actualY11. Middle anchor=>actualY26. Center anchor from x10/y20 snap false => x32/y20 (y unchanged). Import x100/y100 => actualX+width100 and actualY+height100. Browser move arrow, anchor edge and toggle snap; compare textual and visual coordinates.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Focusable masthead supports arrows with larger Shift moves, labeled sliders and alignment buttons give non-drag route. Snap button aria-pressed; actual position and grid/free state reported textually. Reduced motion suppresses placement transition. Verify both named anchors and keyboard on the same instance.
4. Verify the local limitation: Raw positions can differ from displayed actual snapped coordinates; exact midpoint26 is intentional not snap defect. Bounds account for full block geometry; x64 and y52 are correct maximum origin values. No physical-page conversion or real production rendering claimed. Detached pointer capture must not remain active.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
