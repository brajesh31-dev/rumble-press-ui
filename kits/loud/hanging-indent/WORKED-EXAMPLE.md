# Hanging Indent — worked verification example

## Scenario

Compare first-line and continuation offsets of a real logical CSS paragraph using negative text-indent and selectable layout edge.

## Fixture and expected result

margin24 hang18 left => first6 continuation24 outside false edge start. margin4 hang20 right=>first -16 outside true edge end. Inputs margin100 hang-8 align bad=>56,0,left. Verify browser negative indentation and side change separately.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/hanging-indent/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Labeled native sliders/edge select expose keyboard routes. Signed offsets and warnings are textual; guide colors not essential. Scroll bounded proof for narrow dimensions and verify edge select updates results.
4. Verify the local limitation: Right-edge sample is not full bidirectional text support. First offset may be legitimately negative; outside warning describes logical geometry rather than automatically correcting input. Wrapping/glyph metrics vary across fonts and viewport.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/hanging-indent/index.html)
