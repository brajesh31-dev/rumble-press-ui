# Leading Caliper — worked verification example

## Scenario

Compare actual CSS line-height against independently selected font size across a two-to-five-line editorial proof.

## Fixture and expected result

size16 leading24 lines4 => ratio1.5 gap8 height96 overlap false. size28 leading16=> gap -12 overlap true. Import size90 leading-20 lines1=>size28 leading8 lines2. Compare current reported height to actual proof style during browser verification.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/leading-caliper/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled ranges have explicit numeric result; visual sample aria-hidden to avoid redundant content. Proof scrolls if needed in narrow host, reduced motion suppresses transitions. Verify keyboard moves each independent range and explicit gap warning.
4. Verify the local limitation: Negative pixel gap flags potential overlap, not guaranteed collisions for every font. Font glyph metrics, physical point sizes and actual baseline/x-height are outside this CSS aid; height uses full line-height, not measured glyph extents.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/leading-caliper/index.html)
