# Headlines Compare — worked verification example

## Scenario

Compare actual measured widths of two independent local headline alternatives using the same chosen CSS font size without auto-fitting or discarding either input.

## Fixture and expected result

With injected measure (s,size)=>s.length*size*.5, A='AAA', B='BBBB', size20 => widthA30, widthB40, difference10, longer b. A='AB', B='CD', selected b => longer tie and selection b. Imported a of100 characters caps48. Invalid measurement NaN gives widthA0. Browser edit both strings and choose shorter B or tie to confirm selection independence.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled text and shared size controls keyboard-accessible; selection buttons aria-pressed. Numeric widths and chosen proof explicitly displayed; separate proof strips horizontally inspectable if overflowing. Verify selection can move to shorter or equal headline.
4. Verify the local limitation: Canvas browser measurements can differ with font fallback, shaping and available line space; this is not auto-fit or complete typography analysis. Text uses textContent; invalid measurements sanitize to zero. No external fonts/text services. Do not compare deterministic test values to exact browser metrics.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
