# Press Temperature Band — worked verification example

## Scenario

Use a fictional reference needle and independently chosen interval to illustrate classification without connecting a temperature sensor or equipment.

## Fixture and expected result

Set low35/high65/reading35 => within true; default band reading75 => distance10; reading15 => LOW. Import low95 high10 reading500 => low95 high100 reading100. Invalid reading '?' and null low reverts to reading50 low35 high65; use fictional demonstration only.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/press-temperature-band/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled ranges keyboard-adjust reading and limits; text result duplicates aria-hidden track. Verify exact boundary status through text. Reduced motion disables needle and interval transitions.
4. Verify the local limitation: Do not use as an actual sensor feed, equipment controller, setting recommendation, or safety instrument. Readings clamp; interval remains ordered even after imported extremes. Boundary equality is inside, not below/above.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/press-temperature-band/index.html)
