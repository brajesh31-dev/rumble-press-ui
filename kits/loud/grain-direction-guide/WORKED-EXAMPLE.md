# Grain Direction Guide — worked verification example

## Scenario

Use to illustrate independent grain and crease direction for a fictional binding study; do not treat it as a guarantee of material performance.

## Fixture and expected result

Initialize grain=0,fold=90: cross-grain. Rotate grain once: aligned parallel at 90/90. Turn fold: cross-grain 90/0. Rotate grain twice: returns 90 and does not change fold.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grain-direction-guide/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Use two native buttons with Space or Enter; first changes fiber orientation, second the crease. Read parallel/cross-grain text and check both buttons can be used without discerning the proof color. Verify reduced-motion retains final orientation.
4. Verify the local limitation: An unsupported 45° normalizes to 0°, because this control intentionally models only long/short axes. If the relation toggles but material outcome is unknown, test a physical paper sample instead of extending the mathematical demonstration.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grain-direction-guide/index.html)
