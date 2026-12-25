# Color Contrast Proof — worked verification example

## Scenario

Compare two opaque sRGB specimen colors, swap them and check whether contrast passes a selected ordinary or large-text comparison threshold.

## Fixture and expected result

Black/white ratio21; white/black also21; #777777 pair ratio1. #888888 on white fails threshold4.5 but passes3 after toggling large without altering ratio. Invalid URL/color both normalize to defaults; luminance black0 white1.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-contrast-proof/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled color pickers behave according to OS/browser, with keyboard-addressable swap and large-text controls. External readable numerical/status result must remain interpretable even when the chosen swatch itself fails contrast.
4. Verify the local limitation: This proof assumes opaque flat sRGB and does not prove full-site accessibility, transparency, gradients or actual large-text eligibility. Invalid colors sanitize to defaults; swapping leaves mathematically symmetric ratio unchanged.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-contrast-proof/index.html)
