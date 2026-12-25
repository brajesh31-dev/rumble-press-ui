# Dot Gain Curve — worked verification example

## Scenario

Use to demonstrate nonlinear transfer and identify signed gain at a chosen sample tone; not to supply calibration data to a press.

## Fixture and expected result

Set p25=35,p50=65,p75=85,sample=40; output=53 and gain=13. With identity knots and sample100, gain=0. Attempt p50=90 when p75=80: middle knot must clamp to80.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/dot-gain-curve/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Tab between four native labeled range controls and Reset. Arrow-adjust sample, then edit middle knot to its upper neighbor. Read gain as text whether positive or negative. Compare independent instance and reduced-motion marker behavior.
4. Verify the local limitation: If p50 refuses to exceed p75, the clamp preserves monotonic order; edit p75 first if a higher middle knot is intended. A cubic fitted curve is not implemented: interpolation is piecewise linear, and screen measurements must remain separate.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/dot-gain-curve/index.html)
