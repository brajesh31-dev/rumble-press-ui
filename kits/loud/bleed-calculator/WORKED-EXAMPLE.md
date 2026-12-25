# Bleed Calculator — worked verification example

## Scenario

Use when discussing trim width, artwork extent and content-safe rectangle; maintain one millimetre-based source of truth so the host can show unit choices without double conversion.

## Fixture and expected result

Set trimWidth=210,trimHeight=297,bleed=3,safe=5. dimensions must show artWidth=216,artHeight=303,safeWidth=200,safeHeight=287. For 30×30 with bleed=-10,safe=50, clamp bleed to 0,safe to14,safeWidth=2.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/bleed-calculator/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Tab to the unit selector and each numeric dimension, using arrows or typed input. Verify dimensions remain identical after switching mm→in→pt→mm; text conveys artwork and safe extent, and reduced-motion should suppress diagram transitions.
4. Verify the local limitation: If 25.4 mm displays as one inch, this is exact conversion, not a changed source value. Never apply the UI unit conversion twice when assigning value. An impossible safe margin is reduced to preserve the positive content boundary. Not a production printer specification.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/bleed-calculator/index.html)
