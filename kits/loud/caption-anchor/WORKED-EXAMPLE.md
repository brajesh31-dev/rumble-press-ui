# Caption Anchor — worked verification example

## Scenario

Use to demonstrate stable figure anchoring and geometry-based caption placement independently from content fit; record overflow to help host layout decisions.

## Fixture and expected result

For each side top/bottom/left/right set gap4; corresponding rectangle edges remain4 apart. Bottom start vs end alignment differs x by12. anchor left,gap16 yields overflow=true; 100-character text truncates to65.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/caption-anchor/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Use native side/alignment selects, gap range and text input; read overflow status and check visible labels/focus. Change text through keyboard, verify literal text, and reduce-motion placement. Compare side spacing with two instances.
4. Verify the local limitation: If overflow appears at extreme gap on a narrow side, the warning is meaningful; reduce gap or use another anchor. Very long caption may clip inside its geometric box: no font-specific text-fit claim. Literal text not markup.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/caption-anchor/index.html)
