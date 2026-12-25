# Drying Rack Timer — worked verification example

## Scenario

Monitor three illustrative independent drying slots and verify that pauses do not become elapsed production time.

## Fixture and expected result

Start the first and second slots; tick four seconds and expect remaining 11,16,25 with the third paused. In a fresh model test, first starts then ticks three, pauses at 12 and stays 12 after ten seconds; resume, tick 120 to done, then restart to 15.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drying-rack-timer/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Use slot buttons, labeled duration control, start/pause/reset and remaining-time meter. Status text distinguishes running, paused, done. Verify focus survives switching slots and avoid depending on animated fill alone.
4. Verify the local limitation: A running slot cannot change duration until paused; no off-DOM time accrues after disconnection. This is a local demonstration, not actual drying control or equipment certification.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drying-rack-timer/index.html)
