# Epigraph Layout — worked verification example

## Scenario

Preview a real semantic epigraph whose block margins, text alignment and optional generic credit line can change independently while preserving quotation content.

## Fixture and expected result

center width76 => inset12 endInset12 with attribution true and default quote 'The next impression is never quite the same.'; right width80=>inset20, left width80=>endInset20. Import width1, 200 x chars and attribution false => width48, quote160 chars, false. Browser set right, width and hide credit; quote remains unchanged.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Labeled native text/alignment/width inputs work with keyboard; separate credit toggle aria-pressed and explicit status reports alignment, width and credit visibility. Narrow text wraps; reduced motion disables measurement transitions. Inspect semantic figure/blockquote and credit toggle independently.
4. Verify the local limitation: Credit is fixed generic original-studio label, not attribution for user-supplied quotations or external citation verification. It may be hidden without mutating quote. Real CSS wraps text according to host and font; not a general typesetter or citation database. User markup is literal.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
