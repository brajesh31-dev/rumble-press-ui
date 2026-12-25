# Safe Area Overlay — worked verification example

## Scenario

Validate a fixed 28%-wide,22%-high illustrative content rectangle against a symmetric safe margin while optionally hiding the geometric guide.

## Fixture and expected result

With margin10,x0,y78 => violations [left,bottom], inside false. margin12,x12,y12 => left clearance0 and inside true. Compare guides false vs true edges identical. Import margin90,x200,y-1 => margin30,x72,y0,guides true. Browser move rectangle across boundary then toggle guide, assert violation output unchanged.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Labeled native sliders and pressed Guides toggle keyboard-operable; proof aria-hidden as readable status reports inside/outside and named violations. Color is redundant warning only. Reduced motion removes placement transitions; verify guide off still reports violations.
4. Verify the local limitation: The rectangle remains inside full page bounds even outside safe area. Signed clearance zero is intentionally valid; symmetric margin constrains inner area, not physical bleed, trim or print instructions. Guide visibility is presentation only. No production file export or printing service.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
