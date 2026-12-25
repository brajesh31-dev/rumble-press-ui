# Drop Cap Composer — worked verification example

## Scenario

Compose a floated opening capital in an authored paragraph, with independently adjustable span, gutter and ink treatment.

## Fixture and expected result

letter a lines4 gap10 style outline => normalized A, lineHeight16 height64 gutter10 boxWidth44. Invalid letter '<script>' => R. Z lines100 gap-1 style reverse => Z,4,0,reverse. Change letter and treatment independently, inspect actual floated paragraph in browser.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drop-cap-composer/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled letter, line span, gap and treatment controls expose keyboard and focus; numeric cap dimensions outside supplementary paragraph. Reduced motion disables size transitions; check each control without relying on color.
4. Verify the local limitation: Height is fixed CSS line-height multiple, not actual cap-height metric or editing/PDF export. Invalid letters/styles normalize; use ink-style attribute to avoid overwriting built-in styling. Paragraph flows around floated block and visual metrics vary by font.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drop-cap-composer/index.html)
