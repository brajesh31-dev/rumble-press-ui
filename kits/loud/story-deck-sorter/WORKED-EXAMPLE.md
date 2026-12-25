# Story Deck Sorter — worked verification example

## Scenario

Review an authored four-story editorial deck through non-destructive sorted and filtered views while preserving stable source identity.

## Fixture and expected result

Words sort gives IDs [s4,s2,s1,s3], default editorial still [s1,s2,s3,s4]. Words descending + Design + selected s2 => [s3,s1], current null, totalWords1970; remove filter and current ID s2 reappears. Invalid section normalizes all. Keyboard test select card, reverse sort and filter it out, read hidden-selection notice.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled sort/section selects, reverse button and story cards support keyboard; aria-pressed exposes reverse and selected state. Visible card focus restored on redraw; live text explains hidden selection. Inspect exact word total separately from card order.
4. Verify the local limitation: All names/counts are authored fictional examples; no live journalistic feed. A hidden selected ID remains stored even when result.current is null; clear filter to recover it. Sorting differs from queue execution: source editorial order remains intact. Case-specific section labels are fixed enumeration.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
