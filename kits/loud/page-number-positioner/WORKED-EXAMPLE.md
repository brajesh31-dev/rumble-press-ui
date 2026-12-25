# Page Number Positioner — worked verification example

## Scenario

Place an illustrative folio on a conventional left-to-right bound page, resolving inside/outside positions from recto/verso while keeping number, vertical edge and inset independent.

## Fixture and expected result

Default outside on page2 => left; page3 => right. page3 inside/top/inset6 => x6 y6; center => x50 regardless parity. Import page0 inset90 edge bad align bad => page1 bottom outside inset16. Browser change from even to odd and top to bottom, read resolved side and verify text updates on committed input.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: All controls native/labeled and keyboard accessible; visual sample aria-hidden because readable text reports page, recto/verso, vertical edge and resolved side. Reduced motion suppresses movement transition. Verify page parity and vertical edge without depending on red binding guide color.
4. Verify the local limitation: This models conventional left-to-right binding only, not alternative bindings or full pagination; explicit alignment ignores parity. Interim numeric typing should not reset mid-entry. Invalid input normalizes and boundary values clamp; inside/outside swap parity by design.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
